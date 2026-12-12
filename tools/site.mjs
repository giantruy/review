#!/usr/bin/env node
/*
 * Builds the encrypted review site and manages its accounts.
 *
 * Three folders sit side by side:
 *   public/   this git repo, what GitHub Pages serves: the sign-in page, sw.js, users.json and vault/.
 *   src/      the readable course sites. Never committed: `build` encrypts it into public/vault/.
 *   secrets/  master.key (the site key) and accounts.json (usernames and passwords). Never committed.
 *
 * Run from public/:
 *   node tools/site.mjs build                      encrypt ../src into vault/ (and install the pre-commit check)
 *   node tools/site.mjs add <user> [--password P]  new account; prints a generated password (--quiet: don't print it)
 *   node tools/site.mjs passwd <user> [--password P]
 *   node tools/site.mjs remove <user> [--rotate]
 *   node tools/site.mjs list
 *   node tools/site.mjs manager add <user> --by <manager>   make <user> a manager (asks for <manager>'s password)
 *   node tools/site.mjs manager remove <user> | list         who can use the account page at /review/manage/
 *   node tools/site.mjs rotate                     new site key: re-encrypts everything and signs everyone out
 *   node tools/site.mjs recover <user>             rebuild secrets/master.key from an account's password
 *   node tools/site.mjs verify [--live URL]        decrypt the vault (local, or the live site) and compare with src
 *   node tools/site.mjs export <folder>            decrypt the vault back into readable files
 *   node tools/site.mjs serve [port]               local server shaped like GitHub Pages: http://localhost:8190/review/
 *   node tools/site.mjs check                      the pre-commit check: blocks passwords, the key and plain pages
 *
 * Crypto (must match login.js and sw.js):
 *   site key K (32 random bytes)  ->  HKDF-SHA256(K, info "review-vault:v1:enc")  = AES-256-GCM page key
 *                                 ->  HKDF-SHA256(K, info "review-vault:v1:name") = HMAC key for blob names and IVs
 *   each account: PBKDF2-SHA256(password, 16-byte salt, 600,000 rounds) = AES-256-GCM key that wraps K
 *   managers also wrap MK, the manager key, the same way (users.json "mgr.keys", aad "review-mgr:v1:<id>").
 *   MK encrypts the manage page's account list and GitHub token (users.json "mgr.list", "mgr.token").
 *   users.json users[id].x = "YYYY-MM-DD": access ends after that day (set on the manage page).
 */
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import http from 'node:http';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = path.resolve(process.env.REVIEW_SRC || path.join(ROOT, '..', 'src'));
const SECRETS = path.resolve(process.env.REVIEW_SECRETS || path.join(ROOT, '..', 'secrets'));
const VAULT = path.join(ROOT, 'vault');
const USERS = path.join(ROOT, 'users.json');
const KEYFILE = path.join(SECRETS, 'master.key');
const ACCOUNTS = path.join(SECRETS, 'accounts.json');
const ITER = 600000;
const MOUNT = '/review/';
const RESERVED = /^(?:sw\.js|login\.js|users\.json|404\.html|manage\/|vault\/|tools\/)/;   // public files: a page can't use these paths
const JUNK = new Set(['Thumbs.db', 'desktop.ini']);

const TYPES = {
  html: 'text/html; charset=utf-8', htm: 'text/html; charset=utf-8', js: 'text/javascript; charset=utf-8',
  mjs: 'text/javascript; charset=utf-8', css: 'text/css; charset=utf-8', json: 'application/json; charset=utf-8',
  md: 'text/markdown; charset=utf-8', txt: 'text/plain; charset=utf-8', csv: 'text/csv; charset=utf-8',
  xml: 'application/xml', svg: 'image/svg+xml', webp: 'image/webp', png: 'image/png', jpg: 'image/jpeg',
  jpeg: 'image/jpeg', gif: 'image/gif', ico: 'image/x-icon', avif: 'image/avif', pdf: 'application/pdf',
  woff: 'font/woff', woff2: 'font/woff2', ttf: 'font/ttf', otf: 'font/otf', mp4: 'video/mp4', webm: 'video/webm',
  mp3: 'audio/mpeg', wasm: 'application/wasm',
};
const GZIP = /^(?:text\/|application\/(?:json|javascript|xml)|image\/svg)/;

