/**
 * Packs the 3D scenes into plain scripts the simulation can load, one a scene.
 *
 * A scene's source lives in scene3d/<name>/src as ES modules. The Android app loads the page from
 * file:///android_asset/ with no network, where ES modules do not load at all. So each scene is
 * bundled into a single classic script that defines one global (see its src/embed.js), and touches
 * nothing else:
 *
 *   scene3d/kinderdijk/src/embed.js  ->  assets/scene3d/kinderdijk3d.js   (KinderdijkScene)
 *   scene3d/waddenzee/src/embed.js   ->  assets/scene3d/waddenzee3d.js    (WaddenzeeScene)
 *
 * The Waddenzee scene imports what it shares with Kinderdijk (the sky, the final image chain, the
 * settings panel) from Kinderdijk's source, so each script holds what its own scene needs and the
 * page loads only the one it draws.
 *
 * three.js is NOT in the bundles. The scenes run on the page's own copy, the global `THREE` that
 * assets/vendor/three.r188.js defines (scripts/build-three.js): one engine and one renderer for
 * the flock and the scene. Every `import ... from 'three'` in the source is answered from that
 * global (scene3d/three-global.js), so the page has to load the engine before a scene's script.
 *
 * The output is committed, like the other vendored scripts, so a checkout runs without a build.
 * It is rebuilt before every web and Android build (prebuild:web / prebuild:android), and by
 * hand with `npm run build:scene3d` after a change under scene3d/. The build is deterministic:
 * an unchanged source gives a byte-identical file.
 *
 * Kinderdijk's textures sit next to its script in assets/scene3d/kinderdijk/ (the Waddenzee scene
 * has none: its one small picture travels in its script). scripts/sync-public.js and
 * plugins/withLiveWallpaper.js copy the whole assets/scene3d/ folder next to the HTML.
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const SCENES = [
  { name: 'kinderdijk', global: 'KinderdijkScene' },
  { name: 'waddenzee', global: 'WaddenzeeScene' },
];
const outOf = (scene) => path.join(ROOT, 'assets', 'scene3d', `${scene.name}3d.js`);

let esbuild;
try {
  esbuild = require('esbuild');
} catch (e) {
  // A checkout without dev dependencies still has the committed bundles.
  if (SCENES.every((scene) => fs.existsSync(outOf(scene)))) {
    console.warn('  build-scene3d: esbuild is not installed; keeping the committed scripts in assets/scene3d/');
    process.exit(0);
  }
  console.error('  build-scene3d: esbuild is not installed and a built scene is missing. Run "npm install".');
  process.exit(1);
}

for (const scene of SCENES) {
  const OUT = outOf(scene);
  const rel = `assets/scene3d/${scene.name}3d.js`;
  const before = fs.existsSync(OUT) ? fs.readFileSync(OUT) : null;
  const result = esbuild.buildSync({
    entryPoints: [path.join(ROOT, 'scene3d', scene.name, 'src', 'embed.js')],
    bundle: true,
    format: 'iife',
    globalName: scene.global,
    minify: true,
    target: ['es2020'],
    legalComments: 'eof',
    // The scenes are plain JavaScript: the app's tsconfig.json (which extends Expo's) is not theirs.
    tsconfigRaw: '{}',
    // The settings panel's stylesheet travels in the script, and is put in the page with the panel.
    // So does a small picture a scene needs before anything else (the Waddenzee's layout map).
    loader: { '.css': 'text', '.png': 'dataurl' },
    // `import ... from 'three'` reads the page's global (see the header).
    alias: { three: path.join(ROOT, 'scene3d', 'three-global.js') },
    write: false,
    logLevel: 'warning',
  });
  const built = Buffer.from(result.outputFiles[0].contents);
  if (before && before.equals(built)) {
    console.log(`  build-scene3d: ${rel} already up to date.`);
  } else {
    fs.mkdirSync(path.dirname(OUT), { recursive: true });
    fs.writeFileSync(OUT, built);
    console.log(`  build-scene3d: scene3d/${scene.name}/src -> ${rel} (${(built.length / 1024).toFixed(0)} KB)`);
  }
}
