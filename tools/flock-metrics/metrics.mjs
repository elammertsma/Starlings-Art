// Flock shape metrics for one readback sample.
// sample.data is a flat array: [id, x, y, z, vx, vy, vz, sx, sy, sz] per bird (s = NDC).

function quantile(sorted, q) {
  if (!sorted.length) return NaN;
  const pos = (sorted.length - 1) * q;
  const lo = Math.floor(pos), hi = Math.ceil(pos);
  return sorted[lo] + (sorted[hi] - sorted[lo]) * (pos - lo);
}

function knn(points, dim, k) {
  // brute force k nearest (excluding self). points: array of arrays. returns {idx:[[...]], d:[[...]]}
  const n = points.length;
  const idx = new Array(n), dist = new Array(n);
  for (let i = 0; i < n; i++) {
    const bi = new Array(k).fill(-1), bd = new Array(k).fill(Infinity);
    const pi = points[i];
    for (let j = 0; j < n; j++) {
      if (j === i) continue;
      const pj = points[j];
      let d2 = 0;
      for (let a = 0; a < dim; a++) { const t = pi[a] - pj[a]; d2 += t * t; }
      if (d2 >= bd[k - 1]) continue;
      // insertion
      let m = k - 1;
      while (m > 0 && bd[m - 1] > d2) { bd[m] = bd[m - 1]; bi[m] = bi[m - 1]; m--; }
      bd[m] = d2; bi[m] = j;
    }
    idx[i] = bi; dist[i] = bd.map(Math.sqrt);
  }
  return { idx, dist };
}

function unionFind(n) {
  const p = new Int32Array(n); for (let i = 0; i < n; i++) p[i] = i;
  const find = (x) => { while (p[x] !== x) { p[x] = p[p[x]]; x = p[x]; } return x; };
  const union = (a, b) => { a = find(a); b = find(b); if (a !== b) p[a] = b; };
  return { find, union };
}