const die = (msg) => { console.error(msg); process.exit(1); };
const ext = (f) => path.extname(f).slice(1).toLowerCase();
const sha = (b) => crypto.createHash('sha256').update(b).digest('hex');
const mb = (n) => (n / 1048576).toFixed(1) + ' MB';
const today = () => new Date().toISOString().slice(0, 10);

/* ---------- crypto ---------- */
const hkdf = (k, info) => Buffer.from(crypto.hkdfSync('sha256', k, Buffer.alloc(0), 'review-vault:v1:' + info, 32));
function seal(key, iv, data, aad) {
  const c = crypto.createCipheriv('aes-256-gcm', key, iv);
  c.setAAD(Buffer.from(aad));
  return Buffer.concat([iv, c.update(data), c.final(), c.getAuthTag()]);
}
function unseal(key, blob, aad) {
  const d = crypto.createDecipheriv('aes-256-gcm', key, blob.subarray(0, 12));
  d.setAAD(Buffer.from(aad));
  d.setAuthTag(blob.subarray(blob.length - 16));
  return Buffer.concat([d.update(blob.subarray(12, blob.length - 16)), d.final()]);
}
const readManifest = (kEnc, blob) => JSON.parse(zlib.gunzipSync(unseal(kEnc, blob, 'review-vault:v1:manifest')));

/* ---------- secrets ---------- */
function readMaster() {
  let txt;
  try { txt = fs.readFileSync(KEYFILE, 'utf8'); }
  catch (e) {
    if (e.code !== 'ENOENT') throw e;
    die(`No site key at ${KEYFILE}\nIf you have an account, rebuild it: node tools/site.mjs recover <username>`);
  }
  const k = Buffer.from(txt.trim(), 'base64');
  if (k.length !== 32) die(`${KEYFILE} isn't a 32-byte base64 key.`);
  return k;
}
function writeMaster(k) {
  fs.mkdirSync(SECRETS, { recursive: true });
  fs.writeFileSync(KEYFILE, k.toString('base64') + '\n');
  const readme = path.join(SECRETS, 'README.txt');
  if (!fs.existsSync(readme)) {
    fs.writeFileSync(readme, [
      'This folder holds the keys to the review site. Keep it private, keep it out of git, and keep a backup',
      '(a USB stick, or the two files in a password manager).',
      '',
      'master.key     the site key. Every course page in public/vault/ is encrypted with it.',
      'accounts.json  usernames and passwords. Passwords are stored only here, never in the git repo.',
      '',
      'Manage accounts from the public folder:  node tools/site.mjs add | passwd | remove | list',
      'Lost master.key? Any working username and password rebuilds it:  node tools/site.mjs recover <username>',
      '',
    ].join('\r\n'));
  }
}
const NOTE = 'Usernames and passwords for the review site. Private: this folder is not in the git repo. Manage with: node tools/site.mjs add | passwd | remove | list';
function loadAccounts() {
  try { return JSON.parse(fs.readFileSync(ACCOUNTS, 'utf8')); }
  catch (e) { if (e.code === 'ENOENT') return { _note: NOTE, accounts: {} }; throw e; }
}
function saveAccounts(a) {
  fs.mkdirSync(SECRETS, { recursive: true });
  fs.writeFileSync(ACCOUNTS, JSON.stringify(a, null, 2) + '\n');
}
function loadUsers() {
  try { return JSON.parse(fs.readFileSync(USERS, 'utf8')); }
  catch (e) { if (e.code === 'ENOENT') return { v: 1, kdf: { name: 'PBKDF2', hash: 'SHA-256', iter: ITER }, users: {} }; throw e; }
}
const saveUsers = (u) => fs.writeFileSync(USERS, JSON.stringify(u, null, 1) + '\n');

