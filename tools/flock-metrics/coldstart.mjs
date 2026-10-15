// Does a cold start fly as a flock from the first second - and down to what count?
// Boots the page with the bird count pinned, finds the moment the flock goes live (when its
// reveal starts and it flies: once the start's steps, any device probe and the loading bar are
// done), and samples the flock's shape at fixed sim times after it: polarisation,
// local alignment, strays, sub-flocks and spacing. Built to answer "how small can a low-end
// device's starting flock be before the start turns back into the old mess?". Shares the page
// boot with run.mjs (see boot.mjs).
//
// Usage: node coldstart.mjs --birds 1500 [--pivot count|screen] [--start N] [--w 1366 --h 768 --dpr 1
//        --mobile] [--quality low] [--checks N] [--at 0.5,1,2,3,4,6,8,12,16,20] [--old]
//        [--renderEvery 15] [--seed 1] [--name LABEL]
//   --birds N       the flock's count: what it grows to from STARTING_BIRDS. 0 = the screen's own
//                   pretty count (pretty mode, which is what a visitor gets).
//   --pivot screen  the count-tuning pivot (PRETTY_BIRDS) is the screen's pretty count, as for a
//                   visitor, and the flock is pinned at --birds with ?birds=N (the default). `count`
//                   makes the pivot the count itself. A small flock behaves very differently against
//                   the two, so measure against `screen` unless you mean otherwise: a 250-bird
//                   flock tuned for its own size against a 3,727 pivot loses local alignment within
//                   seconds, where against a pivot of 250 it holds.
//   --start N       the count the flock goes live with (STARTING_BIRDS, 250 in the page). Set it to
//                   --birds to go live at full count, as the page did before the 250 start.
//   --old           START_AS_FLOCK = false: the flock grows from one bird, the start the cold start
//                   replaced. The yardstick for "chaotic".
//   --checks N      override the tier's maxChecks (the harness patches Low to 30; Low ships 20).
//   --probe         let the page's device probe run first (pretty mode only). Under the virtual
//                   clock it times every frame at 0 ms and so sizes nothing, but it still flies and
//                   parks birds and re-seeds them before the go-live: this checks that start.
//
// A single run is one seed of a chaotic system; compare counts at the same seed, and treat small
// differences as noise.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { computeMetrics } from './metrics.mjs';
import { bootPage, parseArgs } from './boot.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const args = parseArgs(process.argv.slice(2));
const variantName = args.variant || 'baseline';
const BIRDS = args.birds === undefined ? 1500 : +args.birds;
const START = args.start ? +args.start : 0;
const PIVOT = args.pivot || 'screen';
const OLD = !!args.old;
const MOBILE = !!args.mobile;
const W = +(args.w || 1366), H = +(args.h || 768), DPR = +(args.dpr || 1);
const QUALITY = args.quality || 'low';
const AT = String(args.at || '0.5,1,2,3,4,6,8,12,16,20').split(',').map(Number);
const NAME = args.name || `${OLD ? 'old' : 'cold'}${START ? `_from${START}` : ''}_${BIRDS || 'pretty'}_${PIVOT}_${W}x${H}${MOBILE ? '_m' : ''}${args.probe ? '_probe' : ''}`;
const OUT = args.out || path.join(__dirname, 'results', 'coldstart');
fs.mkdirSync(OUT, { recursive: true });

// When the flock went live: the first step past birdFadeInAfter (and past the device probe, in a
// run that has one), on either start.
const extraPatches = [['const edgeDist = effectiveTarget - smoothActiveBoids; // signed',
  'if (window.__liveAt === undefined && now >= birdFadeInAfter && !(typeof deviceProbePending !== "undefined" && deviceProbePending)) window.__liveAt = now;\n' +
  '                        const edgeDist = effectiveTarget - smoothActiveBoids; // signed']];
if (args.checks) extraPatches.push([new RegExp(`(${QUALITY}:\\s+\\{.*?)maxChecks: \\d+,`), `$1maxChecks: ${+args.checks},`]);
// (Both names: the flag was START_AT_FULL_COUNT before the 250 start.)
if (OLD) extraPatches.push([/const START_(AT_FULL_COUNT|AS_FLOCK) = true;/, 'const START_$1 = false;']);
if (START) extraPatches.push([/const STARTING_BIRDS = \d+;/, `const STARTING_BIRDS = ${START};`]);
// Pretty mode with the pivot pinned: the count the flock is tuned at is the count it flies.
if (PIVOT === 'count' && BIRDS) extraPatches.push([/PRETTY_BIRDS = Math\.round\([^;]*\);/, `PRETTY_BIRDS = ${BIRDS};`]);

