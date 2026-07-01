# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

"나의 버킷 리스트" (My Bucket List) — a single-page vanilla JavaScript web app for tracking life goals. No backend, no build step, no framework. All data persists in the browser's LocalStorage.

## Running the app

There is no build/lint/test tooling in this repo — it's static HTML/CSS/JS served as-is. To run it locally, use any of:

```bash
# Just open the file directly
open index.html

# Or serve it (avoids any file:// quirks)
python -m http.server 8000   # then visit http://localhost:8000
```

There are no package.json, test suite, linter, or bundler — don't assume npm scripts exist.

## Architecture

Three files form a strict two-layer split, loaded via plain `<script>` tags in `index.html` (storage.js before app.js, no module system, no bundler):

- **`js/storage.js`** — `BucketStorage`: a plain object acting as the sole data-access layer. Every read/write to LocalStorage goes through it (`load`, `save`, `addItem`, `updateItem`, `deleteItem`, `toggleComplete`, `getStats`, `getFilteredList`). It owns the LocalStorage key (`bucketList`) and the item shape `{ id, title, completed, createdAt, completedAt }` (`id` is `Date.now().toString()`).
- **`js/app.js`** — `BucketListApp`: owns all DOM interaction (element caching, event binding, rendering). It calls `BucketStorage` methods and re-renders by calling `this.render()` after every mutation — there's no diffing or reactive state, the whole list + stats re-render from scratch each time.
- **`css/styles.css`** — supplements Tailwind (loaded via CDN `<script>` in `index.html`, not a build plugin) with animations, the `.filter-btn.active` state, mobile breakpoint overrides, and a `prefers-color-scheme: dark` block (note: this dark-mode CSS exists but there is no JS toggle for it yet).

Key conventions to preserve when extending this code:

- **Global `app` instance**: `app.js` creates a single `app = new BucketListApp()` on `DOMContentLoaded` and rendered list items call back into it via inline `onclick="app.handleX(...)"` attributes (see `createBucketItemHTML` in `js/app.js`). New interactive elements in generated HTML should follow this same inline-handler pattern rather than introducing addEventListener-based delegation, to stay consistent with the rest of the file.
- **HTML escaping**: user-supplied `title` text is always passed through `escapeHtml()` before being interpolated into template strings (`js/app.js`). Any new code that injects user content into innerHTML must do the same to avoid XSS.
- **No direct LocalStorage access from app.js**: all persistence goes through `BucketStorage` methods, which each independently `load()` then `save()` (no in-memory cache/state object). Keep this pattern — don't add a parallel state store.
- **Korean-language UI and comments**: existing strings, alerts, confirmations, and JSDoc-style comments are in Korean — match this when adding new UI text or comments.

## Reference

`README.md` contains the full feature list, data shape documentation, and a backlog of unimplemented features (categories/tags, images, due dates, priority, JSON import/export, dark-mode toggle, drag-and-drop reordering) — check it before assuming a feature is missing or planning new work.
