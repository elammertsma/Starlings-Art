/**
 * Builds the public website into dist/ for Firebase Hosting.
 *
 * The site IS the simulation: starlings_gpu.html is served directly as the site root
 * (dist/index.html) — no Expo/React web shell and no <iframe>. This keeps all page
 * content, plus the SEO markup in the HTML <head> and the crawlable "About" prose,
 * on the actual URL search engines index (https://starlingsart.com/), and drops the
 * unused ~1 MB react-native-web bundle from the web payload (faster first paint).
 *
 * The native iOS/Android apps are unaffected: App.tsx loads starlings_gpu.html from
 * bundled assets, never from this web build. (App.web.tsx / `expo start --web` still
 * work for quick local dev; they just aren't the production web build anymore.)
 *
 * Pipeline — `npm run build:web`:
 *   1. prebuild:web (npm hook) runs build:css + version + sync-public, regenerating
 *      public/ with the version-stamped HTML, the scene photos, images/ and vendor/.
 *   2. this script assembles dist/ from public/ + a few root files (favicon, icon,
 *      robots.txt, sitemap.xml).
 * Then deploy with `firebase deploy --only hosting`.
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const PUBLIC = path.join(ROOT, 'public');
const DIST = path.join(ROOT, 'dist');

function copyDir(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, entry.name);
    const d = path.join(dest, entry.name);
    if (entry.isDirectory()) copyDir(s, d);
    else if (entry.isFile()) fs.copyFileSync(s, d);
  }
}

if (!fs.existsSync(PUBLIC)) {
  console.error('  build-web: public/ is missing. Run "npm run sync" first (prebuild:web does this).');
  process.exit(1);
}

// Start from a clean dist/ so stale artifacts (old Expo _expo bundle, Kinderdijk.png) don't linger.
fs.rmSync(DIST, { recursive: true, force: true });
fs.mkdirSync(DIST, { recursive: true });

// Copy every generated web asset from public/ (the scene photos, vendor/, images/) into dist/,
// EXCEPT the HTML — that becomes index.html below, so the simulation is the root document.
for (const entry of fs.readdirSync(PUBLIC, { withFileTypes: true })) {
  if (entry.name === 'starlings_gpu.html') continue;
  const s = path.join(PUBLIC, entry.name);
  const d = path.join(DIST, entry.name);
  if (entry.isDirectory()) copyDir(s, d);
  else if (entry.isFile()) fs.copyFileSync(s, d);
}

// The simulation HTML (already version-stamped by sync-public) becomes the site root.
const html = fs.readFileSync(path.join(PUBLIC, 'starlings_gpu.html'), 'utf8');
fs.writeFileSync(path.join(DIST, 'index.html'), html);

// Static SEO + branding files served straight from the root. Firebase serves real files
// before applying the catch-all rewrite, so these are reachable at /favicon.ico, /robots.txt, etc.
for (const name of ['favicon.ico', 'Starlings_icon_512.png', 'robots.txt', 'sitemap.xml']) {
  const src = path.join(ROOT, name);
  if (fs.existsSync(src)) fs.copyFileSync(src, path.join(DIST, name));
  else console.warn(`  build-web: WARNING missing ${name} (skipped)`);
}

console.log('  build-web: dist/ assembled — index.html = simulation, plus assets, icons, robots.txt, sitemap.xml.');
