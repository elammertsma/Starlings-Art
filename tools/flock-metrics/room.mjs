// Where in its box does the flock fly, and how much of it is on screen? Reads every bird's place
// once a second of sim time, puts it through the page's own camera and into the box's own space,
// and reports the share of birds that are off screen (and past which edge), how deep in the box
// they sit and how far out to the sides. Built for "give the birds more room at the back so they
// stop leaving the screen": run the page before and after a change to the box and compare.
// Shares the page boot with run.mjs (see boot.mjs).
//
// Usage: node room.mjs [--variant NAME] [--name LABEL] [--w 412 --h 915 --dpr 2.625 --mobile]
//        [--quality high] [--birds N (default: the device's own pretty count)] [--secs 150]
//        [--every 1] [--renderEvery 600] [--seed 1]
// Env: STARLINGS_HTML measures a different copy of the page (A/B a change against the shipped one).
//
// Reading the numbers. "covers" is the birds on screen as squares of their wingspan, added up, and
// how much of the width nine in ten of them take up. "off screen" counts a bird by its centre; "sides", "top/bottom" and "far"
// say which edge it left by (far = beyond the camera's far plane, where a bird is not drawn at
// all); "well off" is the share more than 1.5x the screen's half-width or half-height from its
// middle. Depth is in the box's own space, along its tilt: 0 is the hinge the box turns about,
// the front wall is at the high end and the back wall at the low end (negative when it lies
// behind the hinge). "away" is the distance from the camera along its view, which is what sets
// a bird's size on screen. One run is one seed of a chaotic system: compare several.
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
const OUT = args.out || path.join(__dirname, 'results', 'room');
fs.mkdirSync(OUT, { recursive: true });

const { page, t0, simNow, waitSim, close } = await bootPage({
  variantName, pageName: NAME, birds: BIRDS, quality: QUALITY, width: W, height: H, dpr: DPR,
  mobile: MOBILE, freezeGovernor: !args.governor, renderEvery: +(args.renderEvery || 600),
  seed: +(args.seed || 1) });

// One sample: every live bird through the camera and into box space, reduced in the page.
const sample = () => page.evaluate(() => {
  const D = window.starlingsDebug, N = 512, T = window.THREE;
  const buf = new Float32Array(N * N * 4);
  D.renderer.readRenderTargetPixels(D.gpuCompute.getCurrentRenderTarget(D.positionVariable), 0, 0, N, N, buf);
  const shown = D.shownBirds, cam = D.camera, u = D.velocityUniforms;
  const view = new T.Matrix4().copy(cam.matrix).invert().elements, proj = cam.projectionMatrix.elements;
  const b = u.boundsData.value, tilt = u.boundsTiltAngle.value;
  const cosT = Math.cos(-tilt), sinT = Math.sin(-tilt), hingeY = (b.y + b.z) * 0.5;
  const zs = [], xs = [], away = [];
  let cover = 0; const nxs = [];
  let n = 0, off = 0, sides = 0, vert = 0, far = 0, wayOff = 0;
  for (let i = 0; i < N * N; i++) {
    if (!(buf[i * 4 + 3] < shown)) continue;
    const x = buf[i * 4], y = buf[i * 4 + 1], z = buf[i * 4 + 2];
    const vx = view[0] * x + view[4] * y + view[8] * z + view[12];
    const vy = view[1] * x + view[5] * y + view[9] * z + view[13];
    const vz = view[2] * x + view[6] * y + view[10] * z + view[14];
    const cw = -vz, nx = proj[0] * vx / cw, ny = proj[5] * vy / cw;
    const isFar = cw > cam.far, isSide = cw <= 0 || Math.abs(nx) > 1, isVert = cw > 0 && Math.abs(ny) > 1;
    n++;
    if (isFar) far++; else if (isSide) sides++; else if (isVert) vert++;
    if (isFar || isSide || isVert) off++; else { cover += (5.6 * proj[5] / cw / 2) ** 2 * innerHeight / innerWidth; nxs.push(nx); }
    if (cw <= 0 || Math.abs(nx) > 1.5 || Math.abs(ny) > 1.5) wayOff++;
    zs.push((y - hingeY) * sinT + (z - b.w) * cosT); xs.push(Math.abs(x)); away.push(cw);
  }
  const q = (a, p) => { a.sort((m, k) => m - k); return a[Math.min(a.length - 1, Math.floor(p * a.length))]; };
  return { t: window.__vclock.now / 1000, n, cover, span: nxs.length ? (q(nxs, 0.95) - q(nxs, 0.05)) / 2 : 0, off: off / n, sides: sides / n, vert: vert / n, far: far / n, wayOff: wayOff / n,
    z10: q(zs, 0.1), z50: q(zs, 0.5), z90: q(zs, 0.9), zMin: zs[0],
    x50: q(xs, 0.5), x90: q(xs, 0.9), x99: q(xs, 0.99),
    away50: q(away, 0.5), away99: q(away, 0.99) };
});

