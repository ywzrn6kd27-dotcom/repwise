# Push Repwise 2.0 to your existing GitHub Pages app

## Before you change anything

1. Open the currently deployed Repwise app in the browser/device where you have workout data.
2. Go to Settings → Export full backup and save `repwise-complete-backup.json` (or the existing `repwise-backup.json`).
3. Keep the backup outside the repository. IndexedDB data is browser-local and is not stored in GitHub.

## Recommended safe update: use a branch and pull request

1. Open https://github.com/ywzrn6kd27-dotcom/repwise.
2. Select the branch dropdown (currently `main`) → type `repwise-2.0-upgrade` → create the branch.
3. Open the new branch. Replace the existing app files with the files from the extracted `repwise-2.0` folder. Upload the *contents* of the folder, not the folder itself.
4. Ensure `.github/workflows/deploy.yml`, `src/`, `public/`, `index.html`, `package.json`, `vite.config.ts`, `tsconfig.json`, `tsconfig.app.json`, `manifest.webmanifest` and `repwise.svg` are at the repository root / expected paths.
5. Commit to `repwise-2.0-upgrade` with message `Build Repwise 2.0 complete edition`.
6. Create a pull request from `repwise-2.0-upgrade` into `main`. Review changed files and merge it.
7. Go to Actions. Wait for `Deploy Repwise to GitHub Pages` to show green checks for both `build` and `deploy`.
8. Open https://ywzrn6kd27-dotcom.github.io/repwise/ in the same browser profile. If the old service worker serves a stale app, close the app, reload once or twice, or clear only the site's cached files (do not clear site storage unless you have exported your data).
9. Open Settings → Import backup if your old data is not already visible. Importing the backup can create duplicate records if you import it more than once; import it once only.

## If the build fails

Open Actions → failed workflow → `build` → expand the red step and copy the first TypeScript/Vite error. Do not delete the old deployment or reset browser data. Fix the reported error on the upgrade branch, commit, and let Actions deploy again.

## Important

The app uses the same IndexedDB name `kinetra-local` and a Dexie schema upgrade, so existing browser records should remain available. Still, export a backup first. GitHub Pages only hosts static application files; it does not store users' workouts or synchronize data between devices.