const norm = (u) => u.trim().normalize('NFKC').toLowerCase();
const uid = (name) => sha('review-user:v1:' + name);
function checkName(raw) {
  if (!raw) die('Give a username.');
  const n = norm(raw);
  if (!/^[a-z0-9][a-z0-9._-]{1,31}$/.test(n)) die('Usernames are 2-32 characters: letters, digits, dot, dash, underscore.');
  return n;
}
function wrap(master, name, pw, iter) {
  const id = uid(name), salt = crypto.randomBytes(16), iv = crypto.randomBytes(12);
  const kek = crypto.pbkdf2Sync(Buffer.from(pw.normalize('NFKC')), salt, iter, 32, 'sha256');
  const sealed = seal(kek, iv, master, 'review-wrap:v1:' + id);
  return [id, { s: salt.toString('base64'), i: iv.toString('base64'), w: sealed.subarray(12).toString('base64') }];
}
function unwrap(users, name, pw) {
  const id = uid(name), e = users.users[id];
  if (!e) return null;
  const kek = crypto.pbkdf2Sync(Buffer.from(pw.normalize('NFKC')), Buffer.from(e.s, 'base64'), users.kdf.iter, 32, 'sha256');
  try { return unseal(kek, Buffer.concat([Buffer.from(e.i, 'base64'), Buffer.from(e.w, 'base64')]), 'review-wrap:v1:' + id); }
  catch { return null; }
}

function wrapMgr(mk, name, pw, iter) {
  const id = uid(name), salt = crypto.randomBytes(16), iv = crypto.randomBytes(12);
  const kek = crypto.pbkdf2Sync(Buffer.from(pw.normalize('NFKC')), salt, iter, 32, 'sha256');
  return { s: salt.toString('base64'), i: iv.toString('base64'), w: seal(kek, iv, mk, 'review-mgr:v1:' + id).subarray(12).toString('base64') };
}
function unwrapMgr(users, name, pw) {
  const id = uid(name), e = users.mgr && users.mgr.keys && users.mgr.keys[id];
  if (!e) return null;
  const kek = crypto.pbkdf2Sync(Buffer.from(pw.normalize('NFKC')), Buffer.from(e.s, 'base64'), users.kdf.iter, 32, 'sha256');
  try { return unseal(kek, Buffer.concat([Buffer.from(e.i, 'base64'), Buffer.from(e.w, 'base64')]), 'review-mgr:v1:' + id); }
  catch { return null; }
}

const ALPHA = 'abcdefghjkmnpqrstuvwxyz23456789';   // no i, l, o, 0, 1: easy to read out and type
function genPassword() {
  const group = () => Array.from({ length: 4 }, () => ALPHA[crypto.randomInt(ALPHA.length)]).join('');
  return [group(), group(), group(), group()].join('-');   // 16 symbols from 31 = 79 bits
}
function checkStrength(pw, name) {
  const low = pw.toLowerCase();
  const weak = ['password', 'passw0rd', 'qwerty', '123456', 'letmein', 'welcome', 'admin', 'review', 'apsc', name];
  if (pw.length < 14) die('Passwords need at least 14 characters. Leave out --password to get a generated one.');
  if (new Set(pw).size < 8) die('That password repeats too much. Leave out --password to get a generated one.');
  if (weak.some((w) => w && low.includes(w))) die('That password contains a common word or the username. Leave out --password to get a generated one.');
}

/* ---------- build ---------- */
function walk(dir, base = '') {
  const out = [];
  const list = fs.readdirSync(path.join(dir, base), { withFileTypes: true }).sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0));
  for (const d of list) {
    if (d.name.startsWith('.') || JUNK.has(d.name)) continue;
    const rel = base ? base + '/' + d.name : d.name;
    if (d.isDirectory()) out.push(...walk(dir, rel));
    else if (d.isFile()) out.push(rel);
  }
  return out;
}

