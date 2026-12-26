// The ground mesh: an adaptive quadtree over the shared height function, fine near the camera and
// along shorelines, coarse far away, out to the far plane. Neighboring cells differ by at most one
// level and every cell is a fan around its center, so there are no cracks.

import { createNumberMap } from '../../core/numberMap.js';

const HALF = 16384; // half size of the root square, meters
const MAX_LEVEL = 17; // 0.25 m cells
const END_START = 2200; // beyond this the canal, ditch and basin close into a flat apron
const END_FULL = 2700;
const APRON = 0.4;

export function buildGroundMesh(ctx) {
  const { THREE, CONFIG, groundHeight } = ctx;
  const { LAYOUT } = CONFIG;
  const D = LAYOUT.dike;

  function landHeight(x, z) {
    const r = Math.hypot(x, z);
    if (r >= END_FULL) return APRON;
    const h = groundHeight(x, z);
    if (r <= END_START) return h;
    const t = (r - END_START) / (END_FULL - END_START);
    return h + (APRON - h) * t * t * (3 - 2 * t);
  }

  // Heights on the 0.125 m lattice, cached: cells share most of their sample points.
  const UNIT = 0.125;
  const N = (2 * HALF) / UNIT + 1;
  const cache = createNumberMap(1 << 17);
  const H = (i, j) => {
    const k = j * N + i;
    let v = cache.get(k);
    if (v === undefined) cache.set(k, (v = landHeight(i * UNIT - HALF, j * UNIT - HALF)));
    return v;
  };
  const span = (level) => (2 * HALF) / UNIT / 2 ** level; // cell size in lattice units

  function wantsSplit(level, ix, iz) {
    if (level < 3) return true;
    const n = span(level);
    const s = n * UNIT;
    const x0 = ix * s - HALF;
    const z0 = iz * s - HALF;
    const dx = Math.max(x0, 0, -(x0 + s));
    const dz = Math.max(z0, 0, -(z0 + s));
    const d = Math.hypot(dx, dz);
    if (d >= END_FULL) return s > Math.max(512, d * 0.5);
    if (s > Math.max(1, d * 0.2)) return true;
    const behind = z0 > 12;
    if (s <= Math.max(0.25, d * (behind ? 0.02 : 0.006))) return false;
    // The worn-in track is narrow, so do not trust sampling to find it.
    if (d < 130 && x0 < 3.3 && x0 + s > -0.4 && s > Math.max(0.25, d * 0.03)) return true;
    if (x0 < D.xDitch + 1 && x0 + s > D.xWater - 1 && s > Math.max(0.5, d * 0.05)) return true;
    // Compare the true height with what this cell's triangle fan would give.
    const i = ix * n;
    const j = iz * n;
    const q = n / 4;
    const a = H(i, j);
    const b = H(i + n, j);
    const c = H(i, j + n);
    const e = H(i + n, j + n);
    const m = H(i + n / 2, j + n / 2);
    let err = 0;
    const test = (v, w) => (err = Math.max(err, Math.abs(v - w)));
    const eN = H(i + n / 2, j);
    const eS = H(i + n / 2, j + n);
    const eW = H(i, j + n / 2);
    const eE = H(i + n, j + n / 2);
    test(eN, (a + b) / 2);
    test(eS, (c + e) / 2);
    test(eW, (a + c) / 2);
    test(eE, (b + e) / 2);
    test(H(i + q, j + q), (a + m) / 2);
    test(H(i + 3 * q, j + q), (b + m) / 2);
    test(H(i + q, j + 3 * q), (c + m) / 2);
    test(H(i + 3 * q, j + 3 * q), (e + m) / 2);
    let tol = Math.max(0.012, d * 0.001);
    const top = Math.max(a, b, c, e, m, eN, eS, eW, eE);
    const low = Math.min(a, b, c, e, m, eN, eS, eW, eE);
    // The banks meet the water at a shallow angle, so a small height error moves the waterline a lot.
    if (low < 0.03 && top > -0.03) tol = Math.max(0.0015, d * 0.0008);
    if (top < -0.12) tol = Math.max(0.12, tol * 10);
    if (behind) tol *= 4;
    return err > tol;
  }

  // --- Build the tree, then balance it so neighbors differ by one level at most.
  const key = (l, x, z) => (l * 262144 + x) * 262144 + z;
  const LEAF = 1, SPLIT = 0;
  const nodes = createNumberMap(1 << 17); // key -> LEAF or SPLIT
  const leaves = [];
  (function grow(l, x, z) {
    if (l < MAX_LEVEL && wantsSplit(l, x, z)) {
      nodes.set(key(l, x, z), SPLIT);
      for (let k = 0; k < 4; k++) grow(l + 1, x * 2 + (k & 1), z * 2 + (k >> 1));
    } else {
      nodes.set(key(l, x, z), LEAF);
      leaves.push([l, x, z]);
    }
  })(0, 0, 0);
  const DIRS = [[-1, 0], [1, 0], [0, -1], [0, 1]];
  const queue = leaves.slice();
  while (queue.length) {
    const [l, x, z] = queue.pop();
    if (nodes.get(key(l, x, z)) !== LEAF) continue;
    const size = 2 ** l;
    for (const [dx, dz] of DIRS) {
      const nx = x + dx;
      const nz = z + dz;
      if (nx < 0 || nz < 0 || nx >= size || nz >= size) continue;
      // Find the leaf that covers the neighbor position.
      let k = 0;
      while (l - k >= 0 && nodes.get(key(l - k, nx >> k, nz >> k)) === undefined) k++;
      if (k < 2) continue;
      const pl = l - k;
      const px = nx >> k;
      const pz = nz >> k;
      nodes.set(key(pl, px, pz), SPLIT);
      for (let c = 0; c < 4; c++) {
        const child = [pl + 1, px * 2 + (c & 1), pz * 2 + (c >> 1)];
        nodes.set(key(...child), LEAF);
        leaves.push(child);
        queue.push(child);
      }
      queue.push([l, x, z]);
    }
  }

  // --- Vertices and triangles.
  const pos = [];
  const nor = [];
  const ids = createNumberMap(1 << 17);
  const vertex = (i, j, s) => {
    const k = j * N + i;
    let id = ids.get(k);
    if (id !== undefined) return id;
    id = pos.length / 3;
    ids.set(k, id);
    const x = i * UNIT - HALF;
    const z = j * UNIT - HALF;
    pos.push(x, H(i, j), z);
    const e = Math.max(0.1, s * 0.35);
    const gx = (landHeight(x + e, z) - landHeight(x - e, z)) / (2 * e);
    const gz = (landHeight(x, z + e) - landHeight(x, z - e)) / (2 * e);
    const len = Math.hypot(gx, 1, gz);
    nor.push(-gx / len, 1 / len, -gz / len);
    return id;
  };
  // Two parts: what the water could mirror, and the rest, which is drawn in the main view only.
  // The bed of the canal, ditch and basin is in neither: from 5 cm down the water covers the ground
  // completely, so cells that lie more than 30 cm under it all over are never seen (the water's own
  // flat bed sheet lies behind the surface in any case).
  // A third part is land that lies where the water cannot mirror it from the photo's camera
  // position (core/mirrorNeed.js): drawn in the main view only for as long as that holds.
  const need = ctx.mirrorNeed;
  const parts = { mirrored: [], main: [], unmirrored: [] };
  leaves.sort((p, q) => q[0] - p[0]); // fine cells first, so shared vertices take the finer normal
  for (const [l, x, z] of leaves) {
    if (nodes.get(key(l, x, z)) !== LEAF) continue;
    const n = span(l);
    const s = n * UNIT;
    const i = x * n;
    const j = z * n;
    const size = 2 ** l;
    const finer = (dx, dz) => {
      const nx = x + dx;
      const nz = z + dz;
      return nx >= 0 && nz >= 0 && nx < size && nz < size && nodes.get(key(l, nx, nz)) === SPLIT;
    };
    // Rim, counterclockwise seen from above (+Y toward the viewer, +X right, +Z down).
    const rim = [vertex(i, j, s)];
    if (finer(-1, 0)) rim.push(vertex(i, j + n / 2, s));
    rim.push(vertex(i, j + n, s));
    if (finer(0, 1)) rim.push(vertex(i + n / 2, j + n, s));
    rim.push(vertex(i + n, j + n, s));
    if (finer(1, 0)) rim.push(vertex(i + n, j + n / 2, s));
    rim.push(vertex(i + n, j, s));
    if (finer(0, -1)) rim.push(vertex(i + n / 2, j, s));
    const c = vertex(i + n / 2, j + n / 2, s);
    let top = -Infinity;
    for (const r of rim) top = Math.max(top, pos[r * 3 + 1]);
    const x0 = i * UNIT - HALF;
    if (top < -0.3) continue;
    const hidden = top < -0.05 || (x0 >= D.xCrestL && x0 + s <= D.xCrestR);
    // Small cells only: a large one is judged too coarsely by its corners.
    let seen = hidden || s > 6 || need.point(pos[c * 3], pos[c * 3 + 1] * 1 + 0.5, pos[c * 3 + 2]);
    for (let r = 0; r < rim.length && !seen; r++) seen = need.point(pos[rim[r] * 3], pos[rim[r] * 3 + 1] + 0.5, pos[rim[r] * 3 + 2]);
    const list = parts[hidden ? 'main' : seen ? 'mirrored' : 'unmirrored'];
    for (let r = 0; r < rim.length; r++) list.push(c, rim[r], rim[(r + 1) % rim.length]);
  }
  const position = new THREE.Float32BufferAttribute(pos, 3);
  const normal = new THREE.Float32BufferAttribute(nor, 3);
  const out = [];
  for (const name in parts) {
    if (!parts[name].length) continue;
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', position);
    g.setAttribute('normal', normal);
    g.setIndex(new THREE.Uint32BufferAttribute(parts[name], 1));
    out.push({ name, geometry: g, mainOnly: name !== 'mirrored', triangles: parts[name].length / 3 });
  }
  return out;
}
