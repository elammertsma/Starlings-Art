// How long until a bird answers its neighbor, and how fast does the answer spread? Flies the SAME
// flock twice from the same start, on the same virtual clock, and in the second one a bird near the
// middle is made to break away (starlingsDebug.distract). Up to that step the two are bit-identical,
// so every difference after it was caused by that one bird: no correlation, no luck of the moment.
//
// Usage: node reaction.mjs [--seeds 1,2,3] [--name LABEL] [--patch 'NAME=value,NAME=value']
//        [--quality high] [--at 25] [--w 412 --h 915 --dpr 2.625 --desktop] [--lanes 4]
// Env: STARLINGS_HTML measures a different copy of the page.
//
// Reading the numbers. A shell's answer starts when its median bird is THRESHOLD degrees off the
// course it flies in the undisturbed flock. Distances are in meters at a 0.40 m wingspan, times in
// real seconds at 1.0x. The front's speed is a line through the shells from 0.5 m out. After about
// 0.6 s the two flocks drift apart by chaos alone, so late, far shells say little.
import { bootPage, parseArgs } from './boot.mjs';

const args = parseArgs(process.argv.slice(2));
const seeds = String(args.seeds || '1,2,3').split(',').map(Number);
const NAME = args.name || 'shipped', AT = +(args.at || 25), FRAMES = +(args.frames || 60), THRESHOLD = 2;
const desktop = !!args.desktop;
const patches = String(args.patch || '').split(',').filter(Boolean).map((p) => {
  const [, k, v] = p.match(/^(\w+)=(.+)$/);
  return [new RegExp(`const ${k}\\s*=\\s*[^;]+;`), `const ${k} = ${v};`];
});

