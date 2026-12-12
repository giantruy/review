/* Service worker for the review site: serves the encrypted course pages in vault/ to signed-in users.
 *
 * vault/manifest.bin (encrypted) maps each page path to its blob name and type. Blobs are
 * AES-256-GCM with the page path bound in as associated data, so a blob can't be swapped onto
 * another path. The key comes from IndexedDB, where login.js puts it after a correct password.
 * Signed out, every request goes to the network, which only has the sign-in page and ciphertext.
 */
'use strict';
const SCOPE = new URL(self.registration.scope);
const BASE = SCOPE.pathname;
const enc = new TextEncoder();
const PUBLIC = /^(?:sw\.js|login\.js|users\.json|404\.html|manage\/.*|vault\/.*|tools\/.*)$/;

let cur = null;   // signed-in state: { s: session, m: manifest, t: when it was read, p: read in flight }

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('message', (e) => { if (e.data && e.data.type === 'reset') cur = null; });

function openDb() {
  return new Promise((resolve, reject) => {
    const r = indexedDB.open('review-auth', 1);
    r.onupgradeneeded = () => r.result.createObjectStore('kv');
    r.onsuccess = () => resolve(r.result);
    r.onerror = () => reject(r.error);
  });
}
async function kv(mode, fn) {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction('kv', mode);
    const req = fn(tx.objectStore('kv'));
    tx.oncomplete = () => { db.close(); resolve(req.result); };
    tx.onerror = tx.onabort = () => { db.close(); reject(tx.error); };
  });
}

/* Page loads re-read the session, so signing out in one tab takes effect everywhere. */
async function session(fresh) {
  if (cur && !fresh && cur.s.exp > Date.now()) return cur;
  let s = null;
  try { s = await kv('readonly', (st) => st.get('session')); } catch { /* storage unavailable */ }
  if (s && !(s.exp > Date.now())) {
    s = null;   // the sign-in ran out: drop it, and leave a note for the sign-in page
    try { await kv('readwrite', (st) => { st.delete('session'); return st.put('expired', 'notice'); }); } catch { /* ignore */ }
  }
  if (!s) { cur = null; return null; }
  if (!cur || cur.s.at !== s.at) cur = { s, m: null, t: 0, p: null };
  return cur;
}

/* Is the signed-in account still allowed in? Checked against users.json on each page load (at most every 5
   seconds): an account that was removed or disabled, is past its access-until date, or got a new password
   (its entry no longer matches the one it signed in with) is signed out. If users.json can't be read
   (offline), the session carries on. */
let allowed = { at: 0, t: 0, ok: true };
async function stillAllowed(s) {
  if (allowed.at === s.at && Date.now() - allowed.t < 5000) return allowed.ok;
  let ok = true;
  try {
    const r = await fetch(BASE + 'users.json', { cache: 'no-cache' });
    if (r.ok) {
      const db = await r.json();
      const h = await crypto.subtle.digest('SHA-256', enc.encode('review-user:v1:' + s.user));
      const id = Array.from(new Uint8Array(h), (b) => b.toString(16).padStart(2, '0')).join('');
      const a = db.users && db.users[id];
      ok = !!a && !(a.x && Date.now() > new Date(a.x + 'T23:59:59').getTime()) && !(s.wrap && a.i !== s.wrap);
    }
  } catch { /* offline: keep going */ }
  allowed = { at: s.at, t: Date.now(), ok };
  return ok;
}

const gunzip = (buf) => new Response(new Blob([buf]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();

function decrypt(key, buf, label) {
  const b = new Uint8Array(buf);
  return crypto.subtle.decrypt(
    { name: 'AES-GCM', iv: b.subarray(0, 12), additionalData: enc.encode('review-vault:v1:' + label) }, key, b.subarray(12));
}

function manifest(c, fresh) {
  if (c.m && !(fresh && Date.now() - c.t > 5000)) return Promise.resolve(c.m);
  if (!c.p) {
    c.p = (async () => {
      const r = await fetch(BASE + 'vault/manifest.bin', { cache: 'no-cache' });
      if (!r.ok) throw new Error('manifest: HTTP ' + r.status);
      const m = JSON.parse(new TextDecoder().decode(await gunzip(await decrypt(c.s.key, await r.arrayBuffer(), 'manifest'))));
      c.m = m;
      c.t = Date.now();
      return m;
    })().finally(() => { c.p = null; });
  }
  return c.p;
}

async function open(path, ent, key) {
  const r = await fetch(BASE + 'vault/' + ent[0] + '.bin');
  if (!r.ok) throw Object.assign(new Error('blob: HTTP ' + r.status), { status: r.status });
  let body = await decrypt(key, await r.arrayBuffer(), 'file:' + path);
  if (ent[2]) body = await gunzip(body);
  return new Response(body, {
    headers: { 'Content-Type': ent[1], 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' },
  });
}

function offline(nav) {
  if (!nav) return new Response('', { status: 503 });
  return new Response('<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width">'
    + '<title>Offline</title><p style="font:16px/1.5 system-ui,sans-serif;margin:2em">Can’t reach the site right now. Check your connection, then reload.</p>',
  { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8' } });
}

async function serve(req, url, rel) {
  const nav = req.mode === 'navigate';
  const c = await session(nav);
  if (!c) return fetch(req);
  if (nav && !(await stillAllowed(c.s))) {
    if (cur === c) cur = null;
    try { await kv('readwrite', (st) => { st.delete('session'); return st.put('revoked', 'notice'); }); } catch { /* ignore */ }
    return fetch(req);
  }

  let m;
  try { m = await manifest(c, nav); }
  catch (e) {
    if (e.name === 'OperationError') {
      // This key no longer opens the vault (the site key was changed): sign out and show the sign-in page.
      if (cur === c) cur = null;
      try { await kv('readwrite', (st) => { st.delete('session'); return st.put('expired', 'notice'); }); } catch { /* ignore */ }
      return fetch(req);
    }
    if (c.m) m = c.m; else return offline(nav);
  }

  const path = rel === '' || rel.endsWith('/') ? rel + 'index.html' : rel;
  let ent = m.files[path];
  if (!ent) {
    if (m.files[path + '/index.html']) return Response.redirect(url.origin + url.pathname + '/' + url.search, 301);
    return fetch(req);   // not in the vault: the network's answer (a public file, or the 404 page)
  }
  try { return await open(path, ent, c.s.key); }
  catch (e) {
    if (e.status === 404) {
      // The site was rebuilt since the manifest was read: read it again and retry once.
      try {
        c.t = 0;
        m = await manifest(c, true);
        ent = m.files[path];
        if (ent) return await open(path, ent, c.s.key);
      } catch { /* fall through */ }
      return fetch(req);
    }
    if (e instanceof TypeError) return offline(nav);
    return new Response('Could not open ' + path + ': ' + e.message, { status: 500, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
  }
}

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== SCOPE.origin || !url.pathname.startsWith(BASE)) return;
  let rel;
  try { rel = decodeURIComponent(url.pathname.slice(BASE.length)); } catch { return; }
  if (PUBLIC.test(rel)) return;
  e.respondWith(serve(req, url, rel));
});
