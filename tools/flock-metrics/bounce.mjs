// Does the flock wander, or shuttle wall to wall? Tracks the flock's centre and mean heading
// through the box over sim time, under any device emulation, and reports how often it reverses
// along x and how much of the time it is simply flying along x. Built for "it just bounces back
// and forth on my phone": run the same build as a desktop and as a phone and compare.
// Shares the page boot with run.mjs (see boot.mjs).
//
// Usage: node bounce.mjs [--variant NAME] [--name LABEL] [--w 915 --h 412 --dpr 2.625 --mobile]
//        [--quality high] [--birds N (default: the device's own pretty count)] [--secs 150]
//        [--every 1] [--governor] [--renderEvery 600] [--seed 1] [--trace]
//   --governor   leave the FPS governor running (default: frozen, see FREEZE_GOVERNOR).
//   --trace      print the centre's track across the box, one row per ~2 s.
// Env: STARLINGS_HTML measures a different copy of the page (A/B a change against the shipped one).
//
// Reading the numbers (seed 1, 140-210 s, governor frozen; dev just before the turbulence fixes
// that came with this tool, then after):
//   3440x1440 desktop, Ultra, 22,000 birds   6.9 reversals/min, along x 67%, polarisation 0.54
//   915x412 phone, High, 11,537 birds        7.9 reversals/min, along x 62%, polarisation 0.62
//   412x915 phone, High, 11,537 birds       12.3 reversals/min, along x 44%, polarisation 0.65
//     ...with the turbulence fixes          11.9 reversals/min, along x 28%, polarisation 0.56
// A single run is one seed of a chaotic system: treat differences under ~25% as noise.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { bootPage, parseArgs } from './boot.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const args = parseArgs(process.argv.slice(2));
const variantName = args.variant || 'baseline';
const MOBILE = !!args.mobile;
const W = +(args.w || 1280), H = +(args.h || 720), DPR = +(args.dpr || 1);
const QUALITY = args.quality || (MOBILE ? 'high' : 'ultra'); // each platform's default tier
const BIRDS = +(args.birds || 0);
const SECS = +(args.secs || 150), EVERY = +(args.every || 1);
const NAME = args.name || `${variantName}_${W}x${H}${MOBILE ? '_mobile' : ''}`;
const OUT = args.out || path.join(__dirname, 'results', 'bounce');
fs.mkdirSync(OUT, { recursive: true });

const { page, rampEnd, t0, simNow, waitSim, close } = await bootPage({
  variantName, pageName: NAME, birds: BIRDS, quality: QUALITY, width: W, height: H, dpr: DPR,
  mobile: MOBILE, freezeGovernor: !args.governor, renderEvery: +(args.renderEvery || 600),
  seed: +(args.seed || 1) });

// Centre, spread and mean heading of the live flock, reduced in the page.
const sample = () => page.evaluate(() => {
  const D = window.starlingsDebug, N = 512;
  const bufP = new Float32Array(N * N * 4), bufV = new Float32Array(N * N * 4);
  D.renderer.readRenderTargetPixels(D.gpuCompute.getCurrentRenderTarget(D.positionVariable), 0, 0, N, N, bufP);
  D.renderer.readRenderTargetPixels(D.gpuCompute.getCurrentRenderTarget(D.velocityVariable), 0, 0, N, N, bufV);
  const shown = D.shownBirds;
  let n = 0, sx = 0, sy = 0, sz = 0, sxx = 0, vx = 0, vy = 0, vz = 0, ux = 0, uy = 0, uz = 0;
  for (let i = 0; i < N * N; i++) {
    if (!(bufP[i * 4 + 3] < shown)) continue;
    const x = bufP[i * 4], a = bufV[i * 4], b = bufV[i * 4 + 1], c = bufV[i * 4 + 2];
    const L = Math.hypot(a, b, c) || 1;
    n++; sx += x; sy += bufP[i * 4 + 1]; sz += bufP[i * 4 + 2]; sxx += x * x;
    vx += a; vy += b; vz += c; ux += a / L; uy += b / L; uz += c / L;
  }
  return { t: window.__vclock.now / 1000, cx: sx / n, cy: sy / n, cz: sz / n,
    sdx: Math.sqrt(Math.max(0, sxx / n - (sx / n) ** 2)),
    vx: vx / n, vy: vy / n, vz: vz / n, pol: Math.hypot(ux, uy, uz) / n };
});