export function computeMetrics(sample, opts = {}) {
  const W = opts.width || 640, H = opts.height || 400;
  const sigma = opts.sigmaPx || Math.round(W * 0.015);   // KDE blur, fixed in screen px
  const K = 7;
  const d = sample.data;
  const n = d.length / 10;
  const P = [], V = [], S = [], ids = [];
  for (let i = 0; i < n; i++) {
    const o = i * 10;
    ids.push(d[o]);
    P.push([d[o + 1], d[o + 2], d[o + 3]]);
    V.push([d[o + 4], d[o + 5], d[o + 6]]);
    S.push([(d[o + 7] + 1) * 0.5 * W, (1 - d[o + 8]) * 0.5 * H, d[o + 9]]);
  }
  if (n < 20) return { n, error: 'too few birds' };

  // ---- 3D structure ----
  const nn3 = knn(P, 3, K);
  const nn1 = nn3.dist.map(r => r[0]);
  const nn1s = [...nn1].sort((a, b) => a - b);
  const nnMed = quantile(nn1s, 0.5), nnP10 = quantile(nn1s, 0.1), nnP90 = quantile(nn1s, 0.9);
  const nn7 = nn3.dist.map(r => r[K - 1]);
  const nn7Med = quantile([...nn7].sort((a, b) => a - b), 0.5);
  // centroid / radius
  const c = [0, 0, 0];
  for (const p of P) { c[0] += p[0]; c[1] += p[1]; c[2] += p[2]; }
  c[0] /= n; c[1] /= n; c[2] /= n;
  const rc = P.map(p => Math.hypot(p[0] - c[0], p[1] - c[1], p[2] - c[2])).sort((a, b) => a - b);
  const r50 = quantile(rc, 0.5), r90 = quantile(rc, 0.9);
  // polarization + speed
  let mv = [0, 0, 0]; const speeds = [];
  for (const v of V) { const s = Math.hypot(v[0], v[1], v[2]); speeds.push(s); if (s > 1e-6) { mv[0] += v[0] / s; mv[1] += v[1] / s; mv[2] += v[2] / s; } }
  const polarization = Math.hypot(mv[0], mv[1], mv[2]) / n;
  const speedsS = [...speeds].sort((a, b) => a - b);
  // local alignment: mean cos between bird and its 7 nearest
  let locAli = 0;
  for (let i = 0; i < n; i++) {
    const vi = V[i], si = speeds[i] || 1e-6; let acc = 0, cnt = 0;
    for (const j of nn3.idx[i]) { if (j < 0) continue; const vj = V[j], sj = speeds[j] || 1e-6; acc += (vi[0] * vj[0] + vi[1] * vj[1] + vi[2] * vj[2]) / (si * sj); cnt++; }
    locAli += cnt ? acc / cnt : 0;
  }
  locAli /= n;
  // strays and components
  const strayThresh = 3 * nnMed;
  const strays = nn1.filter(x => x > strayThresh).length / n;
  const link = 2.5 * nnMed;
  const uf = unionFind(n);
  for (let i = 0; i < n; i++) for (let m = 0; m < K; m++) { const j = nn3.idx[i][m]; if (j >= 0 && nn3.dist[i][m] <= link) uf.union(i, j); }
  const compSize = new Map();
  for (let i = 0; i < n; i++) { const r = uf.find(i); compSize.set(r, (compSize.get(r) || 0) + 1); }
  const sizes = [...compSize.values()].sort((a, b) => b - a);
  const bigComps = sizes.filter(s => s >= 0.02 * n).length; // sub-flocks with >= 2% of the birds
  const largestFrac = sizes[0] / n;
  // 3D shape: covariance eigen-ish via principal extents (use sorted std along PCA-less axes as rough)
  // simple power-iteration PCA
  const cov = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];
  for (const p of P) { const q = [p[0] - c[0], p[1] - c[1], p[2] - c[2]]; for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) cov[a][b] += q[a] * q[b] / n; }
  const eig = eigen3(cov);

  // ---- 2D screen-space (what the eye sees) ----
  const S2 = S.map(s => [s[0], s[1]]);
  const nn2 = knn(S2, 2, K);
  // kNN density per bird (birds per px^2)
  const dens = nn2.dist.map(r => K / (Math.PI * r[K - 1] * r[K - 1] + 1e-9));
  // neighbourhood anisotropy (border detector): |mean unit vector to 7 nearest|
  const aniso = new Float64Array(n);
  for (let i = 0; i < n; i++) {
    let ax = 0, ay = 0;
    for (const j of nn2.idx[i]) { if (j < 0) continue; const dx = S2[j][0] - S2[i][0], dy = S2[j][1] - S2[i][1]; const l = Math.hypot(dx, dy) || 1e-9; ax += dx / l; ay += dy / l; }
    aniso[i] = Math.hypot(ax, ay) / K;
  }
  const anisoSorted = [...aniso].sort((a, b) => a - b);
  const aHi = quantile(anisoSorted, 0.8), aLo = quantile(anisoSorted, 0.4);
  let bd = [], id2 = [];
  for (let i = 0; i < n; i++) { if (aniso[i] >= aHi) bd.push(dens[i]); else if (aniso[i] <= aLo) id2.push(dens[i]); }
  const borderDensityRatio = median(bd) / median(id2);

  // KDE on a grid
  const cell = 2;
  let minx = Infinity, maxx = -Infinity, miny = Infinity, maxy = -Infinity;
  for (const s of S2) { if (s[0] < minx) minx = s[0]; if (s[0] > maxx) maxx = s[0]; if (s[1] < miny) miny = s[1]; if (s[1] > maxy) maxy = s[1]; }
  const pad = 4 * sigma;
  minx -= pad; miny -= pad; maxx += pad; maxy += pad;
  const gw = Math.ceil((maxx - minx) / cell), gh = Math.ceil((maxy - miny) / cell);
  const f = new Float32Array(gw * gh);
  const rad = Math.ceil(3 * sigma / cell);
  const inv2s2 = 1 / (2 * sigma * sigma);
  for (const s of S2) {
    const cx = (s[0] - minx) / cell, cy = (s[1] - miny) / cell;
    const x0 = Math.max(0, Math.floor(cx - rad)), x1 = Math.min(gw - 1, Math.ceil(cx + rad));
    const y0 = Math.max(0, Math.floor(cy - rad)), y1 = Math.min(gh - 1, Math.ceil(cy + rad));
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
      const dx = (x + 0.5 - cx) * cell, dy = (y + 0.5 - cy) * cell;
      f[y * gw + x] += Math.exp(-(dx * dx + dy * dy) * inv2s2);
    }
  }
  // density at bird positions
  const fAt = S2.map(s => { const x = Math.min(gw - 1, Math.max(0, Math.floor((s[0] - minx) / cell))); const y = Math.min(gh - 1, Math.max(0, Math.floor((s[1] - miny) / cell))); return f[y * gw + x]; });
  const fAtS = [...fAt].sort((a, b) => a - b);
  const D0 = quantile(fAtS, 0.8);
  const areaAbove = (th) => { let a = 0; for (let i = 0; i < f.length; i++) if (f[i] >= th) a++; return a * cell * cell; };
  const R = (A) => Math.sqrt(A / Math.PI);
  const R20 = R(areaAbove(0.2 * D0)), R50 = R(areaAbove(0.5 * D0)), R80 = R(areaAbove(0.8 * D0));
  const edgeWidth = R20 - R80;
  const edgeSharpness = edgeWidth / R50;          // lower = sharper (floor ~1.68*sigma/R50 for a hard edge)
  const edgeFloor = 1.68 * sigma / R50;
  const haloFrac = fAt.filter(v => v < 0.2 * D0).length / n;       // birds in the wispy halo
  const looseFrac = fAt.filter(v => v < 0.5 * D0).length / n;      // birds outside the half-density body
  // perimeter roughness: ratio of boundary cell count at 50% to that of a disc of the same area
  let bcells = 0; const th50 = 0.5 * D0;
  for (let y = 1; y < gh - 1; y++) for (let x = 1; x < gw - 1; x++) {
    const i = y * gw + x; if (f[i] < th50) continue;
    if (f[i - 1] < th50 || f[i + 1] < th50 || f[i - gw] < th50 || f[i + gw] < th50) bcells++;
  }
  const perimeter = bcells * cell, discPerim = 2 * Math.PI * R50;
  const roughness = perimeter / (discPerim || 1);
  // 2D extents (aspect)
  const c2 = [0, 0]; for (const s of S2) { c2[0] += s[0] / n; c2[1] += s[1] / n; }
  let sxx = 0, syy = 0, sxy = 0; for (const s of S2) { const dx = s[0] - c2[0], dy = s[1] - c2[1]; sxx += dx * dx / n; syy += dy * dy / n; sxy += dx * dy / n; }
  const tr = sxx + syy, det = sxx * syy - sxy * sxy; const disc = Math.sqrt(Math.max(0, tr * tr / 4 - det));
  const l1 = tr / 2 + disc, l2 = tr / 2 - disc;
  const aspect2D = Math.sqrt(l1 / Math.max(l2, 1e-9));
  const onScreen = S.filter(s => s[0] >= 0 && s[0] <= W && s[1] >= 0 && s[1] <= H).length / n;
  const nn2Med = quantile(nn2.dist.map(r => r[0]).sort((a, b) => a - b), 0.5);

  return {
    n, t: sample.t,
    nnMed, nnP10, nnP90, nn7Med, r50, r90, nnOverR50: nnMed / r50,
    polarization, localAlignment: locAli,
    speedP10: quantile(speedsS, 0.1), speedP50: quantile(speedsS, 0.5), speedP90: quantile(speedsS, 0.9),
    strayFrac: strays, components: bigComps, nComponents: sizes.length, largestFrac,
    shape3D: eig, // sorted std devs along principal axes
    // screen-space
    R20, R50, R80, edgeWidth, edgeSharpness, edgeFloor, haloFrac, looseFrac, roughness, borderDensityRatio,
    aspect2D, onScreen, nn2Med, sigmaPx: sigma,
  };
}