function build() {
  if (!fs.existsSync(SRC)) die(`No readable site at ${SRC}`);
  const master = readMaster();
  const kEnc = hkdf(master, 'enc'), kName = hkdf(master, 'name');
  const files = walk(SRC);
  const man = { v: 1, files: {} };
  const keep = new Set(['manifest.bin']);
  let added = 0, bytes = 0;
  fs.mkdirSync(VAULT, { recursive: true });
  for (const rel of files) {
    if (RESERVED.test(rel)) die(`src/${rel}: that path belongs to the sign-in page. Rename it.`);
    const data = fs.readFileSync(path.join(SRC, rel));
    const type = TYPES[ext(rel)] || 'application/octet-stream';
    const z = GZIP.test(type) ? 1 : 0;
    const body = z ? zlib.gzipSync(data, { level: 9 }) : data;
    // Name and IV come from a keyed hash of (path, exact bytes): unchanged files keep their blob, so a
    // rebuild only uploads what changed, and an IV is never reused for different content.
    const h = crypto.createHmac('sha256', kName).update(`v1\0${rel}\0${z}\0`).update(sha(body)).digest();
    const name = h.subarray(0, 16).toString('hex');
    if (keep.has(name + '.bin')) die('Blob name collision; this should never happen.');
    keep.add(name + '.bin');
    man.files[rel] = [name, type, z];
    const out = path.join(VAULT, name + '.bin');
    if (!fs.existsSync(out)) { fs.writeFileSync(out, seal(kEnc, h.subarray(16, 28), body, 'review-vault:v1:file:' + rel)); added++; }
    bytes += body.length;
  }
  // The manifest gets a random IV, so only rewrite it when its contents change (a no-op build leaves git clean).
  const json = JSON.stringify(man), mfile = path.join(VAULT, 'manifest.bin');
  let same = false;
  try { same = JSON.stringify(readManifest(kEnc, fs.readFileSync(mfile))) === json; } catch { /* missing or old key */ }
  if (!same) fs.writeFileSync(mfile, seal(kEnc, crypto.randomBytes(12), zlib.gzipSync(json, { level: 9 }), 'review-vault:v1:manifest'));
  let removed = 0;
  for (const f of fs.readdirSync(VAULT)) if (!keep.has(f)) { fs.rmSync(path.join(VAULT, f)); removed++; }

  // 404.html is the sign-in page too, so a deep link (/review/apsc182/#mock) asks for a password and then opens.
  fs.copyFileSync(path.join(ROOT, 'index.html'), path.join(ROOT, '404.html'));
  if (!fs.existsSync(path.join(ROOT, '.nojekyll'))) fs.writeFileSync(path.join(ROOT, '.nojekyll'), '');
  installHook();
  console.log(`vault: ${files.length} files, ${mb(bytes)} encrypted; ${added} new, ${removed} removed${same ? '' : ', manifest updated'}`);
  checkUsers(master);
}

function checkUsers(master) {
  const users = loadUsers(), acc = loadAccounts();
  const names = Object.keys(acc.accounts);
  if (!Object.keys(users.users).length) console.log('No accounts yet: node tools/site.mjs add <username>');
  for (const n of names) {
    const k = unwrap(users, n, acc.accounts[n].password);
    if (!k) console.warn(`Warning: ${n} is in secrets/accounts.json but can't sign in with that password (run passwd ${n}).`);
    else if (!k.equals(master)) console.warn(`Warning: ${n}'s entry in users.json opens a different site key (run passwd ${n}).`);
  }
  const extra = Object.keys(users.users).filter((id) => !names.some((n) => uid(n) === id)).length;
  if (extra) console.warn(`Note: users.json has ${extra} account(s) that aren't in secrets/accounts.json.`);
}

function installHook() {
  const git = path.join(ROOT, '.git');
  if (!fs.existsSync(git) || !fs.statSync(git).isDirectory()) return;
  const f = path.join(git, 'hooks', 'pre-commit');
  const body = '#!/bin/sh\n# Blocks commits that would publish a password, the site key or an unencrypted page (tools/site.mjs check).\nexec node tools/site.mjs check\n';
  if (fs.existsSync(f)) {
    if (fs.readFileSync(f, 'utf8') !== body) console.warn(`Note: ${f} already exists, so it wasn't replaced. Add: node tools/site.mjs check`);
    return;
  }
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, body, { mode: 0o755 });
  console.log('Installed the pre-commit check (.git/hooks/pre-commit).');
}

