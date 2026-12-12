/* Account manager for the review site: only the manager accounts can use it.
 *
 * Keys:
 *  - K, the site key. Every account's entry in users.json.users wraps it (see login.js, tools/site.mjs):
 *      id = SHA-256("review-user:v1:" + username)
 *      w  = AES-256-GCM(PBKDF2-SHA256(password, salt, iter), iv, K, aad "review-wrap:v1:" + id)
 *  - MK, the manager key. Only managers' entries in users.json.mgr.keys wrap it, the same way with
 *    aad "review-mgr:v1:" + id. Everyone with an account has K; only managers have MK.
 *    MK encrypts (AES-256-GCM, keys from HKDF) two things kept in users.json.mgr:
 *      list   the accounts made here: username, password, note, who made it, access-until date, disabled
 *      token  a GitHub token (Contents read/write on this repo), so changes save straight to the repo
 *
 * Each change re-reads users.json from GitHub, applies the change, and commits it, so two managers
 * working at once don't overwrite each other. Without a saved token, changes can be downloaded instead.
 *
 * An account's optional access-until date is users.json.users[id].x ("YYYY-MM-DD", last day included).
 * login.js refuses an account past that date, and sw.js signs out a browser whose account was removed,
 * disabled, expired or given a new password, on its next page load.
 */