const { page, t0, close } = await bootPage({
  variantName, pageName: NAME, birds: PIVOT === 'count' ? 0 : BIRDS, quality: QUALITY,
  width: W, height: H, dpr: DPR, mobile: MOBILE, freezeGovernor: true,
  renderEvery: +(args.renderEvery || 15), seed: +(args.seed || 1), extraPatches, waitRamp: false, probe: !!args.probe,
  stopAtMs: 50 });

// The clock is held short of the go-live - which waits for the start's steps, the device probe
// when there is one, and the loading bar - then stepped on a few frames at a time until the flock is live, so every
// sample below lands on its exact sim time.
const holdUntil = async (ms) => {
  await page.evaluate((ms) => { window.__stopAt = ms; }, ms);
  for (;;) {
    const st = await page.evaluate(() => ({ now: window.__vclock.now, live: window.__liveAt }));
    if (st.now >= ms) return st;
    await new Promise(r => setTimeout(r, 50));
  }
};
let tLive = 0;
for (let hold = 50; ; hold += 50) {
  const st = await holdUntil(hold);
  if (st.live !== undefined) { tLive = st.live / 1000; break; }
  if (hold > 60000) throw new Error('the flock never went live');
}

const readback = () => page.evaluate(() => {
  const D = window.starlingsDebug; const N = 512;
  const bufP = new Float32Array(N * N * 4), bufV = new Float32Array(N * N * 4);
  D.renderer.readRenderTargetPixels(D.gpuCompute.getCurrentRenderTarget(D.positionVariable), 0, 0, N, N, bufP);
  D.renderer.readRenderTargetPixels(D.gpuCompute.getCurrentRenderTarget(D.velocityVariable), 0, 0, N, N, bufV);
  const shown = D.shownBirds; const cam = D.camera; cam.updateMatrixWorld(true);
  const v = new THREE.Vector3(); const out = [];
  for (let i = 0; i < N * N; i++) {
    const id = bufP[i * 4 + 3]; if (!(id < shown)) continue;
    const x = bufP[i * 4], y = bufP[i * 4 + 1], z = bufP[i * 4 + 2];
    v.set(x, y, z).project(cam);
    out.push(id, x, y, z, bufV[i * 4], bufV[i * 4 + 1], bufV[i * 4 + 2], v.x, v.y, v.z);
  }
  return { t: window.__vclock.now / 1000, shown, data: out };
});

const rows = [];
for (const a of AT) {
  await holdUntil(1000 * (tLive + a));
  const s = await readback();
  const m = computeMetrics(s, { width: W, height: H });
  const row = { at: +(s.t - tLive).toFixed(2), shown: Math.round(s.shown), n: m.n };
  if (!m.error) Object.assign(row, { pol: m.polarization, locAli: m.localAlignment, nnMed: m.nnMed,
    stray: m.strayFrac, comps: m.components, largest: m.largestFrac, r50: m.r50 });
  rows.push(row);
  const f = (k, d = 2) => (row[k] === undefined ? '  -  ' : row[k].toFixed(d));
  console.log(`  [${NAME}] +${row.at.toFixed(1).padStart(4)}s shown ${String(row.shown).padStart(6)} pol ${f('pol')} ` +
    `locAli ${f('locAli')} nn ${f('nnMed', 1)} stray ${f('stray', 3)} comps ${row.comps ?? '-'} largest ${f('largest')} ` +
    `(${((Date.now() - t0) / 1000).toFixed(0)}s wall)`);
}

const result = { name: NAME, variant: variantName, birds: BIRDS, start: START || null, pivot: PIVOT, old: OLD,
  width: W, height: H, dpr: DPR, mobile: MOBILE, quality: QUALITY, checks: args.checks ? +args.checks : null,
  liveAtSec: tLive, wallSec: (Date.now() - t0) / 1000, rows };
fs.writeFileSync(path.join(OUT, `${NAME}.json`), JSON.stringify(result, null, 1));
const pick = (a) => rows.find(r => r.at >= a - 1e-6) || rows[rows.length - 1];
const early = rows.filter(r => r.at <= 4 && r.pol !== undefined);
const minPol = early.length ? Math.min(...early.map(r => r.pol)) : NaN;
const maxStray = early.length ? Math.max(...early.map(r => r.stray)) : NaN;
console.log(`RESULT ${NAME}: live at ${tLive.toFixed(2)}s | first 4 s: min pol ${minPol.toFixed(2)}, max stray ${maxStray.toFixed(3)} | ` +
  `+2s pol ${(pick(2).pol ?? NaN).toFixed(2)} locAli ${(pick(2).locAli ?? NaN).toFixed(2)} | ` +
  `+${rows[rows.length - 1].at}s pol ${(rows[rows.length - 1].pol ?? NaN).toFixed(2)} stray ${(rows[rows.length - 1].stray ?? NaN).toFixed(3)} | ` +
  `${((Date.now() - t0) / 1000).toFixed(0)}s wall`);
await close();