/* ---------- accounts ---------- */
function setPassword(name, opts, isNew) {
  const acc = loadAccounts(), users = loadUsers(), id = uid(name);
  const exists = !!(acc.accounts[name] || users.users[id]);
  if (isNew && exists) die(`${name} already has an account. To change its password: node tools/site.mjs passwd ${name}`);
  if (!isNew && !exists) die(`There's no account called ${name}.`);
  let master;
  if (isNew && !fs.existsSync(KEYFILE) && !Object.keys(users.users).length) {
    master = crypto.randomBytes(32);
    writeMaster(master);
    console.log(`Made a new site key: ${KEYFILE}`);
  } else master = readMaster();
  const pw = opts.password ?? genPassword();
  if (opts.password != null) checkStrength(pw, name);
  const [, ent] = wrap(master, name, pw, users.kdf.iter);
  if (users.users[id] && users.users[id].x) ent.x = users.users[id].x;
  if (!isNew && users.mgr && users.mgr.keys && users.mgr.keys[id]) {
    const old = acc.accounts[name] && acc.accounts[name].password;
    const mk = old && unwrapMgr(users, name, old);
    if (mk) users.mgr.keys[id] = wrapMgr(mk, name, pw, users.kdf.iter);
    else console.warn(`Warning: ${name} is a manager, and their old password isn't in accounts.json, so their manager key couldn't be moved to the new password.\nFix: node tools/site.mjs manager add ${name} --by <other manager>  (or change it on the manage page instead)`);
  }
  acc.accounts[name] = { password: pw, created: acc.accounts[name]?.created || today(), ...(isNew ? {} : { changed: today() }) };
  users.users[id] = ent;
  saveAccounts(acc);
  saveUsers(users);
  console.log(`${isNew ? 'Added' : 'New password for'} ${name}.`);
  console.log(opts.quiet ? `The password is in ${ACCOUNTS}` : `Password: ${pw}\n(also saved in ${ACCOUNTS})`);
  console.log('To publish: commit and push users.json.');
}

function remove(name, opts) {
  const acc = loadAccounts(), users = loadUsers(), id = uid(name);
  if (!acc.accounts[name] && !users.users[id]) die(`There's no account called ${name}.`);
  delete acc.accounts[name];
  delete users.users[id];
  if (users.managers) users.managers = users.managers.filter((m) => m !== id);
  if (users.mgr && users.mgr.keys) delete users.mgr.keys[id];
  saveAccounts(acc);
  saveUsers(users);
  console.log(`Removed ${name}: they can't sign in again once users.json is pushed.`);
  if (opts.rotate) return rotate();
  console.log('A browser where they are already signed in keeps working until that sign-in ends (at most 30 days).');
  console.log('To cut them off now, change the site key: node tools/site.mjs rotate');
}

function list() {
  const acc = loadAccounts(), users = loadUsers();
  const names = Object.keys(acc.accounts);
  if (!names.length) console.log('No accounts in secrets/accounts.json.');
  for (const n of names) {
    const a = acc.accounts[n];
    console.log(`${n.padEnd(20)} created ${a.created}${a.changed ? `, password changed ${a.changed}` : ''}${users.users[uid(n)] ? '' : '  (not in users.json!)'}`);
  }
  const extra = Object.keys(users.users).filter((id) => !names.some((n) => uid(n) === id)).length;
  if (extra) console.log(`+ ${extra} account(s) in users.json with no saved password`);
}