async function fly(seed, kick) {
  const { page, simNow, close } = await bootPage({ pageName: `reaction_${NAME}_${seed}_${kick ? 1 : 0}`, birds: 0,
    quality: args.quality || 'high', width: +(args.w || (desktop ? 1280 : 412)), height: +(args.h || (desktop ? 720 : 915)),
    dpr: +(args.dpr || (desktop ? 1 : 2.625)), mobile: !desktop, freezeGovernor: true, renderEvery: 600, seed,
    waitRamp: false, stopAtMs: 100, extraPatches: patches, log: () => {} });
  // The page's loading is not on the virtual clock: let it finish before the flock starts to fly.
  await page.waitForLoadState('networkidle');
  await new Promise((r) => setTimeout(r, 3000));
  await page.evaluate((t) => { window.__stopAt = t; }, AT * 1000);
  while ((await simNow()) < AT - 0.001) await new Promise((r) => setTimeout(r, 200));
  await page.evaluate(({ frames, kick }) => {
    const D = window.starlingsDebug, W = 512, n = Math.floor(D.shownBirds);
    const R = window.__reaction = { n, v: [], p: null, id: -1, done: false, span: 8 * D.velocityUniforms.uBirdSize.value };
    const P = new Float32Array(W * W * 4), V = new Float32Array(W * W * 4);
    const read = (v, b) => D.renderer.readRenderTargetPixels(D.gpuCompute.getCurrentRenderTarget(v), 0, 0, W, W, b);
    const step = () => {
      read(D.positionVariable, P); read(D.velocityVariable, V);
      const v = new Float32Array(n * 3), p = new Float32Array(n * 3);
      for (let i = 0; i < W * W; i++) {               // the sort moves birds between texels: go by id
        const id = Math.round(P[i * 4 + 3]);
        if (!(id >= 0 && id < n)) continue;
        for (let c = 0; c < 3; c++) { v[id * 3 + c] = V[i * 4 + c]; p[id * 3 + c] = P[i * 4 + c]; }
      }
      R.v.push(Array.from(v));
      if (!R.p) {
        R.p = Array.from(p);
        const mid = [0, 1, 2].map((c) => { const s = []; for (let i = 0; i < n; i++) s.push(p[i * 3 + c]); s.sort((a, b) => a - b); return s[n >> 1]; });
        let near = Infinity;
        for (let i = 0; i < n; i++) { const d = Math.hypot(p[i * 3] - mid[0], p[i * 3 + 1] - mid[1], p[i * 3 + 2] - mid[2]); if (d < near) { near = d; R.id = i; } }
        if (kick) D.distract(2000, R.id);
      }
      if (R.v.length >= frames) { R.done = true; return; }
      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
    window.__stopAt = undefined;
  }, { frames: FRAMES, kick });
  while (!(await page.evaluate(() => window.__reaction.done))) await new Promise((r) => setTimeout(r, 200));
  const rec = await page.evaluate(() => window.__reaction);
  await close();
  return rec;
}

// A pair counts only if both flights are the same up to the kick. The page's loading is not on the
// virtual clock, so on a busy machine one can come out a frame apart: that pair flies again.
const same = (a, b) => a.n === b.n && a.p.every((x, i) => x === b.p[i]) && a.v[0].every((x, i) => x === b.v[0][i]);
const pairs = new Map(), todo = [...seeds], lanes = Math.max(1, Math.floor(+(args.lanes || 4) / 2));
await Promise.all(Array.from({ length: lanes }, async () => {
  while (todo.length) {
    const s = todo.shift(), still = [], kicked = [];
    for (let k = 0; k < 4 && !pairs.has(s); k++) {
      const [a, b] = await Promise.all([fly(s, false), fly(s, true)]);
      still.push(a); kicked.push(b);
      for (const x of still) for (const y of kicked) if (same(x, y)) pairs.set(s, [x, y]);
    }
    if (!pairs.has(s)) throw new Error(`seed ${s}: no two flights with the same start in 4 tries`);
  }
}));

const SHELLS = [[0, 0.7], [0.7, 1.2], [1.2, 2], [2, 3], [3, 4], [4, 5.5], [5.5, 8]];
const median = (a) => { const s = [...a].sort((x, y) => x - y); return s[s.length >> 1]; };
const starts = SHELLS.map(() => []), own = [], nearest = [], each = [];
for (const s of seeds) {
  const [A, B] = pairs.get(s), m = 0.4 / A.span, id = A.id;
  const off = (f, i) => {
    const a = A.v[f], b = B.v[f], k = i * 3;
    const c = (a[k] * b[k] + a[k + 1] * b[k + 1] + a[k + 2] * b[k + 2]) / Math.hypot(a[k], a[k + 1], a[k + 2]) / Math.hypot(b[k], b[k + 1], b[k + 2]);
    return Math.acos(Math.min(1, c)) * 180 / Math.PI;
  };
  const start = (ids) => {
    let was = 0;
    for (let f = 1; f < FRAMES; f++) { const now = median(ids.map((i) => off(f, i))); if (now >= THRESHOLD) return (f - 1 + (THRESHOLD - was) / (now - was)) / 60; was = now; }
    return NaN;
  };
  own.push(start([id]));
  const far = (i) => Math.hypot(A.p[i * 3] - A.p[id * 3], A.p[i * 3 + 1] - A.p[id * 3 + 1], A.p[i * 3 + 2] - A.p[id * 3 + 2]);
  const seven = Array.from({ length: A.n }, (_, i) => i).filter((i) => i !== id).sort((a, b) => far(a) - far(b)).slice(0, 7);
  for (const i of seven) { const t = start([i]); each.push(Number.isFinite(t) ? t : 1); } // never within the second: late
  nearest.push([start(seven), m * median(seven.map(far))]);
  SHELLS.forEach(([lo, hi], k) => {
    const ids = [];
    for (let i = 0; i < A.n; i++) { const d = m * Math.hypot(A.p[i * 3] - A.p[id * 3], A.p[i * 3 + 1] - A.p[id * 3 + 1], A.p[i * 3 + 2] - A.p[id * 3 + 2]); if (i !== id && d >= lo && d < hi) ids.push(i); }
    if (ids.length > 2) starts[k].push(start(ids));
  });
}
const mean = (a) => { const g = a.filter(Number.isFinite); return g.length ? g.reduce((x, y) => x + y, 0) / g.length : NaN; };
const pts = SHELLS.map(([lo, hi], k) => [(lo + hi) / 2, mean(starts[k])]).filter(([d, t]) => d > 0.5 && Number.isFinite(t));
const mx = mean(pts.map((p) => p[0])), mt = mean(pts.map((p) => p[1]));
const speed = 1 / (pts.reduce((a, [d, t]) => a + (d - mx) * (t - mt), 0) / pts.reduce((a, [d]) => a + (d - mx) ** 2, 0));
console.log(`REACTION ${NAME}: ${pairs.get(seeds[0])[0].n} birds, seeds ${seeds.join(' ')}. The bird itself ${(1000 * mean(own)).toFixed(0)} ms | ` +
  SHELLS.map(([lo, hi], k) => `${lo}-${hi} m ${(1000 * mean(starts[k])).toFixed(0)}`).join(', ') + ` ms | front ${speed.toFixed(0)} m/s`);
console.log(`   the 7 nearest birds of all ${seeds.length} flocks, one by one: middle one ${(1000 * median(each)).toFixed(0)} ms, a quarter within ${(1000 * [...each].sort((x, y) => x - y)[each.length >> 2]).toFixed(0)} ms`);
console.log(`   by flock (${mean(nearest.map((x) => x[1])).toFixed(1)} m): ${(1000 * mean(nearest.map((x) => x[0]))).toFixed(0)} ms (${nearest.map((x) => (1000 * x[0]).toFixed(0)).join('/')})`);
console.log('   by seed, nearest shells (ms): ' + starts.slice(0, 3).map((a) => a.map((t) => (1000 * t).toFixed(0)).join('/')).join('  '));
