// How tightly does the flock fly at each bird count, and does it burst? See README.md.
//   node density.mjs --birds 1000 --secs 60 [--every 0.5] [--quality ultra] [--seed 1]
//                    [--steps "40:100000,80:20000"]   change the count at those seconds
//                    [--checks 30]                    override the tier's neighbor budget
//                    [--sortEvery 1]                  sort once every N physics steps (a slow frame rate)
//                    [--patch NAME=value;NAME=value]  fly with other constants (SORT_FRAMES: how old the order is)
//                    [--patchFile FILE.mjs]           ...or with the page changed by the patches it exports
//                    [--eq 2.7]                       count neighbors nearer than this many wingspans as too close
//                    [--gap 4]                        birds this many wingspans apart are still one flock
// The flock starts and grows as it does for a visitor. Every sample is measured against the true
// neighbors, found on a grid, and against the six nearest the flight goes by (its seventh is a bird farther off).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { bootPage, parseArgs } from './boot.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const args = parseArgs(process.argv.slice(2));
const TIERS = { low: 16, medium: 20, high: 24, ultra: 30 };
const CHECKS = +(args.checks || TIERS[args.quality || 'ultra']);
const BIRDS = +(args.birds || 1000), SECS = +(args.secs || 60), EVERY = +(args.every || 0.5);
const FROM = +(args.from || 0), W = +(args.w || 1032), H = +(args.h || 432);
const NAME = args.name || `density_${BIRDS}_${CHECKS}_s${args.seed || 1}`;
const SPAN = 5.6, EQ = +(args.eq || 2.7), GAP = +(args.gap || 4);
const steps = (args.steps || '').split(',').filter(Boolean).map((s) => s.split(':').map(Number));
const extra = [
  [/(low:\s+\{.*?)maxChecks: \d+,/, `$1maxChecks: ${CHECKS},`],
];
if (+(args.sortEvery || 1) > 1) extra.push(['if (sortWorkPending && window.__harnessSortEarly) { runSortPasses();',
  `if (sortWorkPending && window.__harnessSortEarly) { if ((window.__se = (window.__se || 0) + 1) % ${+args.sortEvery} === 0) runSortPasses();`]);
if (args.patch) for (const p of String(args.patch).split(';')) {
  const [k, v] = p.split('=');
  extra.push([new RegExp(`const ${k}\\s*=\\s*[^;]+;`), `const ${k} = ${v};`]);
}
if (args.patchFile) extra.push(...(await import(path.resolve(args.patchFile))).default);
const { page, t0, close } = await bootPage({ pageName: NAME, birds: BIRDS, quality: 'low', width: W, height: H,
  freezeGovernor: true, waitRamp: false, renderEvery: 100000, seed: +(args.seed || 1), extraPatches: extra });

const runTo = async (sec) => {
  await page.evaluate((ms) => { window.__stopAt = ms; }, sec * 1000);
  while (!(await page.evaluate((ms) => window.__vclock.now >= ms - 1, sec * 1000))) await new Promise((r) => setTimeout(r, 30));
};
// hold the clock while loading: the start is off the virtual clock
for (;;) {
  const s = await page.evaluate(() => { window.__stopAt = window.__vclock.now + 200; return window.starlingsDebug ? window.starlingsDebug.shownBirds : 0; });
  if (s > 0) break;
  await new Promise((r) => setTimeout(r, 250));
}
const start = await page.evaluate(() => window.__vclock.now / 1000);

const read = () => page.evaluate(() => {
  const D = window.starlingsDebug, N = 512, sim = D.simulatedBirds;
  const rows = Math.min(N, Math.ceil(sim / N) + 9);
  const get = (v) => { const b = new Float32Array(N * rows * 4); D.renderer.readRenderTargetPixels(D.gpuCompute.getCurrentRenderTarget(v), 0, 0, N, rows, b); return b; };
  const pack = (b) => { const u = new Uint8Array(b.buffer); let s = ''; for (let i = 0; i < u.length; i += 32768) s += String.fromCharCode.apply(null, u.subarray(i, i + 32768)); return btoa(s); };
  const map = new Uint32Array(N * rows * 4); if (D.neighborMap) D.renderer.readRenderTargetPixels(D.neighborMap, 0, 0, N, rows, map);
  return { t: window.__vclock.now / 1000, shown: D.shownBirds, sim, sorts: D.sortsDone, draw: D.drawBound, p: pack(get(D.positionVariable)), v: pack(get(D.velocityVariable)), m: pack(map) };
});
const f32 = (s) => { const b = Buffer.from(s, 'base64'); return new Float32Array(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength)); };
const q = (a, p) => { const s = Float64Array.from(a).sort(); return s[Math.min(s.length - 1, Math.floor(p * s.length))]; };