async function manager(sub, raw, opts) {
  const users = loadUsers(), acc = loadAccounts();
  users.managers = users.managers || [];
  if (sub === 'list' || !sub) {
    const known = Object.keys(acc.accounts).filter((n) => users.managers.includes(uid(n)));
    console.log(`${users.managers.length} manager account(s)${known.length ? ': ' + known.join(', ') : ''}`);
    return;
  }
  const name = checkName(raw), id = uid(name);
  if (sub === 'add') {
    if (!users.users[id]) die(`There's no account called ${name}. Add it first: node tools/site.mjs add ${name}`);
    const pw = acc.accounts[name]?.password ?? await askHidden(`Password for ${name}: `);
    if (!unwrap(users, name, pw)) die(`That isn't ${name}'s password.`);
    let mk;
    const hasMgrs = users.mgr && users.mgr.keys && Object.keys(users.mgr.keys).length;
    if (hasMgrs) {
      if (!opts.by) die(`Say which manager vouches for ${name}: --by <manager> (their password unlocks the manager key).`);
      const by = checkName(opts.by);
      const bpw = acc.accounts[by]?.password ?? await askHidden(`Password for ${by}: `);
      mk = unwrapMgr(users, by, bpw);
      if (!mk) die(`${by} isn't a manager, or that isn't their password.`);
    } else {
      mk = crypto.randomBytes(32);   // first manager: a new manager key (the manage page makes the account list)
      users.mgr = { keys: {} };
    }
    users.mgr.keys[id] = wrapMgr(mk, name, pw, users.kdf.iter);
    if (!users.managers.includes(id)) users.managers.push(id);
    console.log(`${name} is a manager: they can create accounts at /review/manage/.`);
  } else if (sub === 'remove') {
    users.managers = users.managers.filter((m) => m !== id);
    if (users.mgr && users.mgr.keys) delete users.mgr.keys[id];
    console.log(`${name} is no longer a manager.`);
  } else die('Usage: node tools/site.mjs manager add|remove|list [username]');
  saveUsers(users);
  console.log('To publish: commit and push users.json.');
}

function rotate() {
  const acc = loadAccounts(), users = loadUsers();
  const names = Object.keys(acc.accounts);
  if (!names.length) die('No accounts in secrets/accounts.json to carry over.');
  readMaster();   // make sure the current key exists before replacing it
  const lost = Object.keys(users.users).filter((id) => !names.some((n) => uid(n) === id)).length;
  const master = crypto.randomBytes(32);
  const fresh = { v: 1, kdf: { name: 'PBKDF2', hash: 'SHA-256', iter: ITER }, users: {} };
  for (const n of names) { const [id, ent] = wrap(master, n, acc.accounts[n].password, ITER); fresh.users[id] = ent; }
  for (const id of Object.keys(fresh.users)) if (users.users[id] && users.users[id].x) fresh.users[id].x = users.users[id].x;
  if (users.managers) fresh.managers = users.managers.filter((m) => fresh.users[m]);
  if (users.mgr) fresh.mgr = users.mgr;   // the manager key doesn't change; the manage page can restore its accounts
  writeMaster(master);
  saveUsers(fresh);
  console.log(`New site key. ${names.length} account(s) keep their passwords; everyone signs in again.`);
  if (lost) console.log(`${lost} account(s) with no saved password were dropped (accounts made on the manage page: sign in there and press Enable on each).`);
  build();
}

async function askHidden(q) {
  const stdin = process.stdin;
  if (!stdin.isTTY) {   // piped: one line per question
    if (!askHidden.lines) { let s = ''; for await (const chunk of stdin) s += chunk; askHidden.lines = s.split(/\r?\n/); }
    return askHidden.lines.shift() ?? '';
  }
  process.stdout.write(q);
  stdin.setRawMode(true);
  stdin.resume();
  stdin.setEncoding('utf8');
  return new Promise((resolve) => {
    let s = '';
    const onData = (chunk) => {
      for (const c of chunk) {
        if (c === '\r' || c === '\n') {
          stdin.setRawMode(false); stdin.pause(); stdin.off('data', onData); process.stdout.write('\n');
          return resolve(s);
        }
        if (c === '\u0003') { process.stdout.write('\n'); process.exit(130); }
        if (c === '\u007f' || c === '\b') s = s.slice(0, -1); else s += c;
      }
    };
    stdin.on('data', onData);
  });
}

async function recover(name, opts) {
  if (fs.existsSync(KEYFILE) && !opts.force) die(`${KEYFILE} already exists. Add --force to replace it.`);
  const users = loadUsers();
  if (!users.users[uid(name)]) die(`users.json has no account called ${name}.`);
  const pw = opts.password ?? await askHidden(`Password for ${name}: `);
  const master = unwrap(users, name, pw);
  if (!master) die('Wrong password.');
  writeMaster(master);
  console.log(`Saved the site key to ${KEYFILE}`);
}

