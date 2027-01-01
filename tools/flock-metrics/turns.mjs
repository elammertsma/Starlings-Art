// How tightly do the birds turn, and how much of the time do they fly straight? Records every bird
// of a settled flock for some seconds and gives, over windows of a quarter of a second and a second,
// the rate of turn, the radius, and the share of near straight flight (under 20 degrees/s). Also how
// close together the birds fly.
//
// Usage: node turns.mjs [--seeds 1,2,3] [--name LABEL] [--patch 'NAME=value,NAME=value']
//        [--quality high] [--settle 12] [--seconds 5] [--w 412 --h 915 --dpr 2.625 --desktop] [--lanes 3]
// Env: STARLINGS_HTML measures a different copy of the page.
//
// Radii are in meters at a 0.40 m wingspan. Single flocks differ by 20%: compare several seeds.
import { bootPage, parseArgs } from './boot.mjs';

const args = parseArgs(process.argv.slice(2));
const seeds = String(args.seeds || '1,2,3').split(',').map(Number), desktop = !!args.desktop;
const NAME = args.name || 'shipped', F = Math.round(+(args.seconds || 5) * 60) + 1;
const patches = String(args.patch || '').split(',').filter(Boolean).map((p) => {
  const [, k, v] = p.match(/^(\w+)=(.+)$/);
  return [new RegExp(`const ${k}\\s*=\\s*[^;]+;`), `const ${k} = ${v};`];
});