const rows = [];
const tStart = await simNow();
for (let k = 0; ; k++) {
  await waitSim(tStart + k * EVERY, 'tracking');
  const s = await sample();
  rows.push(s);
  if (s.t - tStart >= SECS) break;
}

// Boundary, count and turbulence as the page computed them for this screen, read once the run
// is over so the count-dependent values have settled.
const box = await page.evaluate(() => {
  const u = window.starlingsDebug.velocityUniforms;
  return { boundX: u.boundsData.value.x, birds: Math.round(window.starlingsDebug.shownBirds),
           turbXZ: u.uTurbulenceWeightXZ.value, turbY: u.uTurbulenceWeightY.value };
});

// Heading state with hysteresis: +x / -x once the mean velocity is mostly along x, so a
// reversal is a real turn-around and not jitter about zero.
let state = 0, reversals = 0, alongX = 0;
for (const r of rows) {
  const ax = r.vx / (Math.hypot(r.vx, r.vy, r.vz) || 1e-9);
  if (Math.abs(ax) > 0.8) alongX++;
  if (ax > 0.5 && state !== 1) { if (state === -1) reversals++; state = 1; }
  else if (ax < -0.5 && state !== -1) { if (state === 1) reversals++; state = -1; }
}
const dur = rows[rows.length - 1].t - rows[0].t;
const mean = (k) => rows.reduce((a, r) => a + r[k], 0) / rows.length;
const cxN = rows.map(r => r.cx / box.boundX);
const result = { name: NAME, variant: variantName, width: W, height: H, dpr: DPR, mobile: MOBILE, quality: QUALITY,
  ...box, seconds: dur, reversals, reversalsPerMin: reversals / dur * 60, alongXFrac: alongX / rows.length,
  polarization: mean('pol'), centreRange: [Math.min(...cxN), Math.max(...cxN)], flockSdX: mean('sdx'),
  wallSec: (Date.now() - t0) / 1000, rows };
fs.writeFileSync(path.join(OUT, `${NAME}.json`), JSON.stringify(result));

if (args.trace) {
  for (let i = 0; i < rows.length; i += Math.max(1, Math.round(2 / EVERY))) {
    const r = rows[i], line = Array(41).fill(' ');
    line[0] = line[40] = '|'; line[20] = ':';
    const ax = r.vx / (Math.hypot(r.vx, r.vy, r.vz) || 1);
    line[Math.max(0, Math.min(40, Math.round((r.cx / box.boundX + 1) * 20)))] = ax > 0.5 ? '>' : ax < -0.5 ? '<' : 'o';
    console.log(`  ${(r.t - tStart).toFixed(0).padStart(4)}s ${line.join('')} pol ${r.pol.toFixed(2)}`);
  }
}
const f = (v, d = 2) => v.toFixed(d);
console.log(`RESULT ${NAME}: ${box.birds} birds, BOUNDARY_X ${f(box.boundX, 0)}, turb ${f(box.turbXZ, 4)}/${f(box.turbY, 4)} | ` +
  `${f(result.reversalsPerMin, 1)} reversals/min, along x ${f(100 * result.alongXFrac, 0)}%, pol ${f(result.polarization)}, ` +
  `centre ${f(result.centreRange[0])}..${f(result.centreRange[1])} of the half-width, spread ${f(result.flockSdX, 0)} | ${f(dur, 0)} s sim, ${f(result.wallSec, 0)} s wall`);
await close();
