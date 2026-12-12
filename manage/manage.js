/* Account manager for the review site: only the accounts listed in users.json "managers" can use it.
 *
 * A manager signs in with their own password, which unlocks the site key K here in the browser
 * (exactly as login.js does). New accounts get K wrapped with their own password, in the same format
 * tools/site.mjs writes:
 *   id = SHA-256("review-user:v1:" + username)
 *   w  = AES-256-GCM(PBKDF2-SHA256(password, 16-byte salt, iter), iv, K, aad "review-wrap:v1:" + id)
 * K stays in this tab's memory only and is wiped on sign-out or after 15 idle minutes.
 *
 * Saving: with a GitHub token (Contents read/write on this repo) each change is committed to
 * users.json through the GitHub API. Without one, the manager downloads users.json and uploads it.
 *
 * The manager list is checked here in the browser, so it decides who sees the controls; what actually
 * protects the account list is that only people who can write to the repo can change users.json.
 */
(() => {
  'use strict';
  const BASE = new URL('../', document.currentScript.src).pathname;          // /review/
  const OWNER = location.hostname.endsWith('.github.io') ? location.hostname.split('.')[0] : 'giantruy';
  const REPO = BASE.split('/').filter(Boolean)[0] || 'review';
  const BRANCH = 'main';
  const API = `https://api.github.com/repos/${OWNER}/${REPO}`;
  const TOKEN_KEY = 'review-manage:token';
  const IDLE_MS = 15 * 60 * 1000;
  const enc = new TextEncoder();
  const $ = (id) => document.getElementById(id);

  const norm = (u) => u.trim().normalize('NFKC').toLowerCase();
  const b64 = (u8) => { let s = ''; for (const b of u8) s += String.fromCharCode(b); return btoa(s); };
  const unb64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
  const hex = (buf) => Array.from(new Uint8Array(buf), (b) => b.toString(16).padStart(2, '0')).join('');
  const uid = async (name) => hex(await crypto.subtle.digest('SHA-256', enc.encode('review-user:v1:' + name)));
  const fail = (msg, extra) => Object.assign(new Error(msg), extra);

  let me = null;        // { name, id }
  let K = null;         // raw site key (Uint8Array), only while signed in
  let token = null;     // GitHub token, only while signed in
  let doc = null;       // latest users.json we know of
  let docSha = null;    // its blob sha on GitHub, when read through the API
  let dirty = false;    // doc has changes that are not downloaded or on GitHub yet (no-token mode)
  let local = false;    // doc holds changes made here without a token (until they are on GitHub)
  let idle = 0;

  function show(id) { for (const p of document.querySelectorAll('.panel')) p.hidden = p.id !== id; }
  function say(kind, html) {
    $('err').hidden = kind !== 'err';
    $('ok').hidden = kind !== 'ok';
    if (kind === 'err') $('err').textContent = html;
    if (kind === 'ok') $('ok').innerHTML = html;
  }
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ---- users.json: read from GitHub when we have a token (always fresh), else from the site ---- */
  async function gh(path, init = {}) {
    let r;
    try {
      r = await fetch(API + path, {
        ...init, cache: 'no-store',
        headers: { Accept: 'application/vnd.github+json', Authorization: 'Bearer ' + token, 'X-GitHub-Api-Version': '2022-11-28', ...(init.headers || {}) },
      });
    } catch { throw fail("couldn't reach GitHub"); }
    if (r.status === 401) throw fail('GitHub refused the token (it may have expired)', { auth: true });
    if (r.status === 403 || r.status === 404) {
      const j = await r.json().catch(() => ({}));
      throw fail(`the token can't ${init.method === 'PUT' ? 'write to' : 'read'} ${OWNER}/${REPO} (${j.message || 'HTTP ' + r.status})`, { auth: true });
    }
    return r;
  }
  async function readDoc() {
    if (token) {
      const r = await gh(`/contents/users.json?ref=${BRANCH}`);
      if (!r.ok) throw fail('GitHub: HTTP ' + r.status);
      const j = await r.json();
      docSha = j.sha;
      return JSON.parse(new TextDecoder().decode(unb64(j.content.replace(/\s/g, ''))));
    }
    let r;
    try { r = await fetch(BASE + 'users.json', { cache: 'no-cache' }); } catch { throw fail("couldn't reach the site"); }
    if (!r.ok) throw fail('the account list did not load (HTTP ' + r.status + ')');
    return r.json();
  }
  const serialize = (d) => JSON.stringify(d, null, 1) + '\n';   // same layout as tools/site.mjs

  /* Apply a change. With a token: re-read users.json from GitHub, apply, commit; retry if someone else
     committed in between. Without: apply to our copy and ask for a download. */
  async function change(apply, message) {
    if (!token) {
      if (!local) doc = await readDoc();
      const res = await apply(doc);
      dirty = local = true;
      refreshStats();
      return { res, saved: false };
    }
    for (let attempt = 0; ; attempt++) {
      const fresh = await readDoc();
      const res = await apply(fresh);
      const r = await gh('/contents/users.json', {
        method: 'PUT',
        body: JSON.stringify({ message, content: b64(enc.encode(serialize(fresh))), sha: docSha, branch: BRANCH }),
      });
      if (r.ok) { doc = fresh; docSha = (await r.json()).content.sha; refreshStats(); return { res, saved: true }; }
      if ((r.status === 409 || r.status === 422) && attempt < 2) continue;   // users.json changed meanwhile
      const j = await r.json().catch(() => ({}));
      throw fail('GitHub did not save it: ' + (j.message || 'HTTP ' + r.status));
    }
  }

  /* ---- crypto (matches login.js and tools/site.mjs) ---- */
  async function kek(password, salt, iter, usage) {
    const pwKey = await crypto.subtle.importKey('raw', enc.encode(password.normalize('NFKC')), 'PBKDF2', false, ['deriveKey']);
    return crypto.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations: iter }, pwKey, { name: 'AES-GCM', length: 256 }, false, [usage]);
  }
  async function unwrap(d, id, password) {
    const a = d.users[id];
    if (!a) return null;
    try {
      const k = await kek(password, unb64(a.s), d.kdf.iter, 'decrypt');
      return new Uint8Array(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: unb64(a.i), additionalData: enc.encode('review-wrap:v1:' + id) }, k, unb64(a.w)));
    } catch { return null; }
  }
  async function wrap(id, password, iter) {
    const salt = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12));
    const k = await kek(password, salt, iter, 'encrypt');
    const w = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv, additionalData: enc.encode('review-wrap:v1:' + id) }, k, K));
    return { s: b64(salt), i: b64(iv), w: b64(w) };
  }
  /* A key from K for keeping the GitHub token on this device: unreadable until a manager signs in. */
  async function tokenKey() {
    const ikm = await crypto.subtle.importKey('raw', K, 'HKDF', false, ['deriveKey']);
    return crypto.subtle.deriveKey({ name: 'HKDF', hash: 'SHA-256', salt: new Uint8Array(0), info: enc.encode('review-manage:v1:token') },
      ikm, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
  }
  async function saveToken(t) {
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const c = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, await tokenKey(), enc.encode(t)));
    localStorage.setItem(TOKEN_KEY, JSON.stringify({ i: b64(iv), c: b64(c) }));
  }
  async function loadToken() {
    try {
      const s = JSON.parse(localStorage.getItem(TOKEN_KEY));
      if (!s) return null;
      return new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: unb64(s.i) }, await tokenKey(), unb64(s.c)));
    } catch { return null; }   // none, or saved under an older site key
  }

  /* ---- usernames and passwords (same rules as tools/site.mjs) ---- */
  function checkName(raw) {
    const n = norm(raw || '');
    if (!n) throw fail('Enter a username.');
    if (!/^[a-z0-9][a-z0-9._-]{1,31}$/.test(n)) throw fail('Usernames are 2-32 characters: letters, digits, dot, dash, underscore, starting with a letter or digit.');
    return n;
  }
  const ALPHA = 'abcdefghjkmnpqrstuvwxyz23456789';   // no i, l, o, 0, 1
  function genPassword() {
    const out = [];
    while (out.length < 16) {
      for (const b of crypto.getRandomValues(new Uint8Array(32))) {
        if (b < 248 && out.length < 16) out.push(ALPHA[b % 31]);   // 248 = 8 * 31: no bias
      }
    }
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

  /* ---- sign in / out ---- */
  function wipe() {
    if (K) K.fill(0);
    K = null; me = null; token = null; doc = null; docSha = null; dirty = local = false;
    for (const id of ['pw', 'c-pw', 'p-pw', 'g-token']) $(id).value = '';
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
    if (K) idle = setTimeout(() => signOut('Signed out after 15 minutes without activity.'), IDLE_MS);
  }

  $('f-signin').addEventListener('submit', async (ev) => {
    ev.preventDefault();
    const err = $('err-signin');
    const name = norm($('user').value), pw = $('pw').value;
    if (!name || !pw) { err.textContent = 'Enter your username and password.'; err.hidden = false; return; }
    err.hidden = true;
    $('go').disabled = true; $('go-spin').hidden = false; $('go-label').textContent = 'Checking…';
    try {
      const d = await readDoc();
      const id = await uid(name);
      const k = await unwrap(d, id, pw);
      if (!k) throw fail('Wrong username or password.');
      if (!isManager(d, id)) { k.fill(0); throw fail('This page is only for the manager accounts. Your account can still use the course sites.'); }
      K = k; me = { name, id }; doc = d;
      $('pw').value = '';
      token = await loadToken();
      if (token) { try { doc = await readDoc(); } catch (e) { token = null; } }
      $('me').textContent = name;
      $('c-pw').value = genPassword();
      $('p-pw').value = genPassword();
      $('g-keep').checked = !!localStorage.getItem(TOKEN_KEY);
      refreshStats();
      show('p-main');
      tab(token ? 'create' : 'github');
      if (!token) say('ok', '<p>To save changes straight to the site, add a GitHub token below. You can also make changes now and download <code>users.json</code> at the end.</p>');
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

  function refreshStats() {
    if (!doc) return;
    $('n-acc').textContent = Object.keys(doc.users).length;
    $('n-man').textContent = (doc.managers || []).length;
    $('gh-state').textContent = token ? 'GitHub' : dirty ? 'download' : 'manual';
    $('g-dl').textContent = dirty ? 'Download users.json (has unsaved changes)' : 'Download users.json';
  }

  /* ---- tabs ---- */
  function tab(name) {
    for (const b of document.querySelectorAll('.tab')) b.setAttribute('aria-selected', String(b.dataset.tab === name));
    for (const p of document.querySelectorAll('[data-pane]')) p.hidden = p.id !== 't-' + name;
  }
  for (const b of document.querySelectorAll('.tab')) b.addEventListener('click', () => { tab(b.dataset.tab); say(); });
  for (const b of document.querySelectorAll('[data-gen]')) b.addEventListener('click', () => { $(b.dataset.gen).value = genPassword(); });

  /* Run an action with the form's button disabled and errors shown. */
  function action(formId, fn) {
    $(formId).addEventListener('submit', async (ev) => {
      ev.preventDefault();
      if (!K) return signOut();
      const btn = $(formId).querySelector('button[type=submit]'), label = btn.textContent;
      btn.disabled = true; btn.textContent = 'Working…'; say();
      try { await fn(); }
      catch (e) { say('err', e.message); }
      finally { btn.disabled = false; btn.textContent = label; poke(); }
    });
  }
  const savedNote = (saved) => saved
    ? '<p>Saved to GitHub. It works on the sign-in page in about a minute, once the site has updated.</p>'
    : '<p><b>Not live yet.</b> Download <code>users.json</code> on the GitHub saving tab and upload it to the repo (or add a token there).</p>';
  function credCard(title, name, pw, saved) {
    return `<p><b>${esc(title)}</b></p><div class="cred"><span>Site</span><code>${esc(location.origin + BASE)}</code><span>Username</span><code>${esc(name)}</code><span>Password</span><code>${esc(pw)}</code></div>`
      + '<p>Send these to them privately. The password isn\'t stored anywhere, so copy it now.</p>'
      + `<p><button class="link" type="button" data-copy="${esc(`Site: ${location.origin + BASE}\nUsername: ${name}\nPassword: ${pw}`)}">Copy sign-in details</button></p>`
      + savedNote(saved);
  }
  $('ok').addEventListener('click', async (e) => {
    const b = e.target.closest('[data-copy]');
    if (!b) return;
    try { await navigator.clipboard.writeText(b.dataset.copy); b.textContent = 'Copied'; }
    catch { b.textContent = 'Copy failed: select the text above'; }
  });

  action('t-create', async () => {
    const name = checkName($('c-user').value), pw = $('c-pw').value;
    checkStrength(pw, name);
    const id = await uid(name);
    const { saved } = await change(async (d) => {
      if (d.users[id]) throw fail(`${name} already has an account. Use Reset password to give it a new one.`);
      d.users[id] = await wrap(id, pw, d.kdf.iter);
    }, 'Add an account (manage page)');
    say('ok', credCard(`Created ${name}.`, name, pw, saved));
    $('c-user').value = ''; $('c-pw').value = genPassword();
  });

  action('t-passwd', async () => {
    const name = checkName($('p-user').value), pw = $('p-pw').value;
    checkStrength(pw, name);
    const id = await uid(name);
    const { saved } = await change(async (d) => {
      if (!d.users[id]) throw fail(`There's no account called ${name}.`);
      d.users[id] = await wrap(id, pw, d.kdf.iter);
    }, 'Change an account password (manage page)');
    say('ok', credCard(`New password for ${name}.`, name, pw, saved));
    $('p-user').value = ''; $('p-pw').value = genPassword();
  });

  action('t-remove', async () => {
    const name = checkName($('r-user').value);
    const id = await uid(name);
    if (id === me.id) throw fail("You can't remove your own account here.");
    if (!confirm(`Remove the account ${name}? They won't be able to sign in again.`)) return;
    const { saved } = await change(async (d) => {
      if (!d.users[id]) throw fail(`There's no account called ${name}.`);
      if (isManager(d, id)) throw fail(`${name} is a manager account. Managers are changed by the site owner with tools/site.mjs.`);
      delete d.users[id];
    }, 'Remove an account (manage page)');
    say('ok', `<p><b>Removed ${esc(name)}.</b></p>` + savedNote(saved));
    $('r-user').value = '';
  });

  action('t-github', async () => {
    const t = $('g-token').value.trim();
    if (!t) throw fail('Paste a GitHub token first.');
    const prev = token;
    token = t;
    try {
      const r = await gh('');
      const repo = await r.json();
      if (!r.ok) throw fail('GitHub: HTTP ' + r.status);
      if (repo.permissions && !repo.permissions.push) throw fail(`That token can read ${OWNER}/${REPO} but not write to it.`);
      if (local) {
        // Carry unsaved changes over: commit our copy's accounts on top of what's on GitHub.
        const mine = doc;
        await change(async (d) => { d.users = mine.users; }, 'Update accounts (manage page)');
        dirty = local = false;
      } else doc = await readDoc();
    } catch (e) { token = prev; throw e; }
    if ($('g-keep').checked) await saveToken(t); else localStorage.removeItem(TOKEN_KEY);
    $('g-token').value = '';
    refreshStats();
    say('ok', `<p><b>Token works.</b> Changes now save straight to <code>${esc(OWNER + '/' + REPO)}</code>.</p>`);
    tab('create');
  });
  $('g-forget').addEventListener('click', () => {
    token = null; docSha = null; localStorage.removeItem(TOKEN_KEY); $('g-keep').checked = false;
    refreshStats(); say('ok', '<p>Token forgotten on this device.</p>');
  });
  $('g-dl').addEventListener('click', async () => {
    try {
      const d = local ? doc : await readDoc();
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([serialize(d)], { type: 'application/json' }));
      a.download = 'users.json';
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 5000);
      say('ok', `<p>Downloaded <code>users.json</code>. Upload it to the repo to replace the old one: on GitHub open <code>${esc(OWNER + '/' + REPO)}</code> → Add file → Upload files → commit to <code>${BRANCH}</code>. It's live about a minute later.</p>`);
      dirty = false; refreshStats();
    } catch (e) { say('err', e.message); }
  });

  $('g-repo').textContent = OWNER + '/' + REPO;
  if (!(window.crypto && crypto.subtle) || !window.isSecureContext) {
    $('p-load').innerHTML = '<h1>Manage accounts</h1><p class="lede">This browser can\'t run the page (it needs a secure https connection and Web Crypto).</p>';
  } else { show('p-signin'); $('user').focus(); }
})();
