# Starlings — project notes for Claude

## Branch workflow

- **Default behaviour for every task: start by creating a new branch off `dev`**
  (`git fetch origin dev && git checkout -b <topic> origin/dev`). Never commit
  directly to `dev` or `main`. Name the branch for the change (for example
  `claude/sharper-flock-edges`).
- Build and test on that branch. When done, push it and open the PR against
  `dev`; merge to `dev` from the PR.
- **Only promote `dev` to `main` with explicit permission** — pushing `main`
  triggers the production deploy through CI (Firebase Hosting).
- Every PR push deploys a Firebase preview channel and the bot comments the
  preview URL on the PR — use it for on-device testing before merging.

## Source of truth

- `starlings_gpu.html` in the repo root is the entire simulation and the only
  file to edit, apart from the two exceptions below. The copies under `public/` and the platform wrappers are
  generated — never edit them by hand.
- The website's own pages, `/about` and `/privacy`, are put together by `scripts/build-web.js` from `web/`
  and from the text between the `page:` markers in `starlings_gpu.html`. Text the app shows too is edited in
  `starlings_gpu.html`; the rest of the About page is in `web/about.html`. Cloudflare refuses new file paths,
  so a new page or file outside `scene3d/` also needs Eric to allow it there.
- The other exception is the 3D backdrops: their source is `scene3d/kinderdijk/src/` and
  `scene3d/waddenzee/src/`, packed into `assets/scene3d/kinderdijk3d.js` and
  `assets/scene3d/waddenzee3d.js` by `npm run build:scene3d`. The Waddenzee scene imports parts of
  Kinderdijk's, so a change there rebuilds both. Edit the source, rebuild, and commit both. See "The 3D backdrop" in `docs/commands.md`.
- The engine is three.js r188 for the simulation and the 3D scene alike: `assets/vendor/three.r188.js`,
  packed from the `three` dev dependency by `npm run build:three`. Generated and committed; never
  edit it by hand.
- The version label lives in `.VERSION` (the HTML keeps a
  "Version X.Y.Z build N" placeholder, stamped into generated copies at build
  time). Bump `.VERSION` on `dev`; the Android `versionCode` is the git commit
  count and needs no manual step.
- Every `.VERSION` bump gets an entry in `CHANGELOG.md` (Keep a Changelog:
  Added / Changed / Fixed under the new version's heading, linked to its PR).

## Commands

See `docs/commands.md` for the build/run/deploy reference (web preview,
standalone debug APK via `npm run deploy:android`, release AAB).
