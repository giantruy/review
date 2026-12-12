# Final exam review (sign-in required)

Study sites for first-year engineering courses, published at <https://giantruy.github.io/review/>.
The course pages are encrypted: this repository holds only ciphertext and a sign-in page. Ask the owner for an account.

## How the lock works

- `vault/` holds every course page as a separate AES-256-GCM blob. File names are keyed hashes and the page path is bound into each blob, so neither names nor contents can be read or swapped. `vault/manifest.bin` (also encrypted) maps paths to blobs.
- `users.json` holds, for each account, the site key wrapped with a key derived from that account's password (PBKDF2-SHA256, 600,000 rounds, random salt). Usernames are stored only as hashes. **No password is stored here.**
- `index.html` and `404.html` are the sign-in page (`login.js`). A correct password unwraps the site key in the browser, which keeps a non-extractable copy for 12 hours (or 30 days with "keep me signed in"). `sw.js`, a service worker, then decrypts each page as the browser asks for it. The password never leaves the browser.
- Deep links work: `/review/apsc182/#mock` shows the sign-in form, then opens that page.

## Manager accounts

The two manager accounts (listed by username hash under `"managers"` in `users.json`) can create accounts, reset passwords and remove accounts at <https://giantruy.github.io/review/manage/>, from any browser, with no command line.

- Signing in there with a manager password unlocks the site key in that tab only; new accounts get it wrapped with their own password, in the same format as `tools/site.mjs`. Other accounts get "managers only".
- To save straight to the site, a manager adds a GitHub fine-grained token for this repo with **Contents: Read and write** (optionally remembered on that device, encrypted with the site key). Without a token, download `users.json` and upload it to the repo.
- The manager check runs in the browser: the real protection on the account list is that only people who can write to this repo can change `users.json`.
- Accounts made on the manage page are not in `secrets/accounts.json`, so `rotate` can't carry them over: make them again after a rotate.
- Change who the managers are with `node tools/site.mjs manager add <username>` · `manager remove <username>` · `manager list`.

## For the owner

The readable site and the keys live next to this repo and are never committed:

```
review-site/
  public/    this repo
  src/       readable course sites
  secrets/   master.key and accounts.json (usernames and passwords)
```

From `public/`:

| Task | Command |
|---|---|
| Publish edits made in `src/` | `node tools/site.mjs build`, then commit and push |
| Add an account (generates a strong password) | `node tools/site.mjs add <username>` |
| New password / remove / list | `node tools/site.mjs passwd <username>` · `remove <username>` · `list` |
| Cut off everyone who signed in before (new site key) | `node tools/site.mjs rotate` |
| Lost `master.key`: rebuild it from any account | `node tools/site.mjs recover <username>` |
| Check the vault (or the live site) against `src/` | `node tools/site.mjs verify` · `verify --live https://giantruy.github.io/review/` |
| Test locally | `node tools/site.mjs serve`, then open <http://localhost:8190/review/> |

`build` installs a pre-commit check that refuses any commit containing a password, the site key, or an unencrypted page from `src/`.

Removing an account stops new sign-ins, but a browser already signed in keeps working until its sign-in ends. Run `rotate` to end those at once.
