# Final exam review (sign-in required)

Study sites for first-year engineering courses, published at <https://giantruy.github.io/review/>.
The course pages are encrypted: this repository holds only ciphertext and a sign-in page. Ask the owner for an account.

## How the lock works

- `vault/` holds every course page as a separate AES-256-GCM blob. File names are keyed hashes and the page path is bound into each blob, so neither names nor contents can be read or swapped. `vault/manifest.bin` (also encrypted) maps paths to blobs.
- `users.json` holds, for each account, the site key wrapped with a key derived from that account's password (PBKDF2-SHA256, 600,000 rounds, random salt). Usernames are stored only as hashes. **No password is stored here.**
- `index.html` and `404.html` are the sign-in page (`login.js`). A correct password unwraps the site key in the browser, which keeps a non-extractable copy for 12 hours (or 30 days with "keep me signed in"). `sw.js`, a service worker, then decrypts each page as the browser asks for it. The password never leaves the browser.
- Deep links work: `/review/apsc182/#mock` shows the sign-in form, then opens that page.

## Manager accounts

The manager accounts (giantruy and happy, listed by username hash under `"managers"` in `users.json`) run accounts at <https://giantruy.github.io/review/manage/>, also reachable from the **Manage accounts** tab on the course list (only managers see it). Manager accounts can't be removed or disabled there.

- **Create** an account (username, generated password, optional note and "access until" date). It saves straight to the repo and works about a minute later.
- **Accounts made here** are listed with their usernames, passwords and notes. For each one: copy sign-in details, set or clear an access-until date, disable/enable, give a new password, edit the note, remove.
- A browser signed in to an account that was removed, disabled, ran past its date or got a new password is signed out on its next page load (`sw.js` checks `users.json`). Past its date, the sign-in page refuses it.
- **My password** changes a manager's own password.

How it's kept private: managers have a second key, the manager key, wrapped with their password under `"mgr.keys"`. It encrypts the account list (with passwords) and a GitHub token under `"mgr.list"` and `"mgr.token"`. Other accounts can't read either.

**One-time setup for direct saving:** a static site can only change `users.json` with a GitHub token. The repo owner makes a fine-grained token (Settings → Developer settings → Fine-grained tokens; only this repo; **Contents: Read and write**) and pastes it once on the manage page's Saving tab. After that, both managers save directly. If the token expires, paste a new one there. Until then, changes can be downloaded as `users.json` and uploaded by hand.

Owner commands: `node tools/site.mjs manager list` · `manager add <username> --by <existing manager>` · `manager remove <username>`. After `rotate`, accounts made on the manage page show as "Not on the site": press **Enable** on each.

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

**Reels narration** is recorded, not read by the browser: each course has `reels-audio/` (one mp3 per scene) and `reels-audio.js` (voice, timing and a hash of the script text per clip), made with the open Kokoro text-to-speech model and a cast of eight voices. If a reel's script changes, that scene falls back to the device voice until its clip is re-recorded. Reels rotate through four looks (cartoon duo, 3D block world, obby avatar, 3D math explainer); the 3D scenes are `reels/world3d.js` on a bundled three.js. **Ask AI** buttons on practice questions come from `common/ask-ai.js`.

If a push doesn't show up on the site, check the "pages build and deployment" run in the Actions tab: GitHub's deploy step sometimes times out. Re-run it there, or push the next commit, which deploys everything.

`build` installs a pre-commit check that refuses any commit containing a password, the site key, or an unencrypted page from `src/`.

Removing an account stops new sign-ins, but a browser already signed in keeps working until its sign-in ends. Run `rotate` to end those at once.
