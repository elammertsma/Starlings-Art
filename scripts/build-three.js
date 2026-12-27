/**
 * Packs three.js into the one plain script the whole app runs on.
 *
 * three.js stopped shipping a build that defines a global `THREE` (the last was r160), and the
 * Android app loads the page from file:///android_asset/ with no network, where ES modules do
 * not load at all. So the engine and the one add-on the simulation uses are bundled here into
 * a single classic script that defines `THREE`, the way the vendored r128 files used to:
 *
 *   node_modules/three (+ GPUComputationRenderer)  ->  assets/vendor/three.r188.js
 *
 * Both the simulation (starlings_gpu.html) and the Kinderdijk 3D scene
 * (assets/scene3d/kinderdijk3d.js, see scripts/build-scene3d.js) use this one copy, so there is
 * one engine, one renderer and one scene graph on the page.
 *
 * The output is committed, like the other vendored files, so a checkout runs without a build.
 * Rebuild it with `npm run build:three` after changing the three.js version in package.json,
 * and rename the output (here, in the HTML's two references, in htmlSource.ios.ts and in
 * THIRD-PARTY-NOTICES.md) when the release changes, so no cache serves the old engine to the
 * new page. The build is deterministic: the same three.js gives a byte-identical file.
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'assets', 'vendor', 'three.r188.js');
const EXPECTED_REVISION = '188';

let esbuild;
try {
  esbuild = require('esbuild');
} catch (e) {
  // A checkout without dev dependencies still has the committed bundle.
  if (fs.existsSync(OUT)) {
    console.warn('  build-three: esbuild is not installed; keeping the committed assets/vendor/three.r188.js');
    process.exit(0);
  }
  console.error('  build-three: esbuild is not installed and there is no built engine. Run "npm install".');
  process.exit(1);
}

const revision = require(path.join(ROOT, 'node_modules', 'three', 'package.json')).version.split('.')[1];
if (revision !== EXPECTED_REVISION) {
  console.error(`  build-three: node_modules/three is r${revision}, this script writes three.r${EXPECTED_REVISION}.js. ` +
    'Rename the output everywhere it is referenced (see the header of this file) before building.');
  process.exit(1);
}

// Everything three exports, plus the add-on, under the one global the page expects.
const ENTRY = `
export * from 'three';
export { GPUComputationRenderer } from 'three/addons/misc/GPUComputationRenderer.js';
`;

const before = fs.existsSync(OUT) ? fs.readFileSync(OUT) : null;
const result = esbuild.buildSync({
  stdin: { contents: ENTRY, resolveDir: ROOT, sourcefile: 'three-global.js', loader: 'js' },
  bundle: true,
  format: 'iife',
  globalName: 'THREE',
  minify: true,
  target: ['es2020'],
  legalComments: 'eof',
  tsconfigRaw: '{}',
  write: false,
  logLevel: 'warning',
});
const built = Buffer.from(result.outputFiles[0].contents);
if (before && before.equals(built)) {
  console.log('  build-three: assets/vendor/three.r188.js already up to date.');
} else {
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, built);
  console.log(`  build-three: three.js r${revision} -> assets/vendor/three.r188.js (${(built.length / 1024).toFixed(0)} KB)`);
}