/* ---------- checking ---------- */
async function verify(opts) {
  const master = readMaster(), kEnc = hkdf(master, 'enc');
  const base = opts.live ? opts.live.replace(/\/?$/, '/') : null;
  const get = base
    ? async (f) => {
      const r = await fetch(base + 'vault/' + f, { cache: 'no-store' });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return Buffer.from(await r.arrayBuffer());
    }
    : async (f) => fs.readFileSync(path.join(VAULT, f));
  const man = readManifest(kEnc, await get('manifest.bin'));
  const entries = Object.entries(man.files), srcLeft = new Set(walk(SRC)), bad = [];
  let ok = 0, next = 0;
  await Promise.all(Array.from({ length: base ? 8 : 1 }, async () => {
    while (next < entries.length) {
      const [rel, [name, , z]] = entries[next++];
      srcLeft.delete(rel);
      try {
        let body = unseal(kEnc, await get(name + '.bin'), 'review-vault:v1:file:' + rel);
        if (z) body = zlib.gunzipSync(body);
        if (body.equals(fs.readFileSync(path.join(SRC, rel)))) ok++; else bad.push(`${rel}: differs from src`);
      } catch (e) { bad.push(`${rel}: ${e.message}`); }
    }
  }));
  for (const rel of srcLeft) bad.push(`${rel}: in src but not in the vault (run build)`);
  console.log(`${base || 'vault/'}: ${ok} of ${entries.length} files decrypt and match src`);
  if (bad.length) { console.log(bad.slice(0, 25).join('\n')); process.exitCode = 1; }
}

function exportVault(dir) {
  if (!dir) die('Usage: node tools/site.mjs export <folder>');
  const out = path.resolve(dir);
  if (fs.existsSync(out) && fs.readdirSync(out).length) die(`${out} isn't empty.`);
  const kEnc = hkdf(readMaster(), 'enc');
  const man = readManifest(kEnc, fs.readFileSync(path.join(VAULT, 'manifest.bin')));
  let n = 0;
  for (const [rel, [name, , z]] of Object.entries(man.files)) {
    const f = path.resolve(out, ...rel.split('/'));
    if (!f.startsWith(out + path.sep)) die(`Unsafe path in manifest: ${rel}`);
    let body = unseal(kEnc, fs.readFileSync(path.join(VAULT, name + '.bin')), 'review-vault:v1:file:' + rel);
    if (z) body = zlib.gunzipSync(body);
    fs.mkdirSync(path.dirname(f), { recursive: true });
    fs.writeFileSync(f, body);
    n++;
  }
  console.log(`Wrote ${n} files to ${out}`);
}