function measure(s) {
  const P = f32(s.p), V = f32(s.v), M = new Uint32Array(f32(s.m).buffer), T = P.length / 4, live = [];
  for (let i = 0; i < T; i++) if (P[i * 4 + 3] < s.sim) live.push(i);
  // Every bird once, and none beyond what is drawn: a sort that loses or doubles one shows here.
  const ids = new Set(live.map((i) => P[i * 4 + 3])), wrong = Math.ceil(s.sim) - ids.size + live.length - ids.size + live.filter((i) => i >= s.draw).length;
  const n = live.length, c = [0, 0, 0], hv = [0, 0, 0];
  for (const i of live) { const sp = Math.hypot(V[i*4], V[i*4+1], V[i*4+2]) || 1; for (let a = 0; a < 3; a++) { c[a] += P[i*4+a] / n; hv[a] += V[i*4+a] / sp / n; } }
  const ext = [0, 0, 0], rad = [];
  for (const i of live) { const d = [0,1,2].map((a) => P[i*4+a] - c[a]); d.forEach((x, a) => { ext[a] += x * x / n; }); rad.push(Math.hypot(...d)); }
  // grid for the true neighbors
  const cell = Math.max(6, q(rad, 0.5) / Math.cbrt(n) * 2.2), grid = new Map();
  const key = (x, y, z) => (x + 2048) * 16777216 + (y + 2048) * 4096 + (z + 2048);
  const at = (i, a) => Math.floor(P[i*4+a] / cell);
  for (const i of live) { const k = key(at(i,0), at(i,1), at(i,2)); const g = grid.get(k); if (g) g.push(i); else grid.set(k, [i]); }
  const pick = Math.max(1, Math.floor(n / 2500)), d1 = [], d4 = [], d7 = [], seen = [], far = [], off = []; let overlap = 0, blind = 0, blindOf = 0, cnt = 0;
  for (let m = 0; m < n; m += pick) {
    const i = live[m], x = P[i*4], y = P[i*4+1], z = P[i*4+2], ci = [at(i,0), at(i,1), at(i,2)];
    let best = [];
    for (let R = 1; ; R++) {
      best = [];
      for (let a = -R; a <= R; a++) for (let b = -R; b <= R; b++) for (let e = -R; e <= R; e++) { const g = grid.get(key(ci[0]+a, ci[1]+b, ci[2]+e)); if (g) for (const j of g) if (j !== i) best.push([Math.hypot(P[j*4]-x, P[j*4+1]-y, P[j*4+2]-z), j]); }
      best.sort((a, b) => a[0] - b[0]);
      if ((best.length >= 7 && best[6][0] <= R * cell) || R > 9) break;
    }
    if (best.length < 7) continue;
    cnt++;
    d1.push(best[0][0]); d4.push(best[3][0]); d7.push(best[6][0]);
    if (best[0][0] < SPAN) overlap++;
    // its heading against that of the seven together
    const u = (j) => { const l = Math.hypot(V[j*4], V[j*4+1], V[j*4+2]) || 1; return [V[j*4]/l, V[j*4+1]/l, V[j*4+2]/l]; };
    const us = best.slice(0, 7).reduce((a, e) => { const h = u(e[1]); return [a[0]+h[0], a[1]+h[1], a[2]+h[2]]; }, [0, 0, 0]), me = u(i);
    off.push(Math.acos(Math.max(-1, Math.min(1, (us[0]*me[0]+us[1]*me[1]+us[2]*me[2]) / (Math.hypot(...us) || 1)))) * 57.2958);
    // what the flight goes by: texel numbers of 18 bits (NEIGHBOR_BITS_GLSL in the page)
    const w = [];
    for (let k = 0; k < 6; k++) {
      const bit = k * 18, o = i * 4 + (bit >> 5), a = bit & 31;
      const j = ((M[o] >>> a) | (a > 14 ? M[o + 1] << (32 - a) : 0)) & 0x3ffff;
      if (j !== i && j < T && P[j*4+3] < s.sim) w.push([Math.hypot(P[j*4]-x, P[j*4+1]-y, P[j*4+2]-z), j]);
    }
    w.sort((a, b) => a[0] - b[0]);
    const got = new Set(w.map((e) => e[1]));
    seen.push(best.slice(0, 6).filter((e) => got.has(e[1])).length / 6);
    far.push(w.reduce((a, e) => a + e[0], 0) / Math.max(1, w.length));
    for (const e of best.slice(0, 6)) if (e[0] < EQ * SPAN) { blindOf++; if (!got.has(e[1])) blind++; }
  }
  const mean = (a) => a.reduce((x, y) => x + y, 0) / a.length, r50 = q(rad, 0.5);
  // Is it one flock? Birds within GAP wingspans of each other that fly within 30 degrees of the same
  // way are in one group, and so are those they reach through others. `main` is the share of the birds in the largest group, `groups`
  // counts those with at least 1% of them.
  const link = GAP * SPAN, near = new Map(), up = new Int32Array(T).map((_, i) => i);
  const root = (i) => { while (up[i] !== i) i = up[i] = up[up[i]]; return i; };
  const cellOf = (i, a) => Math.floor(P[i*4+a] / link);
  for (const i of live) { const k = key(cellOf(i,0), cellOf(i,1), cellOf(i,2)); const g = near.get(k); if (g) g.push(i); else near.set(k, [i]); }
  for (const i of live) for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) for (let e = -1; e <= 1; e++) {
    const g = near.get(key(cellOf(i,0)+a, cellOf(i,1)+b, cellOf(i,2)+e));
    if (g) for (const j of g) if (j < i && V[j*4]*V[i*4] + V[j*4+1]*V[i*4+1] + V[j*4+2]*V[i*4+2] >= 0.866 * Math.hypot(V[j*4],V[j*4+1],V[j*4+2]) * Math.hypot(V[i*4],V[i*4+1],V[i*4+2]) && Math.hypot(P[j*4]-P[i*4], P[j*4+1]-P[i*4+1], P[j*4+2]-P[i*4+2]) <= link) up[root(i)] = root(j);
  }
  const size = new Map(); for (const i of live) { const k = root(i); size.set(k, (size.get(k) || 0) + 1); }
  const main = Math.max(...size.values()) / n, groups = [...size.values()].filter((c) => c >= 0.01 * n).length;
  // How even: the spread of the nearest bird's distance (nine in ten less one in ten, over the middle).
  // How soft the edge: birds with their 7 nearest spread over half as far again as the middle bird's. At
  // the face of an evenly filled flock that is a quarter farther, so a hard edge has few of them.
  const spread = (q(d1, .9) - q(d1, .1)) / q(d1, .5), loose = d7.filter((d) => d > 1.5 * q(d7, .5)).length / cnt;
  return { t: +(s.t - start).toFixed(2), n, main, groups, sorts: s.sorts, wrong, d1: q(d1, .5)/SPAN, d4: q(d4, .5)/SPAN, d7: q(d7, .5)/SPAN, overlap: overlap/cnt, spread, loose,
    off: mean(off), stray: off.filter((a) => a > 45).length / off.length, seen: mean(seen), blind: blind/Math.max(1, blindOf), tracked: q(far, .5)/SPAN, r50, ex: Math.sqrt(ext[0]), ey: Math.sqrt(ext[1]), ez: Math.sqrt(ext[2]), pol: Math.hypot(...hv) };
}
const rows = [], OUT = path.join(__dirname, 'results', 'density'); fs.mkdirSync(OUT, { recursive: true });
const show = (r) => `t ${r.t.toFixed(1).padStart(5)} n ${String(r.n).padStart(6)} sorts ${r.sorts}${r.wrong ? ` ${r.wrong} BIRDS LOST OR DOUBLED` : ''} | 1st ${r.d1.toFixed(2)} 4th ${r.d4.toFixed(2)} 7th ${r.d7.toFixed(2)} overlap ${(r.overlap*100).toFixed(0)}% spread ${(r.spread*100).toFixed(0)}% loose ${(r.loose*100).toFixed(0)}% | ${r.off.toFixed(0)} deg off its 7, ${(r.stray*100).toFixed(0)}% over 45 | sees ${(r.seen*100).toFixed(0)}% of its 6, misses ${(r.blind*100).toFixed(0)}% of those too close, tracked at ${r.tracked.toFixed(1)} | r50 ${r.r50.toFixed(0)} ext ${r.ex.toFixed(0)} ${r.ey.toFixed(0)} ${r.ez.toFixed(0)} pol ${r.pol.toFixed(2)} | ${r.groups} groups, ${(r.main*100).toFixed(0)}% in the largest`;
for (let t = FROM; t <= SECS + 1e-6; t += EVERY) {
  for (const s of steps) if (!s.done && t >= s[0]) { s.done = true; await page.evaluate((n) => window.starlingsSetBirdCount(n), s[1]); }
  await runTo(start + t);
  const r = measure(await read()); rows.push(r); console.log(show(r) + ` (${((Date.now()-t0)/1000).toFixed(0)}s)`);
}
fs.writeFileSync(path.join(OUT, NAME + '.json'), JSON.stringify({ args, rows }));
await close();
