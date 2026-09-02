#!/usr/bin/env node
/**
 * Screenshots the simulation (or any page / local SVG) with headless Chrome.
 *
 *   node tools/shoot.js                                   # the sim from dist/, after 20s
 *   node tools/shoot.js --seconds=45 --birds=4000
 *   node tools/shoot.js --url=http://localhost:8080/_m_a.html --out=temp/variant.png
 *   node tools/shoot.js --url=file:///C:/path/fig.svg --size=1400x900 --seconds=0
 *   node tools/shoot.js --big                             # few, large birds, close to camera
 *
 * `--big` writes a scratch copy of the sim with the birds enlarged and the boundary box
 * pulled up to the camera. Individual birds are a few pixels across at normal settings,
 * so this is usually the only way a screenshot can show whether a wing looks right.
 *
 * NOTE: the dev server serves dist/, not public/ - this rebuilds dist/ first so you are
 * never shooting a stale build. That mistake has cost real time.
 */
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const { ROOT } = require('./lib/sim-source');
const { chromePath } = require('./lib/draw');
const { buildVariant, rebuildDist } = require('./lib/live');

const args = Object.fromEntries(process.argv.slice(2)
  .filter(a => a.startsWith('--'))
  .map(a => { const [k, v] = a.replace(/^--/, '').split('='); return [k, v ?? true]; }));
if (args.help) { console.log(fs.readFileSync(__filename, 'utf8').split('*/')[0]); process.exit(0); }

const seconds = args.seconds !== undefined ? Number(args.seconds) : 20;
const [w, h] = String(args.size || '1400x880').split('x').map(Number);
const out = path.resolve(args.out || path.join('temp', 'sim.png'));
fs.mkdirSync(path.dirname(out), { recursive: true });

let url = args.url;
if (!url) {
  if (args.big) {
    // Birds are ~4 px wide at default settings; enlarge them and pull the flock in close.
    buildVariant('shot', [
      ['const BIRD_SIZE_FACTOR = 1.3', 'const BIRD_SIZE_FACTOR = 9.0'],
      ['const BIRD_SIZE_VARIANCE = 0.2', 'const BIRD_SIZE_VARIANCE = 0.0'],
      ['const BOUNDARY_Z_MIN = -450', 'const BOUNDARY_Z_MIN = -40'],
      ['const BOUNDARY_Z_MAX = 65', 'const BOUNDARY_Z_MAX = 55'],
      ['const BASE_BOUNDARY_HEIGHT = 135', 'const BASE_BOUNDARY_HEIGHT = 70'],
    ], { recorder: false });
  }
  rebuildDist();
  const page = args.big ? '_m_shot.html' : '';
  const birds = args.birds || (args.big ? 60 : 2000);
  url = `http://localhost:8080/${page}?birds=${birds}&quality=${args.quality || 'low'}`;
}

// SwiftShader keeps the GPGPU path working without a GPU, at a few fps - fine for a still.
const chromeArgs = [
  '--headless=new', '--hide-scrollbars', '--enable-unsafe-swiftshader',
  '--use-gl=angle', '--use-angle=swiftshader',
  `--virtual-time-budget=${Math.max(1, seconds) * 1000}`,
  `--window-size=${w},${h}`, `--screenshot=${out}`, url,
];
try {
  execFileSync(chromePath(), chromeArgs, { stdio: 'pipe', timeout: (seconds + 120) * 1000 });
} catch (e) {
  if (!fs.existsSync(out)) { console.error('Screenshot failed:', e.message); process.exit(1); }
}
console.log(`wrote ${out}   (${w}x${h}, ${seconds}s of virtual time)`);
console.log(`source: ${url}`);
if (args.big) console.log('scratch page public/_m_shot.html left in place; `npm run tools:clean` removes it');