/* Pre-commit: refuse anything that would put a password, the site key or a readable page on GitHub. */
function check() {
  const needles = [];
  try {
    const b64 = fs.readFileSync(KEYFILE, 'utf8').trim(), raw = Buffer.from(b64, 'base64');
    needles.push(['the site key', Buffer.from(b64)], ['the site key', Buffer.from(raw.toString('hex'))], ['the site key', raw]);
  } catch { /* no key on this machine */ }
  try { for (const [n, a] of Object.entries(loadAccounts().accounts)) needles.push([`${n}'s password`, Buffer.from(a.password)]); } catch { /* none */ }
  const plain = new Set();
  try { for (const rel of walk(SRC)) plain.add(sha(fs.readFileSync(path.join(SRC, rel)))); } catch { /* no src here */ }

  const git = (args, input) => execFileSync('git', args, { cwd: ROOT, input, maxBuffer: 1 << 30 });
  const staged = git(['diff', '--cached', '--name-only', '-z', '--diff-filter=ACMR']).toString().split('\0').filter(Boolean);
  const problems = [];
  for (const p of staged) {
    if (/^(?:src|secrets)\//.test(p) || /(?:^|\/)(?:master\.key|accounts\.json)$/.test(p)) problems.push(`${p}: private file`);
  }
  if (staged.length) {
    const out = git(['cat-file', '--batch'], staged.map((p) => ':' + p).join('\n') + '\n');
    let off = 0;
    for (const p of staged) {
      const nl = out.indexOf(10, off);
      const m = / blob (\d+)$/.exec(out.subarray(off, nl).toString());
      off = nl + 1;
      if (!m) continue;
      const body = out.subarray(off, off + Number(m[1]));
      off += body.length + 1;
      const hit = needles.find(([, n]) => n.length >= 8 && body.includes(n));
      if (hit) problems.push(`${p}: contains ${hit[0]}`);
      else if (body.length >= 64 && plain.has(sha(body))) problems.push(`${p}: an unencrypted copy of a page from src/`);
    }
  }
  if (problems.length) {
    console.error('Commit blocked: it would publish something private.\n  ' + problems.join('\n  ')
      + '\nUnstage those files (git restore --staged <file>). Pages go into the site through: node tools/site.mjs build');
    process.exit(1);
  }
}

/* ---------- local test server (mimics GitHub Pages under /review/) ---------- */
function serve(port) {
  port = Number(port) || 8190;
  http.createServer((req, res) => {
    const u = new URL(req.url, 'http://localhost');
    const notFound = () => {
      res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-cache' });
      res.end(req.method === 'HEAD' ? undefined : fs.readFileSync(path.join(ROOT, '404.html')));
    };
    if (u.pathname === '/' || u.pathname === MOUNT.slice(0, -1)) { res.writeHead(301, { Location: MOUNT }); return res.end(); }
    if (!u.pathname.startsWith(MOUNT) || !['GET', 'HEAD'].includes(req.method)) return notFound();
    let rel;
    try { rel = decodeURIComponent(u.pathname.slice(MOUNT.length)); } catch { return notFound(); }
    if (rel.split('/').some((s) => s === '..' || s.startsWith('.'))) return notFound();
    let f = path.join(ROOT, ...rel.split('/'));
    let st = fs.statSync(f, { throwIfNoEntry: false });
    if (st && st.isDirectory()) {
      if (!u.pathname.endsWith('/')) { res.writeHead(301, { Location: u.pathname + '/' + u.search }); return res.end(); }
      f = path.join(f, 'index.html');
      st = fs.statSync(f, { throwIfNoEntry: false });
    }
    if (!st || !st.isFile()) return notFound();
    res.writeHead(200, { 'Content-Type': TYPES[ext(f)] || 'application/octet-stream', 'Content-Length': st.size, 'Cache-Control': 'no-cache' });
    if (req.method === 'HEAD') return res.end();
    fs.createReadStream(f).pipe(res);
  }).listen(port, '127.0.0.1', () => console.log(`Serving ${ROOT} at http://localhost:${port}${MOUNT}`));
}

/* ---------- command line ---------- */
const [cmd, ...rest] = process.argv.slice(2);
const opts = {}, args = [];
for (let i = 0; i < rest.length; i++) {
  const a = rest[i];
  if (a === '--password') opts.password = rest[++i];
  else if (a === '--live') opts.live = rest[++i];
  else if (a === '--quiet') opts.quiet = true;
  else if (a === '--rotate') opts.rotate = true;
  else if (a === '--force') opts.force = true;
  else if (a === '--by') opts.by = rest[++i];
  else if (a.startsWith('--')) die(`Unknown option ${a}`);
  else args.push(a);
}
switch (cmd) {
  case 'build': build(); break;
  case 'add': setPassword(checkName(args[0]), opts, true); break;
  case 'passwd': setPassword(checkName(args[0]), opts, false); break;
  case 'remove': remove(checkName(args[0]), opts); break;
  case 'list': list(); break;
  case 'manager': await manager(args[0], args[1], opts); break;
  case 'rotate': rotate(); break;
  case 'recover': await recover(checkName(args[0]), opts); break;
  case 'verify': await verify(opts); break;
  case 'export': exportVault(args[0]); break;
  case 'serve': serve(args[0]); break;
  case 'check': check(); break;
  default: die('Commands: build, add, passwd, remove, list, manager, rotate, recover, verify, export, serve, check (see the top of tools/site.mjs)');
}
