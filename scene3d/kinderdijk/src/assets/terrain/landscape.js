// The far landscape: tree lines, hedgerows, single trees, farms and church spires, all solid geometry.
import { createBag } from './bag.js';
import { DITHER } from '../../core/shared.js';

// Measured in the photo: [column, pixels above the horizon]. Heights follow from the chosen distance.
// uneven: how much each stretch of a line swells and sinks, so no line has one even height.
// warm: see tone() below.
const LINES = [
  // The long wood on the right.
  { dist: 340, depth: 16, crown: 1.7, step: 0.8, rough: 0.07, warm: -0.9, p: [[2388, 0], [2391, 15], [2397, 20], [2447, 22], [2502, 21], [2543, 20], [2556, 21], [2576, 26], [2596, 29], [2608, 25], [2617, 21], [2624, 24], [2630, 28], [2640, 25], [2647, 16], [2658, 10], [2671, 10], [2679, 6], [2699, 5], [2706, 6], [2717, 9], [2724, 12], [2752, 13], [2800, 14], [2880, 12], [2960, 16], [3040, 10], [3130, 13], [3240, 6], [3300, 0]] },
  // Low trees behind the far mills, closing the canal.
  { dist: 640, depth: 30, crown: 2.4, rough: 0.2, uneven: 0.2, warm: 0.4, p: [[1690, 0], [1734, 3], [1800, 5], [1840, 7], [1880, 7], [1980, 6], [2060, 6], [2140, 8], [2200, 7], [2240, 6], [2290, 4], [2312, 3], [2360, 4], [2420, 3]] },
  // Behind the mill land, straight under the glow: a thin dark line that hardly clears the horizon.
  { dist: 600, depth: 24, crown: 2.2, rough: 0.25, uneven: 0.3, warm: 0.8, p: [[640, -1], [720, -1], [800, -2], [1080, -1], [1095, 3], [1110, 2], [1125, -1], [1200, -2], [1245, 2], [1265, 4], [1285, 2], [1325, 3], [1340, -2], [1398, 1], [1430, -1], [1440, -2], [1520, -2], [1545, 0], [1600, -1], [1700, 2], [1760, 0]] },
  // The strip on the left with its low clump of trees.
  { dist: 480, depth: 20, crown: 2.2, rough: 0.22, uneven: 0.2, warm: 0.5, p: [[-700, 4], [-520, 5], [-380, 3], [-260, 5], [-160, 3], [0, 1], [60, 2], [100, 1], [143, 3], [148, 8], [156, 10], [163, 7], [180, 10], [201, 11], [211, 8], [219, 4], [240, 4], [262, 6], [300, 7], [330, 5], [360, 1], [420, 3], [470, 3], [520, 0], [640, 1], [700, -1], [760, 0]] },
];

