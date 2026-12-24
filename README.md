# Repwise 2.0 — Complete Edition

A local-first personal training application built with React, TypeScript, Vite and Dexie/IndexedDB. No account, backend, cloud database or automatic synchronization is required.

## Deploy to the existing GitHub Pages repository

This project is configured for the repository path `/repwise/`.

1. Export a JSON backup from the currently deployed app (Settings → Export full backup). Keep it somewhere safe.
2. In GitHub, open `ywzrn6kd27-dotcom/repwise` and create a branch such as `repwise-2.0-upgrade` before replacing files.
3. Replace the repository's application files with the contents of this project ZIP. Keep `.github/workflows/deploy.yml` and the `public/` and `src/` folders. Do not upload the outer ZIP folder as a nested directory.
4. Commit the changes to the upgrade branch and open a pull request to `main`. Review the file list before merging.
5. After merging, open Actions and wait for the build and deploy jobs to pass. GitHub Pages should publish at `https://ywzrn6kd27-dotcom.github.io/repwise/`.
6. Open the deployed app in the same browser profile as the old app and import your backup in Settings if the existing records are not already present.

## Local development

Requirements: Node.js 20+ and npm.

```sh
npm install
npm run dev
```

Production build:

```sh
npm run build
npm run preview
```

## Data compatibility and migration

The IndexedDB database name remains `kinetra-local`. Version 2 adds goals, measurements, calendar plans and progress-photo tables while retaining the original `exercises`, `routines` and `sessions` tables. Existing records should remain available in the same browser profile. Export a backup before upgrading. The JSON import accepts the original backup keys (`exercises`, `routines`, `sessions`) and the additional version 2 collections.

## Features in this release

- Strength and mobility sessions, set logging, RPE/RIR, tempo, set-type labels, superset grouping, rest timer and session notes.
- Strength and mobility routine creation and launch.
- Exercise library search, custom exercise editing, favorites and optional user-entered video URLs.
- Mobility, stretching and Pilates starter movements.
- Session history, weekly dashboard, basic volume/session charts, best logged load per exercise and broad muscle-pattern summaries.
- Calendar planning with planned/completed/missed status.
- Goals with manual progress updates.
- Body measurements and locally stored progress photos.
- JSON backup/restore for core records and browser-side OCR text extraction from workout screenshots (review and enter extracted content manually).
- Unit display preference, responsive layout, PWA manifest and service worker caching.

## Known limitations

This is a broad functional upgrade, not a clinical or coaching system. Recommendations such as automated deloads/plateau detection, validated 1RM models, automatic progression, advanced periodization and detailed muscle-volume prescription are not implemented. Superset grouping and advanced set labels are logged as metadata; they are not a full specialized set-execution engine. OCR extracts text only; it does not automatically map and import a complete routine. Recurring calendar rules, drag-and-drop programming, recurring calendar rules, drag-and-drop programming, and fully automatic recovery from every browser crash scenario are not implemented. The unit preference changes the load display label; it does not automatically convert every historical load or measurement between units. Progress photos are embedded as data URLs in JSON backups, so backups containing many large photos can become very large. First visit requires an internet connection; service-worker caching improves repeat visits but cannot guarantee every route is available offline immediately.

## Privacy and media

Workout data and photos are stored in the current browser profile. No cloud sync is implemented. OCR runs in the browser; the OCR engine may need to be downloaded on first use. Exercise images and videos are not searched for or downloaded automatically. Optional video URLs and progress photos are user-provided.
