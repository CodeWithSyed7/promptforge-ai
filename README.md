![PromptForge](cover.svg)

# PromptForge

A simple **prompt manager** by Syed Eman ([CodeWithSyed786](https://github.com/CodeWithSyed7)) — save your best AI prompts with a title and category, then search, copy, edit or delete them whenever you need them.

## ✅ Working version (use this)

The working version lives in the [`web/`](web/) folder. It is plain HTML, CSS and JavaScript — no build step, no server, no account.

**To run it:** download/clone this repo and open `web/index.html` in your browser. That's it.

Features:

- Add prompts with title + category + prompt text
- Search by title, category or text
- One-click **Copy**, plus **Edit** and **Delete**
- Saved in your own browser (`localStorage`), so your prompts stay after refresh
- Comes with 3 sample prompts, clearly labelled "Sample", so you can see how it works — delete them anytime

Files: [`web/index.html`](web/index.html) · [`web/style.css`](web/style.css) · [`web/script.js`](web/script.js)

## ⚠️ Old experimental code (not working — kept for reference)

The rest of this repository (`App.css`, `apiService.ts`, `index.ts`, `app/`, `promptforge-backend/`, icons and build files in the root) is an earlier experimental attempt. **It does not currently run properly** — there is no root `package.json`, and the files were uploaded as a loose dump rather than a complete project. It is kept only for reference/history and is **not** deleted, but please don't rely on it. Use the `web/` version above.

Honest status: PromptForge today is a small, working, browser-based prompt manager — not a full AI platform. It may grow later; for now it does one job properly.

## Tech

HTML · CSS · JavaScript · localStorage

## Author

Syed Eman — CodeWithSyed786 · Emanflow Digital
