/**
 * Packs the Kinderdijk 3D scene into one plain script the simulation can load.
 *
 * The scene's source lives in scene3d/kinderdijk/src as ES modules. The Android app loads the
 * page from file:///android_asset/ with no network, where ES modules do not load at all. So the
 * scene is bundled into a single classic script that defines one global, `KinderdijkScene` (see
 * scene3d/kinderdijk/src/embed.js), and touches nothing else:
 *
 *   scene3d/kinderdijk/src/embed.js  ->  assets/scene3d/kinderdijk3d.js
 *
 * three.js is NOT in the bundle. The scene runs on the page's own copy, the global `THREE` that
 * assets/vendor/three.r188.js defines (scripts/build-three.js): one engine and one renderer for
 * the flock and the scene. Every `import ... from 'three'` in the source is answered from that
 * global (scene3d/three-global.js), so the page has to load the engine before this script.
 *
 * The output is committed, like the other vendored scripts, so a checkout runs without a build.
 * It is rebuilt before every web and Android build (prebuild:web / prebuild:android), and by
 * hand with `npm run build:scene3d` after a change under scene3d/. The build is deterministic:
 * an unchanged source gives a byte-identical file.
 *
 * The scene's textures sit next to it in assets/scene3d/kinderdijk/. scripts/sync-public.js and
 * plugins/withLiveWallpaper.js copy the whole assets/scene3d/ folder next to the HTML.
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const ENTRY = path.join(ROOT, 'scene3d', 'kinderdijk', 'src', 'embed.js');
const OUT = path.join(ROOT, 'assets', 'scene3d', 'kinderdijk3d.js');

let esbuild;
try {
  esbuild = require('esbuild');
} catch (e) {
  // A checkout without dev dependencies still has the committed bundle.
  if (fs.existsSync(OUT)) {
    console.warn('  build-scene3d: esbuild is not installed; keeping the committed assets/scene3d/kinderdijk3d.js');
    process.exit(0);
  }
  console.error('  build-scene3d: esbuild is not installed and there is no built scene. Run "npm install".');
  process.exit(1);
}

const before = fs.existsSync(OUT) ? fs.readFileSync(OUT) : null;
const result = esbuild.buildSync({
  entryPoints: [ENTRY],
  bundle: true,
  format: 'iife',
  globalName: 'KinderdijkScene',
  minify: true,
  target: ['es2020'],
  legalComments: 'eof',
  // The scene is plain JavaScript: the app's tsconfig.json (which extends Expo's) is not its.
  tsconfigRaw: '{}',
  // The settings panel's stylesheet travels in the script, and is put in the page with the panel.
  loader: { '.css': 'text' },
  // `import ... from 'three'` reads the page's global (see the header).
  alias: { three: path.join(ROOT, 'scene3d', 'three-global.js') },
  write: false,
  logLevel: 'warning',
});
const built = Buffer.from(result.outputFiles[0].contents);
if (before && before.equals(built)) {
  console.log('  build-scene3d: assets/scene3d/kinderdijk3d.js already up to date.');
} else {
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, built);
  console.log(`  build-scene3d: scene3d/kinderdijk/src -> assets/scene3d/kinderdijk3d.js (${(built.length / 1024).toFixed(0)} KB)`);
}
