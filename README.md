# Repwise — Personal Training Studio

Repwise is a local-first strength, mobility and recovery tracker. It is a multi-file React + TypeScript application using Vite and IndexedDB (Dexie) in the browser. No account, backend, cloud database, or automatic sync is required.

## Run locally

Requirements: Node.js 20+ and npm.

```bash
npm install
npm run dev
```

Open the local address printed by Vite (normally http://localhost:5173).

Create a production build with `npm run build`; preview it with `npm run preview`.

## Features present in the supplied Kinetra source

- Dashboard with recent activity and weekly training totals.
- Strength and mobility session modes, exercise rows, set/reps/weight or timed duration, rest timer, notes and session saving.
- Routine builder for strength and mobility routines; start a saved routine.
- Searchable exercise library, custom exercise creation/editing, categories, muscle groups, favorites and optional external video URL field.
- Mobility/stretch/Pilates starter exercise library.
- Session history and basic progress charts/statistics.
- Local JSON backup export/import, unit preference, and local data reset.
- Responsive desktop/mobile navigation.
- IndexedDB persistence through Dexie.
- PWA manifest and service-worker app-shell caching for repeat/offline loads after the first successful online load.

## Local data and compatibility

All records are stored in IndexedDB in the current browser profile. There is no automatic network transfer or sync. Different browsers/devices do not share data. Export backups regularly.

**Database compatibility:** the IndexedDB database name `kinetra-local` is intentionally retained so a browser profile that already contains the Kinetra database can continue using those records after this rebrand. Do not change that identifier unless you also implement a database migration.

Repwise imports the existing JSON backup shape containing `exercises`, `routines`, and `sessions`. Export a backup before upgrading or moving browsers.

## Media policy

Repwise does not automatically search for, add, or download exercise images or videos. The optional video URL is entered by the user and remains an external link. No exercise media is fetched automatically.

## Feature scope and release status

This package carries forward the features actually implemented in the supplied Kinetra project. It is **not yet the entire broader feature roadmap**. Advanced set methods (supersets, drop sets, RPE/RIR), calendar scheduling, expanded PR and analytics tools, body measurements/photos, OCR import, and richer mobility/Pilates timers and progress tools are not implemented in this source snapshot.

For production deployment, serve the generated `dist/` directory over HTTPS (or localhost for personal use). The service worker caches the application shell; it does not make the first visit work offline, nor does it cache external services.
