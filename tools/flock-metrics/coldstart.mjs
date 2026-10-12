// Does a cold start fly as a flock from the first second - and down to what count?
// Boots the page with the bird count pinned, finds the moment the flock goes live (the end of
// the empty-sky pause), and samples the flock's shape at fixed sim times after it: polarisation,
// local alignment, strays, sub-flocks and spacing. Built to answer "how small can a low-end
// device's starting flock be before the start turns back into the old mess?". Shares the page
// boot with run.mjs (see boot.mjs).
//
// Usage: node coldstart.mjs --birds 1500 [--pivot count|screen] [--w 1366 --h 768 --dpr 1 --mobile]
//        [--quality low] [--checks N] [--at 0.5,1,2,3,4,6,8,12,16,20] [--old] [--grow N]
//        [--renderEvery 15] [--seed 1] [--name LABEL]
//   --pivot count   the count-tuning pivot (PRETTY_BIRDS) IS the count, as on a device whose own
//                   ceiling is that count (the default). `screen` keeps the screen's pretty count
//                   as the pivot and pins the flock below it with ?birds=N instead.
//   --old           START_AT_FULL_COUNT = false: the flock grows from one bird, the start the
//                   cold-start change replaced. The yardstick for "chaotic".
//   --grow N        go live at --birds, then let the frame-rate governor grow the flock to N at its
//                   own pretty-mode rate (5% of N per second), as it does when a device turns out to
//                   have headroom. The pivot is N.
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
const BIRDS = +(args.birds || 1500);
const GROW = args.grow ? +args.grow : 0;
const PIVOT = GROW ? 'count' : (args.pivot || 'count');
const OLD = !!args.old;
const MOBILE = !!args.mobile;
const W = +(args.w || 1366), H = +(args.h || 768), DPR = +(args.dpr || 1);
const QUALITY = args.quality || 'low';
const AT = String(args.at || '0.5,1,2,3,4,6,8,12,16,20').split(',').map(Number);
const NAME = args.name || `${OLD ? 'old' : 'cold'}_${BIRDS}${GROW ? `to${GROW}` : ''}_${PIVOT}_${W}x${H}${MOBILE ? '_m' : ''}${args.probe ? '_probe' : ''}`;
const OUT = args.out || path.join(__dirname, 'results', 'coldstart');
fs.mkdirSync(OUT, { recursive: true });

// When the flock went live: the first step past the empty-sky pause, on either start.
// (The regex also matches the page from before the device probe gated this line.)
const extraPatches = [[/if \(now >= birdFadeInAfter( && !deviceProbePending)?\) \{/,
                       'if (now >= birdFadeInAfter$1) { if (window.__liveAt === undefined) window.__liveAt = now;']];
if (args.checks) extraPatches.push([new RegExp(`(${QUALITY}:\\s+\\{.*?)maxChecks: \\d+,`), `$1maxChecks: ${+args.checks},`]);
if (OLD) extraPatches.push(['const START_AT_FULL_COUNT = true;', 'const START_AT_FULL_COUNT = false;']);
// Pretty mode with the pivot pinned: the count the flock is tuned at is the count it flies.
if (PIVOT === 'count') extraPatches.push([/PRETTY_BIRDS = Math\.round\([^;]*\);/, `PRETTY_BIRDS = ${GROW || BIRDS};`]);
if (GROW) {
  // Start at BIRDS, then grow at the governor's own pretty-mode rate whatever the harness's
  // (throttled, so meaningless) frame rate reads; never trim.
  extraPatches.push(['let activeBoids = WALLPAPER_MODE ? MAX_BIRDS : STARTING_BIRDS;', `let activeBoids = ${BIRDS};`]);
  extraPatches.push(['if (fps < MIN_FPS && activeBoids > 1000) {', 'if (false) {']);
  extraPatches.push(['} else if (fps >= MAX_FPS && activeBoids < currentMax', '} else if (activeBoids < currentMax']);
}

const { page, t0, close } = await bootPage({
  variantName, pageName: NAME, birds: PIVOT === 'count' ? 0 : BIRDS, quality: QUALITY,
  width: W, height: H, dpr: DPR, mobile: MOBILE, freezeGovernor: !GROW,
  renderEvery: +(args.renderEvery || 15), seed: +(args.seed || 1), extraPatches, waitRamp: false, probe: !!args.probe,
  stopAtMs: 900 });

// The clock is held just short of the go-live (the pause is BIRD_FADE_IN_DELAY from a virtual
// t = 0, and the device probe can hold it longer), then stepped on in slices shorter than the
// first sample until the flock is live, so every sample below lands on its exact sim time.
const holdUntil = async (ms) => {
  await page.evaluate((ms) => { window.__stopAt = ms; }, ms);
  for (;;) {
    const st = await page.evaluate(() => ({ now: window.__vclock.now, live: window.__liveAt }));
    if (st.now >= ms) return st;
    await new Promise(r => setTimeout(r, 50));
  }
};
let tLive = 0;
for (let hold = 900; ; hold += 500 * Math.min(...AT)) {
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

const result = { name: NAME, variant: variantName, birds: BIRDS, grow: GROW, pivot: PIVOT, old: OLD,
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
