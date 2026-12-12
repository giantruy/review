/* Sign-in for the review site.
 *
 * Every course page is stored encrypted (AES-256-GCM) in vault/. users.json holds, for each account,
 * the site key locked with a key made from that account's password (PBKDF2-SHA256, 600,000 rounds).
 * Signing in re-makes that key here, unlocks the site key, and stores a non-extractable copy in
 * IndexedDB. sw.js picks it up from there and decrypts each page as the browser asks for it.
 * The password itself never leaves this page.
 *
 * This file is also what 404.html runs, so a deep link such as /review/apsc182/#mock shows the
 * sign-in form first and then opens that page.
 */
(() => {
  'use strict';
  const BASE = new URL('./', document.currentScript.src).pathname;
  const enc = new TextEncoder();
  const $ = (id) => document.getElementById(id);
  const RELOADS = 'review:boot-reloads';
  let reg = null;   // this site's service worker registration
  // Was this page itself served by the worker? Read it now: once a new worker activates it claims the page.
  const servedByWorker = !!(navigator.serviceWorker && navigator.serviceWorker.controller);

  /* ---- small IndexedDB key-value store, shared with sw.js ---- */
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
  const getKV = (k) => kv('readonly', (s) => s.get(k));
  const putKV = (k, v) => kv('readwrite', (s) => s.put(v, k));
  const delKV = (k) => kv('readwrite', (s) => s.delete(k));

  const norm = (u) => u.trim().normalize('NFKC').toLowerCase();
  const unb64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
  const hex = (buf) => Array.from(new Uint8Array(buf), (b) => b.toString(16).padStart(2, '0')).join('');
  const fail = (msg, extra) => Object.assign(new Error(msg), extra);
  /* An account's access-until date (users.json "x", set on the manage page) includes that whole day. */
  const untilEnd = (x) => new Date(x + 'T23:59:59').getTime();

  function show(id) {
    for (const p of document.querySelectorAll('.panel')) p.hidden = p.id !== id;
  }

  /* Username + password -> the key that opens vault/. Throws {bad:true} for a wrong pair. */
  async function unlock(user, password) {
    let res;
    try { res = await fetch(BASE + 'users.json', { cache: 'no-cache' }); }
    catch { throw fail('offline', { net: true }); }
    if (!res.ok) throw fail('the account list did not load (HTTP ' + res.status + ')');
    const db = await res.json();
    const id = hex(await crypto.subtle.digest('SHA-256', enc.encode('review-user:v1:' + norm(user))));
    const acct = db.users[id];
    if (!acct) throw fail('bad login', { bad: true });
    const pwKey = await crypto.subtle.importKey('raw', enc.encode(password.normalize('NFKC')), 'PBKDF2', false, ['deriveKey']);
    const kek = await crypto.subtle.deriveKey(
      { name: 'PBKDF2', hash: 'SHA-256', salt: unb64(acct.s), iterations: db.kdf.iter },
      pwKey, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
    let raw;
    try {
      raw = new Uint8Array(await crypto.subtle.decrypt(
        { name: 'AES-GCM', iv: unb64(acct.i), additionalData: enc.encode('review-wrap:v1:' + id) }, kek, unb64(acct.w)));
    } catch { throw fail('bad login', { bad: true }); }
    if (acct.x && Date.now() > untilEnd(acct.x)) { raw.fill(0); throw fail('ended', { ended: acct.x }); }
    const ikm = await crypto.subtle.importKey('raw', raw, 'HKDF', false, ['deriveKey']);
    raw.fill(0);
    const key = await crypto.subtle.deriveKey(
      { name: 'HKDF', hash: 'SHA-256', salt: new Uint8Array(0), info: enc.encode('review-vault:v1:enc') },
      ikm, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
    return { key, wrap: acct.i, until: acct.x ? untilEnd(acct.x) : Infinity };
  }

  async function signOut() {
    try { await delKV('session'); } catch { /* nothing stored */ }
    const c = navigator.serviceWorker && navigator.serviceWorker.controller;
    if (c) c.postMessage({ type: 'reset' });
    location.replace(BASE);
  }

  /* Resolves once the worker can take requests. (navigator.serviceWorker.ready can stay pending when a
     just-unregistered worker is brought back, so watch the registration itself, with a time limit.) */
  function workerActive() {
    if (!reg || reg.active) return Promise.resolve();
    const w = reg.installing || reg.waiting;
    if (!w) return Promise.resolve();
    return new Promise((resolve) => {
      const t = setTimeout(resolve, 8000);
      w.addEventListener('statechange', () => {
        if (w.state === 'activated' || w.state === 'redundant') { clearTimeout(t); resolve(); }
      });
    });
  }

  function unsupported(why) {
    if (why) $('u-why').textContent = 'Details: ' + why;
    show('p-unsupported');
  }

  /* ---- sign-in form ---- */
  let busy = false;
  function setBusy(on) {
    busy = on;
    $('go').disabled = on;
    $('user').readOnly = on;
    $('pw').readOnly = on;
    $('go-spin').hidden = !on;
    $('go-label').textContent = on ? 'Unlocking…' : 'Sign in';
  }
  function showError(msg) {
    const e = $('err');
    e.textContent = msg;
    e.hidden = !msg;
    $('pw').setAttribute('aria-invalid', msg ? 'true' : 'false');
  }

  function wireForm() {
    $('form').addEventListener('submit', async (ev) => {
      ev.preventDefault();
      if (busy) return;
      const user = $('user').value, pw = $('pw').value;
      if (!norm(user) || !pw) { showError('Enter your username and password.'); (norm(user) ? $('pw') : $('user')).focus(); return; }
      showError('');
      setBusy(true);
      try {
        const { key, wrap, until } = await unlock(user, pw);
        const now = Date.now();
        // wrap: which password entry signed in, so sw.js can sign this browser out after a password reset.
        await putKV('session', { key, user: norm(user), wrap, at: now, exp: Math.min(until, now + ($('keep').checked ? 30 * 864e5 : 12 * 36e5)) });
        try { await delKV('notice'); } catch { /* none */ }
        sessionStorage.removeItem(RELOADS);
        const sw = navigator.serviceWorker;
        if (sw.controller) sw.controller.postMessage({ type: 'reset' });
        await workerActive();
        $('go-label').textContent = 'Opening…';
        location.reload();
      } catch (err) {
        setBusy(false);
        showError(err.bad ? 'Wrong username or password.'
          : err.ended ? 'This account\'s access ended on ' + new Date(err.ended + 'T12:00:00').toLocaleDateString() + '. Ask a manager if you still need it.'
          : err.net ? "Couldn't reach the site. Check your connection and try again."
          : "Couldn't sign in: " + err.message + '.');
        $('pw').select();
      }
    });
    $('peek').addEventListener('click', () => {
      const pw = $('pw'), on = pw.type === 'password';
      pw.type = on ? 'text' : 'password';
      $('peek').textContent = on ? 'Hide' : 'Show';
      $('peek').setAttribute('aria-pressed', String(on));
      pw.focus();
    });
    const caps = (ev) => { if (ev.getModifierState) $('caps').hidden = !ev.getModifierState('CapsLock'); };
    $('pw').addEventListener('keydown', caps);
    $('pw').addEventListener('keyup', caps);
    $('pw').addEventListener('blur', () => { $('caps').hidden = true; });
  }

  async function boot() {
    $('nf-home').href = BASE;
    $('nf-out').addEventListener('click', signOut);
    wireForm();

    if (!('serviceWorker' in navigator) || !window.isSecureContext || !(window.crypto && crypto.subtle)
        || !window.indexedDB || typeof DecompressionStream !== 'function') return unsupported();
    try { reg = await navigator.serviceWorker.register(BASE + 'sw.js', { scope: BASE, updateViaCache: 'none' }); }
    catch (e) { return unsupported(e.message); }

    let s = null, notice = null;
    try { s = await getKV('session'); notice = await getKV('notice'); }
    catch (e) { return unsupported('storage is blocked (' + (e && e.message || e) + ')'); }

    if (s && s.exp > Date.now()) {
      if (servedByWorker) {
        // Signed in and the worker served this load, so it passed this address through: nothing is stored here.
        $('nf-path').textContent = decodeURIComponent(location.pathname);
        $('nf-user').textContent = s.user;
        return show('p-notfound');
      }
      // Signed in, but this load skipped the worker (a hard reload, or its first start): load once more through it.
      let r = { n: 0, t: 0 };
      try { r = JSON.parse(sessionStorage.getItem(RELOADS)) || r; } catch { /* reset */ }
      if (Date.now() - r.t > 30000) r.n = 0;
      if (r.n < 2) {
        sessionStorage.setItem(RELOADS, JSON.stringify({ n: r.n + 1, t: Date.now() }));
        await workerActive();
        location.reload();
        return;
      }
      return unsupported('the page keeps loading without the service worker');
    }

    if (s) { try { await delKV('session'); } catch { /* gone */ } notice = notice || 'ended'; }
    if (notice) {
      try { await delKV('notice'); } catch { /* gone */ }
      $('note').textContent = notice === 'revoked'
        ? 'You were signed out: this account was removed, disabled, its access ended, or its password changed. Ask a manager if this is a mistake.'
        : 'You were signed out. Sign in again to continue.';
      $('note').hidden = false;
    }
    const rel = decodeURIComponent(location.pathname.slice(BASE.length)).replace(/index\.html$/, '');
    if (rel) {
      $('lede').textContent = 'Sign in to open ';
      const b = document.createElement('b');
      b.textContent = rel;
      $('lede').append(b, '.');
    }
    show('p-signin');
    $('user').focus();
  }

  boot().catch((e) => unsupported(e && e.message));
})();