const rows = [];
const tStart = await simNow();
for (let k = 0; ; k++) {
  await waitSim(tStart + k * EVERY, 'watching');
  const s = await sample();
  rows.push(s);
  if (s.t - tStart >= SECS) break;
}

// The box as the page has it for this screen. The back wall's place and widening are constants
// of the page (flightBox); a page from before them has neither.
const box = await page.evaluate(() => {
  const D = window.starlingsDebug, u = D.velocityUniforms, b = u.boundsData.value;
  const shape = D.flockBox || null;
  return { halfWidth: b.x, front: u.boundsZMax.value - b.w, back: shape ? shape.back : 0,
           backHalfWidth: shape ? shape.backHalfWidth : b.x, far: D.camera.far, birds: Math.round(D.shownBirds) };
});

const mean = (k) => rows.reduce((a, r) => a + r[k], 0) / rows.length;
const most = (k) => Math.max(...rows.map(r => r[k]));
const result = { name: NAME, variant: variantName, width: W, height: H, dpr: DPR, mobile: MOBILE, quality: QUALITY,
  ...box, seconds: rows[rows.length - 1].t - rows[0].t,
  cover: mean('cover'), span: mean('span'), offScreen: mean('off'), offScreenWorst: most('off'), offSides: mean('sides'), offTopBottom: mean('vert'), offFar: mean('far'), wayOff: mean('wayOff'),
  depth: [mean('z10'), mean('z50'), mean('z90')], deepest: Math.min(...rows.map(r => r.zMin)),
  sideways: [mean('x50'), mean('x90'), mean('x99')], away: [mean('away50'), most('away99')],
  wallSec: (Date.now() - t0) / 1000, rows };
fs.writeFileSync(path.join(OUT, `${NAME}.json`), JSON.stringify(result));

const f = (v, d = 0) => v.toFixed(d), pc = (v) => (100 * v).toFixed(1) + '%';
console.log(`RESULT ${NAME}: ${box.birds} birds, box ${f(box.halfWidth)} either side at the front, ${f(box.backHalfWidth)} at the back, ` +
  `depth ${f(box.back)}..${f(box.front)} | covers ${pc(result.cover)} of the screen, ${pc(result.span)} of its width | off screen ${pc(result.offScreen)} (worst second ${pc(result.offScreenWorst)}; ` +
  `sides ${pc(result.offSides)}, top/bottom ${pc(result.offTopBottom)}, far ${pc(result.offFar)}; well off ${pc(result.wayOff)}) | ` +
  `depth p10/p50/p90 ${result.depth.map(v => f(v)).join('/')}, deepest ${f(result.deepest)} | ` +
  `|x| p50/p90/p99 ${result.sideways.map(v => f(v)).join('/')} | away p50 ${f(result.away[0])}, p99 at most ${f(result.away[1])} of ${f(box.far)} | ` +
  `${f(result.seconds)} s sim, ${f(result.wallSec)} s wall`);
await close();