(() => {
  'use strict';
  const BASE = new URL('../', document.currentScript.src).pathname;          // /review/
  const OWNER = location.hostname.endsWith('.github.io') ? location.hostname.split('.')[0] : 'giantruy';
  const REPO = BASE.split('/').filter(Boolean)[0] || 'review';
  const BRANCH = 'main';
  const API = `https://api.github.com/repos/${OWNER}/${REPO}`;
  const IDLE_MS = 20 * 60 * 1000;
  const enc = new TextEncoder(), dec = new TextDecoder();
  const $ = (id) => document.getElementById(id);

  const norm = (u) => u.trim().normalize('NFKC').toLowerCase();
  const b64 = (u8) => { let s = ''; for (const b of u8) s += String.fromCharCode(b); return btoa(s); };
  const unb64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
  const hex = (buf) => Array.from(new Uint8Array(buf), (b) => b.toString(16).padStart(2, '0')).join('');
  const uid = async (name) => hex(await crypto.subtle.digest('SHA-256', enc.encode('review-user:v1:' + name)));
  const fail = (msg, extra) => Object.assign(new Error(msg), extra);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const today = () => { const d = new Date(); return new Date(d.getTime() - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10); };
  const ended = (x) => !!x && Date.now() > new Date(x + 'T23:59:59').getTime();
  const fmtDate = (x) => new Date(x + 'T12:00:00').toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });

  let me = null;        // { name, id }
  let K = null, MK = null;   // raw keys, only while signed in
  let token = null;     // GitHub token from users.json.mgr.token
  let doc = null;       // latest users.json
  let list = null;      // decrypted manager list
  let docSha = null;    // users.json blob sha on GitHub
  let dirty = false;    // unsaved changes (no token): download them
  let idle = 0;

  function show(id) { for (const p of document.querySelectorAll('.panel')) p.hidden = p.id !== id; }
  function say(kind, html) {
    $('err').hidden = kind !== 'err';
    $('ok').hidden = kind !== 'ok';
    if (kind === 'err') $('err').textContent = html;
    if (kind === 'ok') $('ok').innerHTML = html;
    if (kind) (kind === 'err' ? $('err') : $('ok')).scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }

  /* ---------- crypto ---------- */
  async function kek(password, salt, iter, usage) {
    const pwKey = await crypto.subtle.importKey('raw', enc.encode(password.normalize('NFKC')), 'PBKDF2', false, ['deriveKey']);
    return crypto.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations: iter }, pwKey, { name: 'AES-GCM', length: 256 }, false, [usage]);
  }
  async function unwrapWith(entry, aad, password, iter) {
    if (!entry) return null;
    try {
      const k = await kek(password, unb64(entry.s), iter, 'decrypt');
      return new Uint8Array(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: unb64(entry.i), additionalData: enc.encode(aad) }, k, unb64(entry.w)));
    } catch { return null; }
  }
  async function wrapWith(secret, aad, password, iter) {
    const salt = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12));
    const k = await kek(password, salt, iter, 'encrypt');
    const w = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv, additionalData: enc.encode(aad) }, k, secret));
    return { s: b64(salt), i: b64(iv), w: b64(w) };
  }
  /* A user's users.json entry: K wrapped with their password, keeping an access-until date. */
  async function userEntry(d, id, password, x) {
    const e = await wrapWith(K, 'review-wrap:v1:' + id, password, d.kdf.iter);
    if (x) e.x = x;
    return e;
  }
  async function subKey(label) {
    const ikm = await crypto.subtle.importKey('raw', MK, 'HKDF', false, ['deriveKey']);
    return crypto.subtle.deriveKey({ name: 'HKDF', hash: 'SHA-256', salt: new Uint8Array(0), info: enc.encode('review-mgr:v1:' + label) },
      ikm, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
  }
  async function seal(label, obj) {
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const c = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv, additionalData: enc.encode('review-mgr:v1:' + label) },
      await subKey(label), enc.encode(JSON.stringify(obj))));
    return { i: b64(iv), c: b64(c) };
  }
  async function open(label, box) {
    if (!box) return null;
    return JSON.parse(dec.decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: unb64(box.i), additionalData: enc.encode('review-mgr:v1:' + label) },
      await subKey(label), unb64(box.c))));
  }
  const emptyList = () => ({ v: 1, managers: {}, accounts: {} });

  /* ---------- users.json: from GitHub with the token (always fresh), else from the site ---------- */
  async function gh(path, init = {}, tok = token) {
    let r;
    try {
      r = await fetch(API + path, {
        ...init, cache: 'no-store',
        headers: { Accept: 'application/vnd.github+json', Authorization: 'Bearer ' + tok, 'X-GitHub-Api-Version': '2022-11-28' },
      });
    } catch { throw fail("couldn't reach GitHub"); }
    if (r.status === 401) throw fail('GitHub refused the saved token (it may have expired or been deleted). Set up saving again on the Saving tab', { auth: true });
    if (r.status === 403 || r.status === 404) {
      const j = await r.json().catch(() => ({}));
      throw fail(`the token can't ${init.method === 'PUT' ? 'write to' : 'read'} ${OWNER}/${REPO} (${j.message || 'HTTP ' + r.status})`, { auth: true });
    }
    return r;
  }
  async function readDoc(tok = token) {
    if (tok) {
      const r = await gh(`/contents/users.json?ref=${BRANCH}`, {}, tok);
      if (!r.ok) throw fail('GitHub: HTTP ' + r.status);
      const j = await r.json();
      docSha = j.sha;
      return JSON.parse(dec.decode(unb64(j.content.replace(/\s/g, ''))));
    }
    let r;
    try { r = await fetch(BASE + 'users.json', { cache: 'no-cache' }); } catch { throw fail("couldn't reach the site"); }
    if (!r.ok) throw fail('the account list did not load (HTTP ' + r.status + ')');
    return r.json();
  }
  const serialize = (d) => JSON.stringify(d, null, 1) + '\n';   // same layout as tools/site.mjs

  /* Apply a change to (users.json, manager list) and save it. */
  async function change(apply, message, tok = token) {
    if (!tok) {
      const res = await apply(doc, list);
      doc.mgr.list = await seal('list', list);
      dirty = true;
      render();
      return { res, saved: false };
    }
    for (let attempt = 0; ; attempt++) {
      const d = await readDoc(tok);
      if (!d.mgr || !d.mgr.keys || !d.mgr.keys[me.id]) throw fail('users.json on GitHub has no manager key for you; ask the site owner');
      const l = (await open('list', d.mgr.list)) || emptyList();
      const res = await apply(d, l);
      d.mgr.list = await seal('list', l);
      const r = await gh('/contents/users.json', {
        method: 'PUT',
        body: JSON.stringify({ message, content: b64(enc.encode(serialize(d))), sha: docSha, branch: BRANCH }),
      }, tok);
      if (r.ok) { doc = d; list = l; docSha = (await r.json()).content.sha; render(); return { res, saved: true }; }
      if ((r.status === 409 || r.status === 422) && attempt < 3) continue;   // someone saved in between: redo on top
      const j = await r.json().catch(() => ({}));
      throw fail('GitHub did not save it: ' + (j.message || 'HTTP ' + r.status));
    }
  }

  /* ---------- usernames and passwords (same rules as tools/site.mjs) ---------- */
  function checkName(raw) {
    const n = norm(raw || '');
    if (!n) throw fail('Enter a username.');
    if (!/^[a-z0-9][a-z0-9._-]{1,31}$/.test(n)) throw fail('Usernames are 2-32 characters: letters, digits, dot, dash, underscore, starting with a letter or digit.');
    return n;
  }
  const ALPHA = 'abcdefghjkmnpqrstuvwxyz23456789';   // no i, l, o, 0, 1
  function genPassword() {
    const out = [];
    while (out.length < 16) for (const b of crypto.getRandomValues(new Uint8Array(32))) if (b < 248 && out.length < 16) out.push(ALPHA[b % 31]);
    return [0, 4, 8, 12].map((i) => out.slice(i, i + 4).join('')).join('-');
  }
  function checkStrength(pw, name) {
    const low = pw.toLowerCase();
    const weak = ['password', 'passw0rd', 'qwerty', '123456', 'letmein', 'welcome', 'admin', 'review', 'apsc', name];
    if (pw.length < 14) throw fail('Passwords need at least 14 characters. Press New for a generated one.');
    if (new Set(pw).size < 8) throw fail('That password repeats too much. Press New for a generated one.');
    if (weak.some((w) => w && low.includes(w))) throw fail('That password contains a common word or the username. Press New for a generated one.');
  }
  const isManager = (d, id) => Array.isArray(d.managers) && d.managers.includes(id);
  function checkUntil(x) {
    if (!x) return null;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(x)) throw fail('Pick a date for "access until".');
    if (x < today()) throw fail('"Access until" is in the past. Pick today or later, or leave it empty.');
    return x;
  }

  /* ---------- sign in / out ---------- */
  function wipe() {
    if (K) K.fill(0);
    if (MK) MK.fill(0);
    K = MK = null; me = null; token = null; doc = null; list = null; docSha = null; dirty = false;
    for (const id of ['pw', 'c-pw', 'm-pw', 'g-token']) $(id).value = '';
    $('list').innerHTML = '';
    say();
  }
  function signOut(note) {
    wipe();
    show('p-signin');
    if (note) { $('err-signin').textContent = note; $('err-signin').hidden = false; }
    $('user').focus();
  }
  function poke() {
    clearTimeout(idle);
    if (K) idle = setTimeout(() => signOut('Signed out after 20 minutes without activity.'), IDLE_MS);
  }

  $('f-signin').addEventListener('submit', async (ev) => {
    ev.preventDefault();
    const err = $('err-signin');
    const name = norm($('user').value), pw = $('pw').value;
    if (!name || !pw) { err.textContent = 'Enter your username and password.'; err.hidden = false; return; }
    err.hidden = true;
    $('go').disabled = true; $('go-spin').hidden = false; $('go-label').textContent = 'Checking…';
    try {
      const d = await readDoc(null);
      const id = await uid(name);
      const k = await unwrapWith(d.users[id], 'review-wrap:v1:' + id, pw, d.kdf.iter);
      if (!k) throw fail('Wrong username or password.');
      if (!isManager(d, id)) { k.fill(0); throw fail('This page is only for the manager accounts. Your account can still use the course sites.'); }
      const mk = await unwrapWith(d.mgr && d.mgr.keys && d.mgr.keys[id], 'review-mgr:v1:' + id, pw, d.kdf.iter);
      if (!mk) { k.fill(0); throw fail('Your manager key is missing or out of date (was your password changed with tools/site.mjs?). The site owner can fix it with: node tools/site.mjs manager add ' + name + ' --by <other manager>.'); }
      K = k; MK = mk; me = { name, id };
      $('pw').value = '';
      token = (await open('token', d.mgr.token).catch(() => null)) || null;
      doc = d; list = (await open('list', d.mgr.list)) || emptyList();
      if (token) {
        try { doc = await readDoc(); list = (await open('list', doc.mgr.list)) || emptyList(); }
        catch (e) { say('err', e.message + '.'); }
      }
      $('me').textContent = name;
      $('c-pw').value = genPassword();
      $('m-pw').value = genPassword();
      render();
      show('p-main');
      tab(token ? 'accounts' : 'saving');
      poke();
    } catch (e) {
      err.textContent = e.message.endsWith('.') ? e.message : "Couldn't sign in: " + e.message + '.';
      err.hidden = false;
      $('pw').select();
    } finally {
      $('go').disabled = false; $('go-spin').hidden = true; $('go-label').textContent = 'Sign in';
    }
  });
  $('out').addEventListener('click', () => {
    if (dirty && !confirm('You have changes that are not saved to the site yet. Sign out anyway?')) return;
    signOut();
  });
  window.addEventListener('beforeunload', (e) => { if (dirty) { e.preventDefault(); e.returnValue = ''; } });
  for (const t of ['pointerdown', 'keydown']) document.addEventListener(t, poke, { passive: true });

  /* ---------- tabs ---------- */
  function tab(name) {
    for (const b of document.querySelectorAll('.tab')) b.setAttribute('aria-selected', String(b.dataset.tab === name));
    for (const p of document.querySelectorAll('[data-pane]')) p.hidden = p.id !== 't-' + name;
  }
  for (const b of document.querySelectorAll('.tab')) b.addEventListener('click', () => { tab(b.dataset.tab); say(); });
  for (const b of document.querySelectorAll('[data-gen]')) b.addEventListener('click', () => { $(b.dataset.gen).value = genPassword(); });

  /* ---------- the accounts list ---------- */
  const ids = new Map();   // username -> id (hashing is async, so cache it)
  async function idOf(n) { if (!ids.has(n)) ids.set(n, await uid(n)); return ids.get(n); }

  function status(a, onSite) {
    if (a.off) return ['Disabled', 'off'];
    if (!onSite) return ['Not on the site', 'off'];
    if (ended(a.x)) return ['Access ended ' + fmtDate(a.x), 'off'];
    if (a.x) return ['Until ' + fmtDate(a.x), 'warn'];
    return ['Active', ''];
  }
  const details = (n, a) => `Site: ${location.origin + BASE}\nUsername: ${n}\nPassword: ${a.p}`;

  async function render() {
    if (!doc) return;
    $('n-acc').textContent = Object.keys(doc.users).length;
    $('n-list').textContent = Object.keys(list.accounts).length;
    $('gh-state').textContent = token ? 'direct' : dirty ? 'download' : 'not set up';
    $('s-state').innerHTML = token
      ? `<b>Direct saving is on.</b> Every change is committed to <code>${esc(OWNER + '/' + REPO)}</code> and goes live in about a minute.`
      : '<b>Direct saving is not set up yet.</b> Until it is, changes are kept in this tab: download <code>users.json</code> and upload it to the repo.';
    $('s-setup').hidden = !!token;
    $('g-forget').hidden = !token;
    $('g-dl').textContent = dirty ? 'Download users.json (has unsaved changes)' : 'Download users.json';

    const q = norm($('q').value || '');
    const names = Object.keys(list.accounts).sort((a, b) => (list.accounts[b].c || '').localeCompare(list.accounts[a].c || '') || a.localeCompare(b));
    const known = new Set();
    const rows = [];
    for (const n of names) {
      const a = list.accounts[n], id = await idOf(n);
      known.add(id);
      if (q && !n.includes(q) && !norm(a.note || '').includes(q)) continue;
      const [label, cls] = status(a, !!doc.users[id]);
      const open = $('list').querySelector(`details[data-name="${CSS.escape(n)}"]`)?.open;
      rows.push(`<li><details data-name="${esc(n)}"${open ? ' open' : ''}>
        <summary><span class="nm">${esc(n)}${a.note ? `<small>${esc(a.note)}</small>` : ''}</span>
          <span class="pwc">••••-••••-••••-••••</span>
          <span class="pill ${cls}">${esc(label)}</span></summary>
        <div class="body">
          <div class="line"><span class="meta">Password</span><code data-pwv>${esc(a.p)}</code>
            <button class="mini" type="button" data-act="copy">Copy sign-in details</button></div>
          <div class="line"><span class="meta">Made ${a.c ? esc(fmtDate(a.c.slice(0, 10))) : ''}${a.by ? ' by ' + esc(a.by) : ''}${a.ch ? ' · password changed ' + esc(fmtDate(a.ch.slice(0, 10))) : ''}</span></div>
          <div class="line"><label class="meta" for="x-${esc(n)}" style="margin:0">Access until</label>
            <input class="field" type="date" id="x-${esc(n)}" data-x value="${esc(a.x || '')}">
            <button class="mini" type="button" data-act="until">Save date</button>
            <button class="mini" type="button" data-act="nolimit"${a.x ? '' : ' hidden'}>No end date</button></div>
          <div class="line">
            ${a.off || !doc.users[id]
              ? '<button class="mini" type="button" data-act="enable">Enable account</button>'
              : '<button class="mini" type="button" data-act="disable">Disable account</button>'}
            <button class="mini" type="button" data-act="passwd">New password</button>
            <button class="mini" type="button" data-act="note">Edit note</button>
            <button class="mini bad" type="button" data-act="remove">Remove account</button>
          </div>
        </div></details></li>`);
    }
    $('list').innerHTML = rows.join('') || `<li class="empty">${q ? 'No account matches.' : 'No accounts made here yet. Create one above.'}</li>`;
    const mgrIds = new Set(doc.managers || []);
    const other = Object.keys(doc.users).filter((id) => !known.has(id) && !mgrIds.has(id)).length;
    const mgrNames = (doc.managers || []).map((id) => list.managers[id] || 'a manager');
    $('others').textContent = `Manager accounts (can't be removed or disabled): ${mgrNames.join(', ') || 'none'}.`
      + (other ? ` Plus ${other} account${other > 1 ? 's' : ''} the site owner made with tools/site.mjs (not listed here; passwords aren't stored).` : '');
  }
  $('q').addEventListener('input', () => render());

  const savedNote = (saved) => saved
    ? 'Saved. It takes effect on the site in about a minute.'
    : '<b>Not live yet:</b> direct saving isn\'t set up, so download <code>users.json</code> on the Saving tab and upload it to the repo.';

  /* Run an action with its button disabled and errors shown. */
  async function run(btn, fn) {
    if (!K) return signOut();
    const label = btn.textContent;
    btn.disabled = true; btn.textContent = 'Saving…'; say();
    try { await fn(); }
    catch (e) { say('err', e.message.endsWith('.') ? e.message : e.message + '.'); }
    finally { btn.disabled = false; btn.textContent = label; poke(); }
  }

  $('f-create').addEventListener('submit', (ev) => {
    ev.preventDefault();
    const btn = ev.target.querySelector('button[type=submit]');
    run(btn, async () => {
      const name = checkName($('c-user').value), pw = $('c-pw').value, note = $('c-note').value.trim().slice(0, 80);
      const x = checkUntil($('c-until').value);
      checkStrength(pw, name);
      const id = await idOf(name);
      const { saved } = await change(async (d, l) => {
        if (d.users[id] || l.accounts[name]) throw fail(`${name} already has an account`);
        d.users[id] = await userEntry(d, id, pw, x);
        l.accounts[name] = { p: pw, c: new Date().toISOString(), by: me.name, ...(note ? { note } : {}), ...(x ? { x } : {}) };
      }, 'Add an account (manage page)');
      say('ok', `<p><b>Created ${esc(name)}.</b> ${savedNote(saved)}</p><div class="cred"><span>Site</span><code>${esc(location.origin + BASE)}</code><span>Username</span><code>${esc(name)}</code><span>Password</span><code>${esc(pw)}</code></div><p>It's also kept in the list below.</p>`);
      $('c-user').value = ''; $('c-note').value = ''; $('c-until').value = ''; $('c-pw').value = genPassword();
    });
  });

  $('list').addEventListener('click', (ev) => {
    const btn = ev.target.closest('button[data-act]');
    if (!btn) return;
    const row = btn.closest('details'), name = row.dataset.name, a = list.accounts[name];
    if (!a) return;
    const act = btn.dataset.act;
    if (act === 'copy') {
      navigator.clipboard.writeText(details(name, a)).then(() => { btn.textContent = 'Copied'; }, () => { btn.textContent = 'Copy failed: select the text'; });
      setTimeout(() => { btn.textContent = 'Copy sign-in details'; }, 2000);
      return;
    }
    run(btn, async () => {
      const id = await idOf(name);
      const guard = (d, l) => {
        if (isManager(d, id)) throw fail(`${name} is a manager account and can't be changed here`);
        if (!l.accounts[name]) throw fail(`${name} is no longer in the list (another manager may have removed it)`);
        return l.accounts[name];
      };
      let msg;
      if (act === 'remove') {
        if (!confirm(`Remove ${name}? They can't sign in again, and the account leaves this list.`)) return;
        const { saved } = await change(async (d, l) => { guard(d, l); delete d.users[id]; delete l.accounts[name]; }, 'Remove an account (manage page)');
        msg = `<b>Removed ${esc(name)}.</b> ${savedNote(saved)} If they're signed in, they're signed out on their next page load.`;
      } else if (act === 'disable') {
        const { saved } = await change(async (d, l) => { guard(d, l).off = true; delete d.users[id]; }, 'Disable an account (manage page)');
        msg = `<b>Disabled ${esc(name)}.</b> ${savedNote(saved)} They can't sign in until you enable the account again.`;
      } else if (act === 'enable') {
        const { saved } = await change(async (d, l) => {
          const e = guard(d, l);
          delete e.off;
          d.users[id] = await userEntry(d, id, e.p, e.x);
        }, 'Enable an account (manage page)');
        msg = `<b>Enabled ${esc(name)}.</b> ${savedNote(saved)}` + (ended(a.x) ? ' Their access date has passed, so set a new one for them to get in.' : '');
      } else if (act === 'passwd') {
        if (!confirm(`Give ${name} a new password? The old one stops working, and they're signed out.`)) return;
        const pw = genPassword();
        const { saved } = await change(async (d, l) => {
          const e = guard(d, l);
          e.p = pw; e.ch = new Date().toISOString();
          if (d.users[id]) d.users[id] = await userEntry(d, id, pw, e.x);
        }, 'Change an account password (manage page)');
        msg = `<b>New password for ${esc(name)}:</b> <code>${esc(pw)}</code>. ${savedNote(saved)}`;
      } else if (act === 'until' || act === 'nolimit') {
        const x = act === 'nolimit' ? null : checkUntil(row.querySelector('[data-x]').value);
        if (act === 'until' && !x) throw fail('Pick a date first (or press No end date)');
        const { saved } = await change(async (d, l) => {
          const e = guard(d, l);
          if (x) e.x = x; else delete e.x;
          if (d.users[id]) { if (x) d.users[id].x = x; else delete d.users[id].x; }
        }, 'Change an account\'s access date (manage page)');
        msg = `<b>${esc(name)}</b>: ${x ? 'access until ' + esc(fmtDate(x)) : 'no end date'}. ${savedNote(saved)}`;
      } else if (act === 'note') {
        const note = prompt(`Note for ${name} (only managers see it):`, a.note || '');
        if (note === null) return;
        const { saved } = await change(async (d, l) => { const e = guard(d, l); if (note.trim()) e.note = note.trim().slice(0, 80); else delete e.note; }, 'Edit an account note (manage page)');
        msg = `Note saved. ${savedNote(saved)}`;
      }
      say('ok', `<p>${msg}</p>`);
    });
  });

  $('t-mine').addEventListener('submit', (ev) => {
    ev.preventDefault();
    run(ev.target.querySelector('button[type=submit]'), async () => {
      const pw = $('m-pw').value;
      checkStrength(pw, me.name);
      if (!confirm('Change your password? Write the new one down first.')) return;
      const { saved } = await change(async (d) => {
        const x = d.users[me.id] && d.users[me.id].x;
        d.users[me.id] = await userEntry(d, me.id, pw, x);
        d.mgr.keys[me.id] = await wrapWith(MK, 'review-mgr:v1:' + me.id, pw, d.kdf.iter);
      }, 'Change a manager password (manage page)');
      say('ok', `<p><b>Your new password:</b> <code>${esc(pw)}</code>. ${savedNote(saved)} Use it next time you sign in, here and on the course sites.</p>`);
      $('m-pw').value = genPassword();
    });
  });

  $('t-saving').addEventListener('submit', (ev) => {
    ev.preventDefault();
    run(ev.target.querySelector('button[type=submit]'), async () => {
      const t = $('g-token').value.trim();
      if (!t) throw fail('Paste a GitHub token first');
      const r = await gh('', {}, t);
      const repo = await r.json();
      if (!r.ok) throw fail('GitHub: HTTP ' + r.status);
      if (repo.permissions && !repo.permissions.push) throw fail(`That token can read ${OWNER}/${REPO} but not write to it. Give it Contents: Read and write`);
      const pending = dirty ? list : null;
      const pendingUsers = dirty ? doc.users : null;
      await change(async (d, l) => {
        if (pending) { d.users = pendingUsers; l.accounts = pending.accounts; }   // carry over changes made before setup
        d.mgr.token = await seal('token', t);
      }, 'Set up direct saving for the manage page', t);
      token = t; dirty = false;
      $('g-token').value = '';
      render();
      say('ok', '<p><b>Direct saving is on</b> for both manager accounts. Changes now save straight to the site.</p>');
      tab('accounts');
    });
  });
  $('g-forget').addEventListener('click', (ev) => {
    if (!confirm('Remove the saved GitHub token? Changes will need to be downloaded and uploaded by hand until it is set up again. (To make the token useless everywhere, also delete it on GitHub.)')) return;
    run(ev.target, async () => {
      await change(async (d) => { delete d.mgr.token; }, 'Remove the manage page\'s saved token');
      token = null; render();
      say('ok', '<p>Saved token removed.</p>');
    });
  });
  $('g-dl').addEventListener('click', () => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([serialize(doc)], { type: 'application/json' }));
    a.download = 'users.json';
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 5000);
    dirty = false; render();
    say('ok', `<p>Downloaded <code>users.json</code>. Upload it to the repo to replace the old one: on GitHub open <code>${esc(OWNER + '/' + REPO)}</code> → Add file → Upload files → commit to <code>${BRANCH}</code>.</p>`);
  });

  $('g-repo').textContent = OWNER + '/' + REPO;
  if (!(window.crypto && crypto.subtle) || !window.isSecureContext) {
    $('p-load').innerHTML = '<h1>Manage accounts</h1><p class="lede">This browser can\'t run the page (it needs a secure https connection and Web Crypto).</p>';
  } else { show('p-signin'); $('user').focus(); }
})();