async function fly(seed) {
  const { page, simNow, waitSim, close } = await bootPage({ pageName: `turns_${NAME}_${seed}`, birds: 0,
    quality: args.quality || 'high', width: +(args.w || (desktop ? 1280 : 412)), height: +(args.h || (desktop ? 720 : 915)),
    dpr: +(args.dpr || (desktop ? 1 : 2.625)), mobile: !desktop, freezeGovernor: true, renderEvery: 600, seed,
    extraPatches: patches, log: () => {} });
  await waitSim((await simNow()) + +(args.settle || 12), 'settle');
  await page.evaluate((F) => {
    const D = window.starlingsDebug, W = 512, n = Math.floor(D.shownBirds);
    const R = window.__turns = { f: 0, done: false, v: new Float32Array(F * n * 3), n, near: [], order: [], flat: [] };
    const P = new Float32Array(W * W * 4), V = new Float32Array(W * W * 4);
    const read = (v, b, rows) => D.renderer.readRenderTargetPixels(D.gpuCompute.getCurrentRenderTarget(v), 0, 0, W, rows, b);
    read(D.positionVariable, P, W);
    let last = 0;
    for (let i = 0; i < W * W; i++) if (P[i * 4 + 3] < n) last = i;
    const rows = Math.min(W, Math.ceil(last / W) + 2);
    const step = () => {
      read(D.positionVariable, P, rows); read(D.velocityVariable, V, rows);
      for (let i = 0; i < W * rows; i++) {             // the sort moves birds between texels: go by id
        const id = Math.round(P[i * 4 + 3]);
        if (id >= 0 && id < n) for (let c = 0; c < 3; c++) R.v[(R.f * n + id) * 3 + c] = V[i * 4 + c];
      }
      if (R.f % 60 === 0) {                            // how close they fly, how alike, how far out
        const at = [], mid = [0, 0, 0], head = [0, 0, 0];
        for (let i = 0; i < W * rows; i++) if (P[i * 4 + 3] < n) at.push(i * 4);
        const unit = (a) => { const l = Math.hypot(V[a], V[a + 1], V[a + 2]) || 1; return [V[a] / l, V[a + 1] / l, V[a + 2] / l]; };
        for (const a of at) { const u = unit(a); for (let c = 0; c < 3; c++) { head[c] += u[c] / at.length; mid[c] += P[a + c] / at.length; } }
        R.order.push(Math.hypot(...head));
        for (let q = 0; q < at.length; q += 7) {
          const a = at[q], u = unit(a), d = at.map((b) => [Math.hypot(P[a] - P[b], P[a + 1] - P[b + 1], P[a + 2] - P[b + 2]), b]).sort((x, y) => x[0] - y[0]);
          const off = d.slice(1, 8).map(([, b]) => { const w = unit(b); return Math.acos(Math.max(-1, Math.min(1, u[0] * w[0] + u[1] * w[1] + u[2] * w[2]))) * 57.2958; }).sort((x, y) => x - y);
          const up = d.slice(1, 8).map(([l, b]) => Math.asin(Math.min(1, Math.abs(P[a + 1] - P[b + 1]) / (l || 1))) * 57.2958);
          R.near.push([d[1][0], d[7][0], off[3], Math.hypot(P[a] - mid[0], P[a + 1] - mid[1], P[a + 2] - mid[2]), d[4][0], ...up]);
        }
        const sd = (c) => Math.sqrt(at.reduce((s, a) => s + (P[a + c] - mid[c]) ** 2, 0) / at.length);
        R.flat.push(sd(1) / Math.sqrt((sd(0) ** 2 + sd(2) ** 2) / 2));
      }
      if (++R.f >= F) { R.done = true; return; }
      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, F);
  while (!(await page.evaluate(() => window.__turns.done))) await new Promise((r) => setTimeout(r, 300));
  const out = await page.evaluate((F) => {
    const D = window.starlingsDebug, { n, v } = window.__turns, m = 0.4 / (8 * D.velocityUniforms.uBirdSize.value), dt = window.__vclock.step / 1000;
    const q = (a, k) => { const s = Float64Array.from(a).sort(); return s[Math.floor(k * (s.length - 1))]; };
    const near = window.__turns.near, col = (k) => near.map((x) => x[k]), order = window.__turns.order;
    const ups = near.flatMap((x) => x.slice(5)), share = (a, f) => 100 * a.filter(f).length / a.length;
    const res = { n, level: [q(ups, 0.5), share(ups, (x) => x > 45), window.__turns.flat.reduce((a, b) => a + b, 0) / window.__turns.flat.length, share(near, (x) => x[0] * m < 0.4)], flock: [q(col(0), 0.5) * m, q(col(1), 0.5) * m, 100 * col(1).filter((x) => x * m > 3).length / near.length, q(col(2), 0.5), order.reduce((a, b) => a + b, 0) / order.length, q(col(3), 0.5) * m, q(col(4), 0.5) * m] };
    for (const [key, win] of [['quarter', 15], ['second', 60]]) {
      const rate = [], radius = [];
      for (let i = 0; i < n; i++) for (let f = 0; f + win < F; f += win) {
        const A = (f * n + i) * 3, B = ((f + win) * n + i) * 3;
        const a = Math.hypot(v[A], v[A + 1], v[A + 2]), b = Math.hypot(v[B], v[B + 1], v[B + 2]);
        if (a < 1e-6 || b < 1e-6) continue;
        const w = Math.acos(Math.max(-1, Math.min(1, (v[A] * v[B] + v[A + 1] * v[B + 1] + v[A + 2] * v[B + 2]) / a / b))) / (win * dt);
        rate.push(w * 57.2958); radius.push((a + b) / 2 * 60 * D.timeScale.scale * m / Math.max(w, 1e-3));
      }
      res[key] = { rate: [q(rate, 0.5), q(rate, 0.9)], radius: [q(radius, 0.5), q(radius, 0.1)], straight: rate.filter((x) => x < 20).length / rate.length };
    }
    return res;
  }, F);
  await close();
  return out;
}

const got = [], todo = [...seeds];
await Promise.all(Array.from({ length: Math.max(1, +(args.lanes || 3)) }, async () => { while (todo.length) got.push(await fly(todo.shift())); }));
for (const [key, label] of [['quarter', 'over 0.25 s'], ['second', 'over 1 s']]) {
  const list = (f, d = 0) => { const a = got.map(f); return `${(a.reduce((x, y) => x + y, 0) / a.length).toFixed(d)} (${a.map((x) => x.toFixed(d)).join('/')})`; };
  console.log(`TURNS ${NAME} ${label}, ${got[0].n} birds: median ${list((g) => g[key].rate[0])} deg/s, radius ${list((g) => g[key].radius[0], 1)} m | sharpest tenth from ${list((g) => g[key].rate[1])} deg/s, radius ${list((g) => g[key].radius[1], 1)} m | straight ${list((g) => 100 * g[key].straight)}%`);
}
const flock = (k, d) => { const a = got.map((g) => g.flock[k]); return `${(a.reduce((x, y) => x + y, 0) / a.length).toFixed(d)} (${a.map((x) => x.toFixed(d)).join('/')})`; };
console.log(`FLOCK ${NAME}: nearest bird ${flock(0, 2)} m, 4th ${flock(6, 2)} m, 7th ${flock(1, 2)} m, loose birds (7th over 3 m away) ${flock(2, 0)}% | heading off its neighbors' by ${flock(3, 0)} deg, whole flock aligned ${flock(4, 2)} (1 is all one way) | half the birds within ${flock(5, 0)} m of the middle`);
const level = (k, d) => { const a = got.map((g) => g.level[k]); return `${(a.reduce((x, y) => x + y, 0) / a.length).toFixed(d)} (${a.map((x) => x.toFixed(d)).join('/')})`; };
console.log(`LEVEL ${NAME}: the seven nearest are ${level(0, 0)} deg above or below (30 is no preference), ${level(1, 0)}% of them steeper than 45 (29 is none) | flock ${level(2, 2)} times as tall as wide | another bird within a wingspan ${level(3, 0)}%`);