// farms: the bag that takes the buildings, shared with the props because both use the same material.
export function buildLandscape(ctx, photo, farms) {
  const { THREE, groundHeight, ground } = ctx;
  const rnd = ctx.rng('terrain-landscape');
  const trees = createBag(ctx);
  const wood = createBag(ctx); // the wood on the right, kept out of the water: it would fill the narrow ditch with its mirror image
  const M = new THREE.Matrix4();
  const LEAF = [0.056, 0.05, 0.03]; // spring twigs and first leaves: olive-brown
  // warm: 1 is the red-brown of dry growth, below zero the gray-green of a wood in the shade.
  const tone = (k, warm = 0) => [LEAF[0] * k * (1 + warm * 0.6), LEAF[1] * k * (1 + Math.max(-warm, 0) * 1.2), LEAF[2] * k * (1 - warm * (warm > 0 ? 0.6 : 1.4))];

  // --- Tree lines: a long solid mass whose top is the union of many rounded crowns.
  // pts: function s (meters along) -> { x, z, top }, out: unit vector away from the viewer.
  function ribbon(length, step, depth, crown, rough, at, seed, warm = 0, bag = trees) {
    const crowns = [];
    for (let s = -crown; s < length + crown; s += crown * rnd.range(0.35, 0.8)) crowns.push([s, crown * rnd.range(0.45, 0.95), rnd.range(1 - rough * 1.7, 1 + rough * 0.45)]);
    const dip = Math.min(0.5, rough * 1.5); // how far the outline sinks between crowns
    const N = Math.max(4, Math.ceil(length / step));
    const PROFILE = [[0, 0], [0.05, 0.32], [0.16, 0.62], [0.32, 0.86], [0.5, 1], [0.8, 0.8], [1, 0]]; // depth, height
    const rows = [];
    let first = 0;
    for (let i = 0; i <= N; i++) {
      const s = (i / N) * length;
      const a = at(s);
      while (first < crowns.length && crowns[first][0] < s - crown) first++;
      let k = 0.92 - dip * 1.1;
      for (let c = first; c < crowns.length && crowns[c][0] < s + crown; c++) {
        const q = (s - crowns[c][0]) / crowns[c][1];
        if (q * q < 1) k = Math.max(k, crowns[c][2] * (1 - dip + dip * Math.sqrt(1 - q * q)));
      }
      k *= 0.9 + 0.13 * ground.noise2(s * 0.9 + seed, 3.3) + 0.09 * ground.noise2(s * 0.31 + seed, 9.3);
      const h = Math.max(0, a.top * k);
      const wob = (ground.noise2(s * 0.13 + seed, 8.1) - 0.5) * depth * 0.5;
      const kc = 0.45 + 1.1 * ground.noise2((s * 1.3) / crown + seed, 1.7); // each crown a little lighter or darker than the next
      rows.push({
        c: tone(kc * (1 - 0.3 * Math.max(warm, 0)), warm + 0.35 * ground.noise2(s * 0.05 + seed, 5.5)),
        pts: PROFILE.map(([d, v], j) => {
          const bump = (ground.noise2(s * 0.4 + j * 7.3 + seed, j * 3.1) - 0.5) * depth * 0.16 * (v > 0 ? 1 : 0);
          const dd = d * depth + wob + bump;
          return [a.x + a.out[0] * dd, v === 0 ? -0.2 : 0.3 + h * v, a.z + a.out[1] * dd, v];
        }),
      });
    }
    const A = new THREE.Vector3();
    const B = new THREE.Vector3();
    const norm = (i, j) => {
      const p0 = rows[Math.max(0, i - 1)].pts[j];
      const p1 = rows[Math.min(N, i + 1)].pts[j];
      const q0 = rows[i].pts[Math.max(0, j - 1)];
      const q1 = rows[i].pts[Math.min(PROFILE.length - 1, j + 1)];
      A.set(p1[0] - p0[0], p1[1] - p0[1], p1[2] - p0[2]);
      B.set(q1[0] - q0[0], q1[1] - q0[1], q1[2] - q0[2]);
      A.cross(B).normalize();
      return A.toArray();
    };
    const put = (i, j) => bag.vertex(rows[i].pts[j], norm(i, j), rows[i].c, rows[i].pts[j][3]);
    for (let i = 0; i < N; i++) {
      for (let j = 0; j < PROFILE.length - 1; j++) {
        put(i, j); put(i + 1, j); put(i + 1, j + 1);
        put(i, j); put(i + 1, j + 1); put(i, j + 1);
      }
    }
  }

  LINES.forEach((L, li) => {
    const p = L.p;
    // Angle along the arc is close to linear in the column over these spans, so interpolate columns.
    const w = Math.hypot(...[0, 1].map((k) => photo.atDistance(p[p.length - 1][0], L.dist)[k] - photo.atDistance(p[0][0], L.dist)[k]));
    const x0 = p[0][0];
    const x1 = p[p.length - 1][0];
    const height = (px) => {
      let i = 1;
      while (i < p.length - 1 && p[i][0] < px) i++;
      const t = Math.min(1, Math.max(0, (px - p[i - 1][0]) / (p[i][0] - p[i - 1][0])));
      return p[i - 1][1] + (p[i][1] - p[i - 1][1]) * t;
    };
    ribbon(w, L.step || 1.3, L.depth, L.crown, L.rough, (s) => {
      const px = x0 + ((x1 - x0) * s) / w;
      const swell = 0.6 * ground.noise2(px * 0.021 + li * 9.1, 4.4) + 0.4 * ground.noise2(px * 0.06 + li * 5.3, 8.8);
      const base = height(px);
      const up = base + (L.uneven || 0) * (Math.max(base, 0) * 1.9 + 2) * (swell - 0.45);
      const dist = L.dist * (1 + 0.04 * Math.sin(px * 0.011 + li));
      const [x, z] = photo.atDistance(px, dist);
      const l = Math.hypot(x, z);
      return { x, z, top: base === 0 && up <= 0 ? 0 : Math.max(0, photo.heightAt(px, up, dist)), out: [x / l, z / l] };
    }, li * 31.7 + 5, L.warm, li === 0 ? wood : trees);
  });

  // The rest of the horizon, outside the photo: broken lines all the way around.
  let a = 62; // degrees right of -Z where the photo's wood ends
  while (a < 294) {
    const arc = Math.min(rnd.range(9, 26), 297 - a); // the photo's own lines begin at 298
    const dist = rnd.range(650, 1700);
    const top = rnd.range(6, 13);
    const len = (arc * Math.PI * dist) / 180;
    const a0 = a;
    const sd = rnd.range(0, 500);
    ribbon(len, dist * 0.008, 26, rnd.range(9, 18), 0.35, (s) => {
      const t = s / len;
      const g = ((a0 + arc * t) * Math.PI) / 180;
      const d = dist * (1 + 0.12 * (ground.noise2(t * 3 + sd, 2.2) - 0.5));
      const ends = Math.min(1, t * 9, (1 - t) * 9);
      return { x: Math.sin(g) * d, z: -Math.cos(g) * d, top: top * ends * (0.55 + 0.7 * ground.noise2(t * 9 + sd, 6.6)), out: [Math.sin(g), -Math.cos(g)] };
    }, sd);
    a += arc * rnd.range(0.7, 1.15);
  }

  // --- Bushes and one slim tree: a few lumpy crowns, broken up along the outline by the material.
  const balls = [0, 1, 2, 3].map((k) => {
    const g = new THREE.IcosahedronGeometry(1, 1);
    const p = g.attributes.position;
    const v = new THREE.Vector3();
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i);
      const m = 0.78 + 0.5 * ground.noise2(v.x * 2.1 + k * 9 + v.y * 1.3, v.z * 2.1 + v.y * 1.7 + 20);
      p.setXYZ(i, v.x * m, v.y * m, v.z * m);
      v.normalize();
      g.attributes.normal.setXYZ(i, v.x, v.y, v.z);
    }
    return g;
  });
  function crown(x, y, z, rx, ry, k, warm = 0) {
    M.makeRotationY(rnd.range(0, 6.28)).scale(new THREE.Vector3(rx, ry, rx * rnd.range(0.8, 1.2)));
    M.setPosition(x, y, z);
    trees.add(balls[rnd.int(0, 3)], M, tone(k * rnd.range(0.8, 1.25), warm + rnd.range(0, 0.4)));
  }
  // lumps: how many crowns; the more there are, the smaller and leafier each one.
  function bush(x, z, h, w, lumps) {
    const y = Math.max(0, groundHeight(x, z));
    const size = Math.sqrt(7 / lumps);
    for (let i = 0; i < lumps; i++) {
      const off = rnd.range(-0.45, 0.45);
      crown(x + off * w, y + h * rnd.range(0.12, 0.5 + 0.25 * (1 - size)) * (1.1 - Math.abs(off)), z + rnd.range(-0.35, 0.35) * w, w * rnd.range(0.12, 0.28) * size, h * rnd.range(0.26, 0.5) * size, 1.15, -0.5);
    }
  }
  // The slim tree by the far canal.
  {
    const [x, z] = photo.atDistance(2240, 640);
    const h = photo.heightAt(2240, 26, 640);
    crown(x, h * 0.45, z, 1.3, h * 0.5, 0.8);
    for (let i = 0; i < 13; i++) {
      const t = rnd.range(0.12, 0.95);
      const w = 1.7 * Math.sin(Math.PI * (0.12 + 0.8 * t)); // widest at mid height
      crown(x + rnd.range(-0.8, 0.8) * w, h * t, z, w * rnd.range(0.35, 0.65), h * rnd.range(0.05, 0.1), 0.8);
    }
  }
  // Dark bushes on the shoulder of the dike, right of where the path runs out.
  for (const [px, up, dist, w] of [[2414, 2, 158, 2.2], [2432, 8, 148, 2.8], [2452, 5, 140, 2.2], [2466, 7, 136, 2.4]]) {
    const [x, z] = photo.atDistance(px, dist);
    bush(x, z, photo.heightAt(px, up, dist) - groundHeight(x, z), w, 26);
  }
  // Round tree groups measured in the photo, one tree per entry: [column, top above the horizon, half
  // width], all in photo pixels.
  function treeGroup(dist, k, crowns, warm = 0) {
    const pxSize = dist / 1965; // meters per photo pixel; 1965 px is the focal length
    for (const [px, up, half] of crowns) {
      const [x, z] = photo.atDistance(px, dist * rnd.range(0.98, 1.02));
      const top = photo.heightAt(px, up, dist);
      const r = half * pxSize;
      crown(x, top * 0.42, z, r * 0.85, top * 0.46, k, warm);
      // Smaller crowns around the top give each tree a ragged, leafy head.
      for (let i = 0; i < 9; i++) {
        const g = rnd.range(-1, 1);
        crown(x + g * r * 0.8, top * (0.84 - 0.42 * g * g - rnd.range(0, 0.12)), z, r * rnd.range(0.2, 0.36), top * rnd.range(0.12, 0.17), k, warm);
      }
    }
  }
  // Left of the path's end.
  treeGroup(620, 1, [[2322, 16, 9], [2332, 19, 10], [2343, 19, 10], [2353, 15, 8], [2368, 7, 5], [2276, 8, 9], [2262, 8, 6]], -0.4);
  // Single crowns that stand out before the wood on the right, so it is not one mass.
  treeGroup(322, 1.2, [[2596, 28, 9], [2630, 28, 6], [2641, 23, 5], [2664, 10, 5], [2672, 16, 5]], -0.6);
  // Behind the mill land, right in the glow: bare trees that light up orange from behind, each a fan of thin
  // sprays of twigs that spread from its foot: column, top above the horizon, half width.
  // By default they stand behind the thin dark tree line, which hides their feet.
  const BARE = 1.9; // paler than any leafy tree: the tree material lets the sky through such crowns
  const UP = new THREE.Vector3(0, 1, 0);
  const across = new THREE.Vector3();
  const at = new THREE.Vector3();
  const size = new THREE.Vector3();
  const turn = new THREE.Quaternion();
  function bareTree(px, up, half, dist = 640) {
    const m = dist / 1965;
    const [x, z] = photo.atDistance(px, dist);
    const top = photo.heightAt(px, up, dist);
    const r = half * m;
    const right = [-z / dist, x / dist]; // across the line of sight
    const n = Math.round(8 + half * 1.8);
    for (let i = 0; i < n; i++) {
      const lean = rnd.range(-1, 1);
      const out = lean * r * 0.9;
      const up = (top - 0.4) * Math.sqrt(1 - 0.75 * lean * lean) * rnd.range(0.8, 1);
      const l = Math.hypot(out, up);
      const from = rnd.range(0.3, 0.72); // where along its branch the spray sits
      across.set(right[0] * out, up, right[1] * out).normalize();
      M.compose(at.set(x + right[0] * out * from, 0.3 + up * from, z + right[1] * out * from), turn.setFromUnitVectors(UP, across), size.set(0.3 + 0.045 * l, l * 0.28, 0.3 + 0.045 * l));
      trees.add(balls[rnd.int(0, 3)], M, tone(BARE * rnd.range(0.85, 1.2), 1));
    }
  }
  bareTree(1288, 23, 21);
  bareTree(1183, 6, 11);
  bareTree(1425, 7, 9);
  bareTree(1887, 23, 8);
  // Rows of bare poplars right of the wood, thin enough to take the color of the sky.
  for (const px of [2715, 2719, 2723, 2734, 2738, 2741, 2745, 2749, 2753, 2758, 2763, 2769]) {
    const [x, z] = photo.atDistance(px, 420);
    const top = photo.heightAt(px, rnd.range(19, 25), 420);
    for (let i = 0; i < 4; i++) crown(x + rnd.range(-0.12, 0.12), top * (0.45 + 0.15 * i), z, 0.38 - 0.05 * i, top * 0.12, BARE, 1);
  }
  treeGroup(540, 1, [[1246, 6, 5], [1318, 10, 7], [1330, 5, 5], [1407, 9, 6], [1147, 3, 2], [1100, 5, 7]], 0.6);
  // Low scrub in the meadow in front of them, uneven in height and spacing, breaks the straight far edge of the land.
  treeGroup(400, 0.8, [[108, 1, 5], [374, 0, 6], [1086, -1, 6], [1212, -2, 5], [1352, 0, 5], [1442, -1, 6], [1548, 1, 6]], 0.3);
  // Scattered low bushes along the mill row and in the fields, kept clear of the mills and the water.
  const MILLS = ctx.CONFIG.MILLS;
  let placed = 0;
  for (let tries = 0; tries < 900 && placed < 30; tries++) {
    const east = rnd() < 0.3;
    const z = -rnd.range(east ? 190 : 420, 1100);
    const x = east ? rnd.range(30, 420) : -rnd.range(36, 140);
    if (groundHeight(x, z) < 0.3) continue;
    if (MILLS.some((m) => Math.hypot(x - m.x, z - m.z) < 24)) continue;
    const h = rnd.range(1.4, 3);
    bush(x, z, h, h * rnd.range(1.2, 2.4), 7);
    placed++;
  }

  // --- Farms, a shed by the canal, glasshouses, and two church towers.
  const box = new THREE.BoxGeometry(1, 1, 1);
  const prism = (() => {
    // Pitched roof: unit footprint, ridge along X at height 1.
    const s = new THREE.Shape([new THREE.Vector2(-0.5, 0), new THREE.Vector2(0.5, 0), new THREE.Vector2(0, 1)]);
    const g = new THREE.ExtrudeGeometry(s, { depth: 1, bevelEnabled: false });
    g.translate(0, 0, -0.5);
    g.rotateY(Math.PI / 2);
    return g;
  })();
  const cone = new THREE.ConeGeometry(0.7071, 1, 4);
  cone.rotateY(Math.PI / 4);
  cone.translate(0, 0.5, 0);
  const T = (x, y, z, yaw, sx, sy, sz) => M.makeRotationY(yaw).scale(new THREE.Vector3(sx, sy, sz)).setPosition(x, y, z);
  const BRICK = [0.1, 0.066, 0.052];
  const ROOF = [0.055, 0.062, 0.066];
  function house(px, dist, len, wid, wall, roof, turn = rnd.range(-0.5, 0.5)) {
    const [x, z] = photo.atDistance(px, dist);
    const y = Math.max(0.3, groundHeight(x, z)) - 0.1;
    const yaw = Math.atan2(-x, -z) + turn;
    farms.add(box, T(x, y + wall / 2, z, yaw, len, wall, wid), BRICK, y);
    farms.add(prism, T(x, y + wall, z, yaw, len + 0.8, roof, wid + 1), ROOF, y);
    farms.add(box, T(x + Math.cos(yaw) * len * 0.3, y + wall + roof, z - Math.sin(yaw) * len * 0.3, yaw, 0.9, 1.6, 0.9), BRICK, y);
  }
  house(2768, 330, 11, 5, 1.5, 1.3, 0.12);
  house(2840, 330, 8.4, 5.6, 1.6, 1.6, 0.2);
  house(262, 690, 11, 7, 2.1, 2.4, 0.5);
  house(352, 660, 8, 6, 2, 1.9, -0.2);
  house(60, 640, 12, 7, 2, 2.2, -0.3);
  house(-180, 700, 14, 9, 2.4, 3.2, 0.3);
  house(3180, 600, 13, 8, 2.3, 3, -0.3);
  // The low dark shed on the canal bank between the first two mills. Its ridge sags with age.
  {
    const profile = new THREE.Shape([new THREE.Vector2(-0.5, 0), new THREE.Vector2(0.5, 0), new THREE.Vector2(0.03, 1)]);
    const roof = new THREE.ExtrudeGeometry(profile, { depth: 1, steps: 5, bevelEnabled: false });
    roof.translate(0, 0, -0.5);
    const q = roof.attributes.position;
    for (let i = 0; i < q.count; i++) q.setY(i, q.getY(i) * (1 - 0.16 * (1 - 4 * (q.getZ(i) + 0.1) ** 2)));
    roof.rotateY(Math.PI / 2);
    roof.computeVertexNormals();
    const [x, z] = photo.atDistance(1834, 166);
    const y = groundHeight(x, z) - 0.1;
    const yaw = Math.atan2(-x, -z) + 1.1; // gable end toward the viewer
    farms.add(box, T(x, y + 0.55, z, yaw, 2.7, 1.1, 2.3), [0.05, 0.036, 0.03], y);
    farms.add(roof, T(x, y + 1.0, z, yaw, 3.1, 1.45, 3.1), [0.04, 0.03, 0.026], y);
  }
  // Low glasshouses in the right-hand field: from here only a faint line of roof.
  for (const [px, dist, len] of [[2515, 318, 8], [2701, 300, 4.2]]) {
    const [x, z] = photo.atDistance(px, dist);
    const y = Math.max(0.3, groundHeight(x, z));
    const yaw = Math.atan2(-x, -z);
    farms.add(box, T(x, y + 0.45, z, yaw, len, 0.9, 3.2), [0.03, 0.04, 0.018], y);
    farms.add(prism, T(x, y + 0.9, z, yaw, len, 0.4, 3.4), [0.3, 0.29, 0.3], y);
  }
  function church(px, dist, up, w, nave) {
    const [x, z] = photo.atDistance(px, dist);
    const top = photo.heightAt(px, up, dist);
    const yaw = Math.atan2(-x, -z) + 0.35;
    farms.add(box, T(x, top * 0.4, z, yaw, w, top * 0.8, w), nave ? BRICK : [0.05, 0.03, 0.03], 0.4);
    farms.add(cone, T(x, top * 0.8, z, yaw, w * 1.04, top * 0.2, w * 1.04), ROOF, 0.4);
    if (!nave) return;
    const o = w * 2.6;
    farms.add(box, T(x + Math.cos(yaw) * o, top * 0.1, z - Math.sin(yaw) * o, yaw, w * 4.2, top * 0.2, w * 2), BRICK, 0.4);
    farms.add(prism, T(x + Math.cos(yaw) * o, top * 0.2, z - Math.sin(yaw) * o, yaw, w * 4.2, top * 0.15, w * 2.2), ROOF, 0.4);
  }
  church(1487, 700, 27, 1.3, false);
  church(3420, 1900, 30, 4, true);

  // --- Materials.
  const treeMaterial = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, side: THREE.DoubleSide, alphaToCoverage: true });
  treeMaterial.name = 'far trees';
  treeMaterial.onBeforeCompile = (shader) => {
    ctx.addSharedUniforms(shader);
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nattribute float aRim;\nvarying float vRim;\nvarying vec3 vTree;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvRim = aRim;\nvTree = position;');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\n#include <kd_shared_pars>\n#include <kd_wind>\n#include <kd_atmosphere>\nvarying float vRim;\nvarying vec3 vTree;\n' + DITHER)
      .replace('#include <color_fragment>', `#include <color_fragment>
        vec3 kdThrough;
        float kdFar; // how much of a far tree is lost in the haze above the wet meadows
        {
          // Leaf clumps: holes and tufts toward the outline, sized to stay two or three pixels wide.
          // The edge goes to multisample coverage, so far crowns end softly instead of in square steps.
          // Laid out by direction and height as seen from the dike, so the clumps are never drawn out.
          vec2 q = vec2(atan(vTree.x, -vTree.z), vTree.y / length(vTree.xz)) * 1300.0;
          q = mat2(0.86, 0.5, -0.5, 0.86) * q; // turn the noise grid so it never lines up with the pixels
          float n = kdNoise2(q * 0.13 + 3.0) * 0.25 + kdNoise2(q * 0.4) * 0.35 + kdNoise2(mat2(0.6, 0.8, -0.8, 0.6) * q * 0.9 + 7.0) * 0.4;
          float facing = dot(normalize(vNormal), normalize(vViewPosition));
          float solid = vRim < -0.5 ? 1.3 * facing * facing - 0.22 : (1.0 - vRim) * 3.0 + 0.12;
          diffuseColor.a = clamp((0.42 + solid - n) / 0.45, 0.0, 1.0);
          if (diffuseColor.a < (uGather > 0.5 ? kdDither() : 0.1)) discard;
          if (uGather > 0.5) diffuseColor.a = 1.0; // frames are gathered (core/temporal.js): alpha holds motion there, and the dither softens the edge
          diffuseColor.rgb *= 0.65 + 0.7 * n;
          // Thin spring crowns let the sky behind them through, most of all toward the glow and near their
          // tops, so far trees sink into the light instead of standing in front of it as gray cutouts.
          vec3 view = normalize(vTree - cameraPosition);
          float toSun = max(dot(normalize(view.xz), normalize(uSunDir.xz)), 0.0);
          float thin = smoothstep(120.0, 900.0, length(vViewPosition)) * (0.35 + 0.65 * smoothstep(1.0, 9.0, vTree.y));
          float bare = smoothstep(0.11, 0.14, vColor.r); // 1 on leafless crowns, the palest here
          kdThrough = (1.0 - 0.7 * bare) * kdAtmosphere(normalize(vec3(view.x, 0.05, view.z))) * mix(vec3(0.7, 0.42, 0.36), vec3(1.0, 0.36, 0.3), smoothstep(0.75, 1.0, toSun)) * thin
            * (0.02 + 0.1 * pow(toSun, 10.0)) * (0.6 + 0.8 * n) * min(vColor.g / 0.05, 1.2); // pale, bare crowns let more through
          // The leafy rim of a nearer wood lets some of the sky through as well.
          vec3 sky = kdAtmosphere(normalize(vec3(view.x, 0.04, view.z)));
          kdThrough += sky * vec3(0.13, 0.055, 0.04) * smoothstep(0.7, 1.0, vRim) * n;
          // Bare crowns are mostly gaps: the sky shows through them, reddened.
          kdThrough += sky * vec3(0.13, 0.05, 0.035) * bare * (0.5 + n);
          // Haze: a thin veil of the sky's own warm color, always darker than the open sky.
          kdFar = 0.25 * (1.0 - exp(-max(length(vViewPosition) - 310.0, 0.0) / 1100.0));
          kdThrough = mix(kdThrough, sky * mix(vec3(0.36, 0.34, 0.36), vec3(0.6, 0.34, 0.3), smoothstep(0.75, 1.0, toSun)), kdFar);
          diffuseColor.rgb *= 1.0 - kdFar;
        }`)
      .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance += kdThrough;')
      .replace('#include <aomap_fragment>', '#include <aomap_fragment>\nreflectedLight.indirectSpecular *= 0.05;');
  };
  treeMaterial.customProgramCacheKey = () => 'kd-far-trees-7';
  return { trees, wood, treeMaterial };
}