function median(arr) { if (!arr.length) return NaN; const s = [...arr].sort((a, b) => a - b); return quantile(s, 0.5); }

function eigen3(m) {
  // Jacobi eigenvalue iteration for symmetric 3x3, returns sorted sqrt(eigenvalues) (std devs) descending
  const a = m.map(r => r.slice());
  for (let it = 0; it < 50; it++) {
    let p = 0, q = 1, mx = Math.abs(a[0][1]);
    if (Math.abs(a[0][2]) > mx) { p = 0; q = 2; mx = Math.abs(a[0][2]); }
    if (Math.abs(a[1][2]) > mx) { p = 1; q = 2; mx = Math.abs(a[1][2]); }
    if (mx < 1e-12) break;
    const theta = (a[q][q] - a[p][p]) / (2 * a[p][q]);
    const t = Math.sign(theta || 1) / (Math.abs(theta) + Math.sqrt(theta * theta + 1));
    const cs = 1 / Math.sqrt(t * t + 1), sn = t * cs;
    for (let k = 0; k < 3; k++) { const akp = a[k][p], akq = a[k][q]; a[k][p] = cs * akp - sn * akq; a[k][q] = sn * akp + cs * akq; }
    for (let k = 0; k < 3; k++) { const apk = a[p][k], aqk = a[q][k]; a[p][k] = cs * apk - sn * aqk; a[q][k] = sn * apk + cs * aqk; }
  }
  return [a[0][0], a[1][1], a[2][2]].map(v => Math.sqrt(Math.max(v, 0))).sort((x, y) => y - x);
}

export function aggregate(list) {
  // median and IQR per numeric key
  const out = {};
  const keys = Object.keys(list[0]).filter(k => typeof list[0][k] === 'number');
  for (const k of keys) {
    const vals = list.map(m => m[k]).filter(v => Number.isFinite(v)).sort((a, b) => a - b);
    if (!vals.length) continue;
    out[k] = { med: quantile(vals, 0.5), p25: quantile(vals, 0.25), p75: quantile(vals, 0.75), min: vals[0], max: vals[vals.length - 1] };
  }
  // temporal fluctuation of a few shape numbers
  const fl = (k) => { const v = list.map(m => m[k]).filter(Number.isFinite); const mu = v.reduce((a, b) => a + b, 0) / v.length; return Math.sqrt(v.reduce((a, b) => a + (b - mu) ** 2, 0) / v.length); };
  out.polarizationStd = fl('polarization');
  out.aspect2DStd = fl('aspect2D');
  out.r50Std = fl('r50');
  return out;
}
