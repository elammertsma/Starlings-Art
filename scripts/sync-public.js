/**
 * Syncs the master simulation assets from the project root into public/.
 *
 * The MASTER copy of each file lives in the project root. The native app loads
 * them directly from root via require(); the web build serves them from public/.
 * To avoid maintaining two hand-edited copies, public/ is generated from root.
 *
 * Runs automatically before `npm start`, `npm run web`, and `npm run build:web`
 * (via the prestart / preweb / prebuild:web hooks). Run manually with `npm run sync`.
 *
 * If you add another local asset the HTML needs on web, add its filename to
 * MASTER_FILES below — that's the only list to maintain.
 */

const fs = require('fs');
const path = require('path');
const { applyVersionToHtml } = require('./version');

const ROOT = path.join(__dirname, '..');
const PUBLIC = path.join(ROOT, 'public');

const MASTER_FILES = ['starlings_gpu.html', 'Kinderdijk.webp', 'waddenzee.webp'];

fs.mkdirSync(PUBLIC, { recursive: true });

let copied = 0;
for (const name of MASTER_FILES) {
  const src = path.join(ROOT, name);
  const dest = path.join(PUBLIC, name);

  if (!fs.existsSync(src)) {
    console.warn(`  sync-public: WARNING master file missing: ${name} (skipped)`);
    continue;
  }

  // The HTML is stamped with the live version label (which can change via the git
  // commit count even when the master file is byte-identical), so always regenerate it.
  if (name.endsWith('.html')) {
    fs.writeFileSync(dest, applyVersionToHtml(fs.readFileSync(src, 'utf8')));
    console.log(`  sync-public: ${name} -> public/${name} (version stamped)`);
    copied++;
    continue;
  }

  // Other assets: skip the copy if the destination is already byte-current, so repeated
  // runs are cheap and don't churn file timestamps.
  if (fs.existsSync(dest)) {
    const s = fs.statSync(src);
    const d = fs.statSync(dest);
    if (s.size === d.size && d.mtimeMs >= s.mtimeMs) continue;
  }

  fs.copyFileSync(src, dest);
  console.log(`  sync-public: ${name} -> public/${name}`);
  copied++;
}

// Drop-in icon folder: copy assets/images/* -> public/images/* so the web build serves them
// next to the HTML (referenced as images/<file>). Add files there; no code changes needed.
const IMAGES_SRC = path.join(ROOT, 'assets', 'images');
const IMAGES_DEST = path.join(PUBLIC, 'images');
if (fs.existsSync(IMAGES_SRC)) {
  fs.mkdirSync(IMAGES_DEST, { recursive: true });
  for (const name of fs.readdirSync(IMAGES_SRC)) {
    const src = path.join(IMAGES_SRC, name);
    if (fs.statSync(src).isFile()) {
      fs.copyFileSync(src, path.join(IMAGES_DEST, name));
    }
  }
  console.log('  sync-public: assets/images/ -> public/images/');
  copied++;
}

// Vendored libraries: copy assets/vendor/* -> public/vendor/* so the web build serves three.js
// (three.r188.js, built by scripts/build-three.js) and the precompiled Tailwind CSS from our own
// origin instead of third-party CDNs. The HTML references them as vendor/<file>. (The native app stages the
// same folder via plugins/withLiveWallpaper.js.) Regenerate tailwind.css with `npm run build:css`.
const VENDOR_SRC = path.join(ROOT, 'assets', 'vendor');
const VENDOR_DEST = path.join(PUBLIC, 'vendor');
if (fs.existsSync(VENDOR_SRC)) {
  fs.mkdirSync(VENDOR_DEST, { recursive: true });
  for (const name of fs.readdirSync(VENDOR_SRC)) {
    const src = path.join(VENDOR_SRC, name);
    if (fs.statSync(src).isFile()) {
      fs.copyFileSync(src, path.join(VENDOR_DEST, name));
    }
  }
  console.log('  sync-public: assets/vendor/ -> public/vendor/');
  copied++;
} else {
  console.warn('  sync-public: WARNING assets/vendor missing — run "npm run build:three" && "npm run build:css".');
}

// The 3D backdrop: copy assets/scene3d/ -> public/scene3d/, folders and all. It holds the packed
// scenes (kinderdijk3d.js and waddenzee3d.js, built by scripts/build-scene3d.js) and Kinderdijk's textures, which the
// HTML loads as scene3d/<file> once the flock is flying. (The native app stages the same folder via
// plugins/withLiveWallpaper.js.)
const SCENE3D_SRC = path.join(ROOT, 'assets', 'scene3d');
const SCENE3D_DEST = path.join(PUBLIC, 'scene3d');
if (fs.existsSync(SCENE3D_SRC)) {
  fs.rmSync(SCENE3D_DEST, { recursive: true, force: true });
  fs.cpSync(SCENE3D_SRC, SCENE3D_DEST, { recursive: true });
  console.log('  sync-public: assets/scene3d/ -> public/scene3d/');
  copied++;
} else {
  console.warn('  sync-public: WARNING assets/scene3d missing — the 3D scenes will stay on their photos.');
}

if (copied === 0) {
  console.log('  sync-public: public/ already up to date.');
}
