// Plant models, built once from seeded randomness and then instanced.
// Every vertex carries, besides position, normal and color:
//   aSide (xyz)  offset from the middle line of its stem, blade or leaf, so the shader can keep far
//                parts at least about a pixel wide
//   aBend (xyzw) height along the plant 0..1, flutter 0..1, thinness 0..1, phase of this stem 0..1
//   aMisc (xyz)  wind travel of the tip in meters, half width of the part (negative: a round stem drawn
//                as one strip that turns to the viewer), openness to the sky 0..1 (negative: the same
//                from root to tip, for turf seen from above)
//   aSoft (xyz)  place across the part (-1 and 1 at its two edges), place along it (0..1, only where the
//                tip fades out), and how much of the half width fades to nothing (0: hard edge;
//                negative: the edge is also frayed into fine barbs, for plumes; above 1: the part stands
//                out of focus, close to the camera: most of its width is soft edge at any distance, and the
//                part is drawn wider by twice the amount above 1)
import * as THREE from 'three';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const UP = V(0, 1, 0);

export class PlantBuilder {
  constructor(flex, height) {
    this.flex = flex;
    this.height = height;
    this.pos = [];
    this.nor = [];
    this.col = [];
    this.side = [];
    this.bend = [];
    this.misc = [];
    this.soft = [];
    this.index = [];
  }
  // p: middle line point, s: offset from it, n: normal, o: { color, ref, flutter, thin, phase, open, soft, fray, blur }.
  // color, thin and open may be functions of p, for parts that change along their length.
  // across, along: where the vertex sits on a soft-edged part (see aSoft).
  vert(p, s, n, o, flutter = o.flutter || 0, across = 0, along = 0) {
    this.pos.push(p.x + s.x, p.y + s.y, p.z + s.z);
    this.side.push(s.x, s.y, s.z);
    this.nor.push(n.x, n.y, n.z);
    this.col.push(...(typeof o.color === 'function' ? o.color(p) : o.color));
    this.bend.push(Math.min(1.2, Math.max(0, p.y / this.height)), flutter, typeof o.thin === 'function' ? o.thin(p) : o.thin ?? 0, o.phase ?? 0);
    const open = typeof o.open === 'function' ? o.open(p) : o.open ?? 1;
    this.misc.push(this.flex, o.ref, open);
    const soft = o.blur ? 1 + o.blur : o.soft || 0;
    this.soft.push(across, along, o.fray ? -soft : soft);
    return this.pos.length / 3 - 1;
  }
  tri(a, b, c) {
    this.index.push(a, b, c);
  }
  // A round stem as a three-sided tube.
  tube(points, radii, o) {
    const rings = [];
    const t = V();
    for (let i = 0; i < points.length; i++) {
      t.copy(points[Math.min(i + 1, points.length - 1)]).sub(points[Math.max(i - 1, 0)]).normalize();
      const a = Math.abs(t.y) > 0.95 ? V(1, 0, 0) : V().crossVectors(t, UP).normalize();
      const b = V().crossVectors(t, a).normalize();
      a.crossVectors(b, t);
      const ring = [];
      for (let k = 0; k < 3; k++) {
        const an = (k / 3) * Math.PI * 2;
        const n = V().addScaledVector(a, Math.cos(an)).addScaledVector(b, Math.sin(an));
        ring.push(this.vert(points[i], n.clone().multiplyScalar(radii[i]), n, { ...o, ref: Math.max(radii[0], 1e-4) }));
      }
      rings.push(ring);
    }
    for (let i = 0; i + 1 < rings.length; i++) {
      for (let k = 0; k < 3; k++) {
        const j = (k + 1) % 3;
        this.tri(rings[i][k], rings[i + 1][k], rings[i][j]);
        this.tri(rings[i][j], rings[i + 1][k], rings[i + 1][j]);
      }
    }
  }
  // A round stem as one strip; the shader turns it to the viewer. Only the sign and size of side.x count.
  // o.refWidth: the half width that counts as the part's own, when the strip does not start at its widest.
  strip(points, radii, o) {
    let prev = null;
    for (let i = 0; i < points.length; i++) {
      const oo = { ...o, ref: -(o.refWidth ?? Math.max(radii[0], 1e-4)) };
      const along = o.fray ? i / (points.length - 1) : 0;
      const row = [this.vert(points[i], V(-radii[i], 0, 0), V(0, 0, 1), oo, undefined, -1, along), this.vert(points[i], V(radii[i], 0, 0), V(0, 0, 1), oo, undefined, 1, along)];
      if (prev) {
        this.tri(prev[0], prev[1], row[0]);
        this.tri(row[0], prev[1], row[1]);
      }
      prev = row;
    }
  }
  // A closed, lumpy dome: the solid inside of a bush, or a small hummock in the grass.
  // shape(az, el) returns the distance from the center; el runs from 0 at the rim to PI / 2 at the top.
  // o.soft: the dome fades out toward its rim (see aSoft), so a small one shows as a soft lump, not as a polygon.
  dome(center, sides, rings, shape, colorAt, o) {
    const rows = [];
    for (let j = 0; j <= rings; j++) {
      const el = o.low + ((Math.PI / 2 - o.low) * j) / rings;
      const row = [];
      const count = j === rings ? 1 : sides;
      for (let i = 0; i < count; i++) {
        const az = ((i + j * 0.5) / sides) * Math.PI * 2;
        const [r, h] = shape(az, el);
        const p = V(center.x + Math.cos(az) * Math.cos(el) * r, center.y + Math.sin(el) * h, center.z + Math.sin(az) * Math.cos(el) * r);
        const n = V((Math.cos(az) * Math.cos(el)) / r, Math.max(0, Math.sin(el)) / h, (Math.sin(az) * Math.cos(el)) / r).normalize();
        row.push(this.vert(p, V(), n, { ...o, ref: 1, color: colorAt(p) }, undefined, o.soft ? 1 - j / rings : 0));
      }
      rows.push(row);
    }
    for (let j = 0; j < rings; j++) {
      for (let i = 0; i < sides; i++) {
        const k = (i + 1) % sides;
        const up = rows[j + 1];
        this.tri(rows[j][i], up[i % up.length], rows[j][k]);
        if (up.length > 1) this.tri(rows[j][k], up[i], up[k]);
      }
    }
  }
  // A flat blade that ends in a point. sideDir: direction across the blade.
  // o.fade: the share of the blade's length, at its tip end, over which it fades to nothing (only with o.blur,
  // which keeps the soft edge at any distance). Without it only the very tip fades.
  blade(points, halfWidth, sideDir, o, shape = bladeShape) {
    const n = points.length;
    let prev = null;
    const t = V();
    const along = (u) => (!o.fade ? 0 : u < 1 - o.fade ? (FADE_FROM * u) / (1 - o.fade) : FADE_FROM + ((1 - FADE_FROM) * (u - 1 + o.fade)) / o.fade);
    for (let i = 0; i < n; i++) {
      const u = i / (n - 1);
      t.copy(points[Math.min(i + 1, n - 1)]).sub(points[Math.max(i - 1, 0)]).normalize();
      const s = V().copy(sideDir).addScaledVector(t, -sideDir.dot(t)).normalize();
      const nn = o.normal || V().crossVectors(s, t).normalize();
      const fl = (o.flutter || 0) * u * u;
      const oo = { ...o, ref: halfWidth };
      if (i === n - 1) {
        const tip = this.vert(points[i], V(), nn, oo, fl, 0, 1);
        this.tri(prev[0], prev[1], tip);
      } else {
        const w = halfWidth * shape(u);
        const row = [
          this.vert(points[i], s.clone().multiplyScalar(-w), nn, oo, fl, -1, along(u)),
          this.vert(points[i], s.clone().multiplyScalar(w), nn, oo, fl, 1, along(u)),
        ];
        if (prev) {
          this.tri(prev[0], prev[1], row[0]);
          this.tri(row[0], prev[1], row[1]);
        }
        prev = row;
      }
    }
  }
  // One small leaf: a pointed oval of two triangles.
  leaf(p, dir, sideDir, length, halfWidth, o) {
    const mid = V().copy(p).addScaledVector(dir, length * 0.42);
    const tip = V().copy(p).addScaledVector(dir, length);
    tip.y -= length * 0.12;
    const s = V().copy(sideDir).addScaledVector(dir, -sideDir.dot(dir)).normalize();
    // o.normal: shade the leaf as part of a rounded mass instead of as a loose flake.
    const n = o.normal || V().crossVectors(s, dir).normalize();
    const oo = { ...o, ref: halfWidth };
    const a = this.vert(p, V(), n, oo, 0);
    const b = this.vert(mid, s.clone().multiplyScalar(halfWidth), n, oo, (o.flutter || 0) * 0.5);
    const c = this.vert(mid, s.clone().multiplyScalar(-halfWidth), n, oo, (o.flutter || 0) * 0.5);
    const d = this.vert(tip, V(), n, oo, o.flutter || 0);
    this.tri(a, b, c);
    this.tri(c, b, d);
  }
  build() {
    const g = new THREE.BufferGeometry();
    const f = (name, arr, n) => g.setAttribute(name, new THREE.Float32BufferAttribute(arr, n));
    f('position', this.pos, 3);
    f('normal', this.nor, 3);
    f('color', this.col, 3);
    f('aSide', this.side, 3);
    f('aBend', this.bend, 4);
    f('aMisc', this.misc, 3);
    f('aSoft', this.soft, 3);
    g.setIndex(this.index);
    return g;
  }
}

// The plant shader fades a soft part out between this place along it and its tip (1), when the part's soft
// edge is at its widest (0.8, as on every out-of-focus part): 1 - 0.8 * 0.3.
const FADE_FROM = 0.76;

function bladeShape(u) {
  return Math.min(1, 0.55 + u * 1.8) * (1 - Math.pow(u, 1.7) * 0.75);
}

const mul = (c, k) => [c[0] * k, c[1] * k, c[2] * k];
const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];

// Albedo, linear.
const STRAW = [0.27, 0.185, 0.128];
const STRAW_GRAY = [0.235, 0.175, 0.13];
const RUST = [0.175, 0.1, 0.066];
const ROSE = [0.225, 0.15, 0.1];
const PLUME = [0.21, 0.125, 0.085]; // seed heads against the light: dull rose-brown, never pale
const GREEN = [0.08, 0.155, 0.032];
const OLIVE = [0.105, 0.165, 0.04];
const HAY = [0.2, 0.145, 0.062];
const SCRUB = [0.08, 0.118, 0.03];
const SCRUB_WARM = [0.2, 0.15, 0.056];
export const DEAD = [0.27, 0.155, 0.078]; // last year's stalks and leaves, red-brown
export const TAN = [0.125, 0.16, 0.06]; // a stand of old reed under a red sky: the albedo is olive, the light makes it tan
export const RUSSET = [0.3, 0.135, 0.055]; // a far field of dead reed: saturated red-brown, so it never turns pale
// Single stalks with the bright water behind them: amber where the light comes through the thin top, deep
// rust red farther down.
export const AMBER = [0.3, 0.19, 0.09];
export const EMBER = [0.34, 0.08, 0.04];
const BARK = [0.085, 0.066, 0.046];
const LEAF = [0.056, 0.08, 0.024]; // willow and alder leaves in the shade at dusk: dull dark olive, hardly green
const TURF = [0.09, 0.158, 0.033]; // rough dike grass; the plant shader turns its light patches yellow-olive
const TURF_TIP = [0.2, 0.15, 0.04]; // blade tips that catch the red sky

// --- Common reed -------------------------------------------------------------
const clamp01 = (v) => Math.min(1, Math.max(0, v));
const STEM_SOFT = 0.55; // stems, leaves and strands have soft edges, like the rest of the picture

// The seed head: a slender tip, 8 to 22 cm long and a tenth as wide, that continues the stem and nods a
// little. One strip that turns to the viewer; its frayed see-through edge (aSoft) stands for the hairs.
// No two alike: most stand upright, some nod over, some have shed half their seed. droop: how much more
// than usual the head hangs to one side. wide: how many times fuller than usual the head is; a full head
// seen out of focus is a soft dark tuft with no hairs to its edge.
function addPlume(b, rnd, top, dir, L, o, droop = 0, wide = 1) {
  const az = rnd() * Math.PI * 2;
  const kind = rnd();
  const nod = (kind < 0.6 ? rnd.range(0, 0.18) : kind < 0.85 ? rnd.range(0.2, 0.55) : rnd.range(0, 0.4)) + droop * rnd.range(0.5, 1);
  if (kind >= 0.85) L *= rnd.range(0.5, 0.75);
  const w = L * wide * (kind < 0.6 ? rnd.range(0.05, 0.08) : kind < 0.85 ? rnd.range(0.07, 0.1) : rnd.range(0.035, 0.06));
  const shape = kind < 0.6 ? [0.35, 0.9, 1, 0.3] : [0.35, 1, 0.85, 0.35];
  const pts = shape.map((_, i) => {
    const u = i / (shape.length - 1);
    return top.clone().addScaledVector(dir, L * u * (1 - 0.3 * nod * u)).add(V(Math.cos(az) * L * nod * 0.6 * u * u, -L * nod * 0.55 * u * u, Math.sin(az) * L * nod * 0.6 * u * u));
  });
  b.strip(pts, shape.map((k) => w * k), { ...o, soft: 0.8, fray: wide === 1, refWidth: w });
}

// A dry, narrow leaf: up and out from the stem, then drooping.
function addReedLeaf(b, rnd, p, L, halfWidth, o) {
  const az = rnd() * Math.PI * 2;
  const rise = rnd.range(0.3, 1.9);
  const droop = rnd.range(0.4, 2.2);
  const line = [0, 0.5, 1].map((u) => V(p.x + Math.cos(az) * L * (0.62 * u + 0.1 * u * u), p.y + L * 0.55 * (rise * u - droop * u * u), p.z + Math.sin(az) * L * (0.62 * u + 0.1 * u * u)));
  b.blade(line, halfWidth, V(-Math.sin(az), rnd.range(-0.5, 0.5), Math.cos(az)).normalize(), { ...o, soft: STEM_SOFT });
}

// One whole reed with a look of its own: lean, bend, a snapped top now and then, leaves and a plume.
// detail 0: stem in four pieces and several leaves. 1: three pieces, few leaves. 2: two pieces, a leaf at most.
// glow: how much light comes through stem and leaves. droop: how far the seed head hangs over.
// plumeWide, plumeGlow: how full the seed head is, and how much light comes through it (as the stem, if not given).
// blur: the reed stands out of focus (see aSoft). tone: albedo of the stem instead of the usual straw.
// foot: albedo of the stem below its upper half, when it differs from the top.
// upright: the reed has no lean of its own (for single stalks, which get their lean where they are planted).
export function addReed(b, rnd, { x = 0, z = 0, H = 1.8, detail = 0, plume = true, broken = 0, leafy = 1, plumeSize = 1, open, radius = [0.0032, 0.0085], glow = 1, droop = 0, blur = 0, tone = null, foot = null, upright = false, plumeWide = 1, plumeGlow = glow }) {
  const phase = rnd();
  // Nearly all stems stand straight and close to upright, each with a small lean of its own; one in eight
  // leans far over, and only a few are bowed.
  const lean = upright ? 0 : Math.abs(rnd.gauss()) * 0.06 + (rnd() < 0.12 ? rnd.range(0.1, 0.38) : 0);
  const leanAz = rnd.range(-Math.PI, Math.PI);
  const curve = Math.pow(rnd(), 4) * 0.2;
  const curveAz = leanAz + rnd.gauss() * 0.9;
  const base = tone ? mix(tone, RUST, rnd() * (foot ? 0.2 : 0.5)) : mix(mix(STRAW, STRAW_GRAY, rnd()), RUST, Math.pow(rnd(), 1.5) * 0.9);
  const color = mul(base, rnd.range(0.68, 1.12));
  const low = foot && mul(foot, rnd.range(0.7, 1.15));
  const stemColor = foot ? (p) => mix(low, color, clamp01((p.y / H - 0.45) / 0.5)) : color;
  const at = (t) => V(
    x + H * (lean * t * Math.cos(leanAz) + curve * t * t * Math.cos(curveAz)),
    H * t * (1 - 0.5 * (lean + curve) ** 2),
    z + H * (lean * t * Math.sin(leanAz) + curve * t * t * Math.sin(curveAz)),
  );
  const segs = [4, 3, 2][detail];
  const pts = [V(x, -0.35, z)];
  for (let i = 1; i <= segs; i++) pts.push(at(i / segs));
  const r0 = rnd.range(...radius);
  let top = pts[pts.length - 1].clone();
  let topDir = at(1).sub(at(0.92)).normalize();
  if (broken) {
    // The stem snapped at `broken` and the rest hangs over.
    const k = at(broken);
    const az = rnd.range(-Math.PI, Math.PI);
    const drop = rnd.range(-0.9, 0.35);
    const d = V(Math.cos(az), drop, Math.sin(az)).normalize();
    const L = H * (1 - broken) * 0.95;
    pts.length = 0;
    pts.push(V(x, -0.35, z), at(broken * 0.5), k, k.clone().addScaledVector(d, L * 0.55), k.clone().addScaledVector(d, L).add(V(0, -L * 0.1, 0)));
    top = pts[pts.length - 1].clone();
    topDir = d;
  }
  const radii = pts.map((_, i) => r0 * (1 - 0.25 * (i / (pts.length - 1))));
  b.strip(pts, radii, { color: stemColor, thin: 0.45 * glow, phase, open, soft: STEM_SOFT, blur });

  const nLeaves = Math.round([rnd.range(2, 5), rnd.range(1, 3), rnd.range(0, 1.4)][detail] * leafy);
  for (let i = 0; i < nLeaves; i++) {
    const t = 0.25 + (0.68 * (i + rnd())) / Math.max(1, nLeaves);
    if (broken && t > broken) break;
    addReedLeaf(b, rnd, at(t), rnd.range(0.18, 0.45) * (1.1 - 0.35 * t), r0 * rnd.range(0.9, 1.6), { color: mul(mix(STRAW, base, tone ? 0.9 : 0.6), rnd.range(0.65, 1.1)), thin: 0.8 * glow, flutter: 1, phase, open, blur });
  }
  if (plume) addPlume(b, rnd, top, topDir, rnd.range(0.09, 0.22) * (H / 1.8) * plumeSize, { color: mul(mix(PLUME, base, rnd.range(0.2, 0.7)), rnd.range(0.7, 1)), thin: 0.5 * plumeGlow, flutter: 0.5, phase, open, blur }, droop, plumeWide);
}

const REED_FLEX = 0.18; // meters the tip travels in the default breeze

export function reedClump(rnd, { stems, spread, detail, H = 1.8, plumeChance = 0.8, brokenChance = 0.06, leafy = 1, plumeSize = 1, vary = 0.16, open, radius, glow, droop, blur, tone, foot, upright, plumeWide, plumeGlow }) {
  const b = new PlantBuilder(REED_FLEX, H);
  for (let i = 0; i < stems; i++) {
    const a = rnd() * Math.PI * 2;
    const r = stems === 1 ? 0 : Math.sqrt(rnd()) * spread;
    const h = H * (1 + rnd.gauss() * vary * 0.7 - (rnd() < 0.2 ? rnd() * 0.25 : 0));
    const broken = rnd() < brokenChance ? rnd.range(0.4, 0.82) : 0;
    addReed(b, rnd, { x: Math.cos(a) * r, z: Math.sin(a) * r, H: Math.max(H * 0.45, Math.min(H * 1.3, h)), detail, plume: rnd() < plumeChance, broken, leafy, plumeSize, open, radius, glow, droop, blur, tone, foot, upright, plumeWide, plumeGlow });
  }
  return b.build();
}

// A piece of the thick reed stand, made of whole reeds: each with its own height, lean and bow, a drooping
// leaf or two and a slender seed head. Seen from the dike against the light, the bed is a brown-pink haze of
// fine upright strokes, darker toward its foot, with no part paler than the rest.
// tone: albedo of the upper part. glow: light through the tops. fill: broad soft strands behind the reeds.
// uneven: how much the reeds differ in tone from one to the next.
// blur: how far the reeds stand out of focus (see aSoft).
export function reedStand(rnd, { reeds, spread, H = 1.8, vary = 0.25, fan = 0.14, plumeChance = 0.8, plumeSize = 1, leafy = 1, tone = ROSE, glow = 0.7, uneven = 1, radius = [0.004, 0.0075], fill = 3, blur = 0 }) {
  const b = new PlantBuilder(REED_FLEX, H);
  const haze = mix(tone, PLUME, 0.5); // the tops, where the seed heads are
  // Behind the reeds that show, broad soft strands stand for the many that do not: the haze of the stand.
  for (let i = 0; i < fill; i++) {
    const a = rnd() * Math.PI * 2;
    const r = Math.sqrt(rnd()) * spread;
    const h = H * rnd.range(0.6, 1);
    const az = rnd() * Math.PI * 2;
    const lean = rnd.gauss() * fan * 1.5;
    const top = mul(mix(haze, STRAW_GRAY, rnd() * 0.3), 0.9 + uneven * rnd.range(-0.15, 0.15));
    const foot = mul(mix(top, RUST, 0.6), 0.6);
    const pts = [0, 0.5, 1].map((u) => V(Math.cos(a) * r + Math.cos(az) * lean * h * u, u ? h * u : -0.35, Math.sin(a) * r + Math.sin(az) * lean * h * u));
    b.blade(pts, rnd.range(0.03, 0.055), V(Math.cos(az + 1.57), 0, Math.sin(az + 1.57)), { color: (p) => mix(foot, top, clamp01(p.y / h)), thin: (p) => 0.1 + 0.5 * glow * clamp01(p.y / h) ** 2, flutter: 0.3, phase: rnd(), normal: V(Math.cos(a) * 0.5, 0.7, Math.sin(a) * 0.5).normalize(), soft: 0.8 }, () => 1);
  }
  for (let i = 0; i < reeds; i++) {
    const a = rnd() * Math.PI * 2;
    const r = Math.sqrt(rnd()) * spread;
    const x = Math.cos(a) * r;
    const z = Math.sin(a) * r;
    const h = H * Math.max(0.4, Math.min(1.2, 0.84 + rnd.gauss() * vary));
    const lean = Math.abs(rnd.gauss()) * fan + (rnd() < 0.12 ? rnd.range(1, 3) * fan : 0);
    const az = rnd() * Math.PI * 2;
    const bow = Math.pow(rnd(), 3) * rnd.range(-0.6, 1.2) * fan; // most are straight
    const bowAz = az + rnd.gauss() * 1.2;
    const at = (u) => V(
      x + h * (lean * u * Math.cos(az) + bow * u * u * Math.cos(bowAz)),
      h * u * (1 - 0.4 * u * (lean + Math.abs(bow)) ** 2),
      z + h * (lean * u * Math.sin(az) + bow * u * u * Math.sin(bowAz)),
    );
    const top = mul(mix(tone, rnd() < 0.25 ? RUST : STRAW_GRAY, rnd() * (0.3 + 0.8 * uneven)), 1 + uneven * rnd.range(-0.2, 0.2));
    const foot = mul(mix(top, RUST, 0.6), 0.55);
    const color = (p) => mix(foot, top, clamp01(p.y / h));
    const phase = rnd();
    const r0 = rnd.range(...radius);
    b.strip([V(x, -0.35, z), at(0.5), at(1)], [r0, r0 * 0.85, r0 * 0.6], { color, thin: (p) => 0.1 + 0.4 * glow * clamp01(p.y / h) ** 2, phase, soft: STEM_SOFT, blur });
    const nLeaves = Math.round(rnd.range(0, 2.4) * leafy);
    for (let k = 0; k < nLeaves; k++) {
      addReedLeaf(b, rnd, at(rnd.range(0.4, 0.92)), rnd.range(0.2, 0.45), r0 * rnd.range(1.1, 2), { color: mul(top, rnd.range(0.7, 1.05)), thin: 0.8 * glow, flutter: 1, phase, blur });
    }
    if (rnd() < plumeChance) addPlume(b, rnd, at(1), at(1).sub(at(0.85)).normalize(), rnd.range(0.1, 0.22) * plumeSize, { color: mul(mix(PLUME, top, rnd.range(0.2, 0.7)), rnd.range(0.85, 1.05)), thin: 0.5 * glow, flutter: 0.6, phase, blur });
  }
  return b.build();
}

// A reed stand too far away to show its reeds or plumes: broad soft-edged strands of many stems and leaves,
// shaded together as one clump, dark brown at the foot and paler toward the uneven tops, where light comes
// through. uneven: how much the strands differ in tone. fan: how far the strands lean apart. tone: albedo of the upper part.
// foot: how dark the strands are at the ground, as a share of their top (the rest of the darkening there is
// shade). tips: fine soft seed heads that stand out of the top as a haze. blur: soft edges at any distance.
export function reedSheaf(rnd, { strands, spread, width, H = 1.8, segs = 3, vary = 0.2, fan = 0.13, tone = ROSE, glow = 0.7, uneven = 1, foot: footTone = 0.8, tips = 0, blur = 0 }) {
  const b = new PlantBuilder(REED_FLEX, H);
  const shape = (u) => (u < 0.55 ? 0.65 + u * 0.65 : 1 - (u - 0.55) * 1.5);
  for (let i = 0; i < strands; i++) {
    const a = rnd() * Math.PI * 2;
    const r = Math.sqrt(rnd()) * spread;
    const x = Math.cos(a) * r;
    const z = Math.sin(a) * r;
    const h = H * Math.max(0.35, Math.min(1.15, 0.86 + rnd.gauss() * vary));
    const lean = rnd.gauss() * fan + (rnd() < 0.2 ? rnd.range(-3, 3) * fan : 0);
    const az = rnd() * Math.PI * 2;
    const at = (u) => V(x + Math.cos(az) * lean * h * u * (0.5 + 0.5 * u), h * u, z + Math.sin(az) * lean * h * u * (0.5 + 0.5 * u));
    const pts = [V(x, -0.35, z)];
    for (let k = 1; k <= segs; k++) pts.push(at(k / segs));
    const top = mul(mix(tone, rnd() < 0.25 ? RUST : STRAW_GRAY, rnd() * 0.7), 1 + uneven * rnd.range(-0.15, 0.2));
    const foot = mul(mix(top, RUST, 0.5), footTone);
    const color = (p) => mix(foot, top, clamp01(p.y / h));
    const thin = (p) => 0.12 + glow * Math.max(0, p.y / h) ** 2;
    const phase = rnd();
    const sa = rnd() * Math.PI;
    const side = V(Math.cos(sa), 0, Math.sin(sa));
    const normal = V(x / spread, 0.7, z / spread).normalize();
    b.blade(pts, width * rnd.range(0.45, 1.3), side, { color, thin, flutter: 0.3, phase, normal, soft: 0.7, blur }, shape);
  }
  for (let i = 0; i < tips; i++) {
    const a = rnd() * Math.PI * 2;
    const r = Math.sqrt(rnd()) * spread;
    const L = H * rnd.range(0.1, 0.2);
    const from = V(Math.cos(a) * r, H * rnd.range(0.78, 1.04) - L * 0.4, Math.sin(a) * r);
    addPlume(b, rnd, from, V(rnd.gauss() * 0.12, 1, rnd.gauss() * 0.12).normalize(), L, { color: mul(mix(tone, PLUME, 0.6), rnd.range(0.75, 1)), thin: 0.5 * glow, flutter: 0.5, phase: rnd(), blur: Math.max(blur, 0.15) }, 0.2);
  }
  return b.build();
}

// A stretch of old reed across the water, too far and too dim to show a stalk: broad, very soft strands that
// all face the viewer (model +Z) and take their tone from their height above the water, not from their own
// length, so neighbors match and merge into one mass. They differ in height and lean a little each way, and
// each fades out over its upper part: the top of the mass is soft and uneven, not a row of points.
// fade: the share of a strand's length that fades out toward its top. Other options as for reedSheaf.
export function reedMass(rnd, { strands, spread, width, H = 1.8, fan = 0.2, tone = ROSE, glow = 0.3, foot: footTone = 0.65, fade = 0.45 }) {
  const b = new PlantBuilder(REED_FLEX, H);
  const top = mix(tone, mix(RUST, STRAW_GRAY, 0.75), 0.35);
  const foot = mul(mix(top, RUST, 0.5), footTone);
  const normal = V(0, 0.8, 0.6); // one for all: lit as one mass
  for (let i = 0; i < strands; i++) {
    const a = rnd() * Math.PI * 2;
    const r = Math.sqrt(rnd()) * spread;
    const x = Math.cos(a) * r;
    const z = Math.sin(a) * r;
    const h = H * rnd.range(0.5, 1.1);
    const lean = rnd.gauss() * fan;
    const at = (u) => V(x + lean * h * u, h * u, z);
    const own = rnd.range(0.88, 1.12);
    const color = (p) => mul(mix(foot, top, clamp01(p.y / H)), own);
    const thin = (p) => 0.12 + glow * clamp01(p.y / H) ** 2;
    const turn = rnd.gauss() * 0.35;
    b.blade([V(x, -0.35, z), at(0.4), at(0.8), at(1)], width * rnd.range(0.6, 1.4), V(Math.cos(turn), 0, Math.sin(turn)), { color, thin, flutter: 0.3, phase: rnd(), normal, blur: 0.3, fade }, () => 1);
  }
  return b.build();
}

// The seed heads of a thick reed bed, seen against the light and out of focus: soft dabs a hand long and half
// as wide, each nodding its own way, in the bed's own tones from mauve-brown to pink-tan. Many of them, overlapping,
// stand among and in front of the stalks, so the bed reads as a feathery mass in which no single stalk can be
// followed. from: the lowest heads, as a share of the height H. glow: how much light comes through them.
export function plumeHaze(rnd, { tufts, spread, H = 1.8, from = 0.45, glow = 0.75, size = 1 }) {
  const b = new PlantBuilder(REED_FLEX, H);
  for (let i = 0; i < tufts; i++) {
    const a = rnd() * Math.PI * 2;
    const r = Math.sqrt(rnd()) * spread;
    const root = V(Math.cos(a) * r, H * (from + (1.02 - from) * Math.sqrt(rnd())), Math.sin(a) * r);
    const L = rnd.range(0.09, 0.2) * size;
    const w = L * rnd.range(0.22, 0.38);
    const az = rnd() * Math.PI * 2;
    const nod = rnd.range(0.25, 1.3); // how far the head hangs over, in radians from upright
    const dir = V(Math.cos(az) * Math.sin(nod), Math.cos(nod), Math.sin(az) * Math.sin(nod));
    const pts = [0, 0.5, 1].map((u) => root.clone().addScaledVector(dir, L * u).add(V(0, -L * 0.25 * nod * u * u, 0)));
    const tone = mul(mix(PLUME, rnd() < 0.5 ? ROSE : STRAW_GRAY, rnd.range(0.1, 0.8)), rnd.range(0.5, 1.3));
    b.strip(pts, [w * 0.6, w, w * 0.45], { color: tone, thin: 0.5 * glow, flutter: 0.5, phase: rnd(), blur: 0.3, fray: true, refWidth: w });
  }
  return b.build();
}

// --- Grass and sedge ------------------------------------------------------------
// glow: how much light comes through the blades. blur: soft edges at any distance (see aSoft).
export function grassTuft(rnd, { blades, spread, H, halfWidth, segs = 2, flex = 0.05, dry = 0.15, arch = 0.6, glow = 0.45, blur = 0 }) {
  const b = new PlantBuilder(flex, H);
  for (let i = 0; i < blades; i++) {
    const a = rnd() * Math.PI * 2;
    const r = Math.sqrt(rnd()) * spread;
    const az = a + rnd.gauss() * 0.7;
    const h = H * rnd.range(0.45, 1.05);
    const out = h * arch * rnd.range(0.15, 1.1);
    const pts = [];
    for (let s = 0; s <= segs; s++) {
      const u = s / segs;
      pts.push(V(Math.cos(a) * r + Math.cos(az) * out * u * u, h * (u * 1.12 - 0.12 * u * u - (out / h) * 0.22 * u * u) - (s === 0 ? 0.06 : 0), Math.sin(a) * r + Math.sin(az) * out * u * u));
    }
    const c = rnd() < dry ? mix(HAY, OLIVE, rnd() * 0.7) : mix(GREEN, OLIVE, rnd() * 0.7);
    const side = V(-Math.sin(az), rnd.range(-0.3, 0.3), Math.cos(az)).applyAxisAngle(UP, rnd.gauss() * 0.6);
    b.blade(pts, halfWidth * rnd.range(0.7, 1.25), side, { color: mul(c, rnd.range(0.75, 1.2)), thin: glow, flutter: 0.35, phase: rnd() * 0.35, soft: STEM_SOFT, blur });
  }
  return b.build();
}

// A patch of dike turf as it looks from eye height at dusk: soft, dark and even. A low cushion closes the
// ground; neighbors overlap into one surface. Over it lie short soft-edged blades, leaning loosely one way
// (local +X), close to the cushion's own tone and lit like it, a little warmer at the tip, so no single
// blade stands out. On the dike it is the dark floor between the tussocks.
// tall: the share of blades that stand up as longer, slightly paler wisps. tipGlow: how much of the red sky
// the blade tips carry (less for the broad far blades, which would show as yellow strokes). floor: tone of the
// cushion as a share of the blades' (lower: dark hollows between the blades). dry: the share of dull
// straw-colored blades. blur: soft-edged blades at any distance (see aSoft), which merge into clumps.
// rim: the share of the cushion's radius that fades out, so overlapping cushions of unequal tone blend
// instead of showing their outlines. green: how many times greener than the usual turf.
export function sward(rnd, { R, blades, bladeLength, halfWidth, H = 0.07, comb = 0.6, tall = 0.1, sides = 6, flex = 0.09, tipGlow = 1, floor = 1, dry = 0, blur = 0, rim = 0, green = 1 }) {
  const b = new PlantBuilder(flex, H + bladeLength);
  const tone = [TURF[0] * 0.85, TURF[1] * 0.85 * green, TURF[2] * 0.85];
  const under = mul(tone, floor);
  const bumps = [rnd() * 6.283, rnd() * 6.283];
  const shape = (az) => [R * (1 + 0.16 * Math.sin(2 * az + bumps[0]) + 0.1 * Math.sin(3 * az + bumps[1])), H];
  b.dome(V(), sides, 1, shape, () => under, { low: -0.5, thin: 0, phase: 0, open: -1, soft: rim });
  for (let i = 0; i < blades; i++) {
    const az = rnd() * Math.PI * 2;
    const q = Math.sqrt(rnd()) * R;
    const root = V(Math.cos(az) * q, H * 0.5 * (1 - (q / R) ** 2), Math.sin(az) * q);
    const up = rnd() < tall;
    const L = bladeLength * (up ? rnd.range(1.2, 1.9) : rnd.range(0.5, 1.15));
    const turn = rnd.gauss() * 1.2;
    const lay = up ? rnd.range(0.1, 0.4) : comb * rnd.range(0.5, 1.3); // how far the blade lies over
    const pts = [0, 0.5, 1].map((u) => V(root.x + Math.cos(turn) * L * lay * u, root.y + L * (u - 0.45 * lay * u * u), root.z + Math.sin(turn) * L * lay * u));
    const own = rnd() < dry ? mul(mix(HAY, TURF, rnd.range(0.4, 0.75)), 0.85) : mul(tone, rnd.range(0.7, 1.3) * (up ? 1.06 : 1));
    const tip = mix(own, TURF_TIP, rnd.range(0.2, 0.6) * tipGlow); // the tips carry a little of the red sky
    // open -1: lit alike from root to tip and as level ground (see the plant shader).
    b.blade(pts, halfWidth * rnd.range(0.7, 1.3), V(-Math.sin(turn), rnd.range(-0.3, 0.3), Math.cos(turn)), {
      color: (q) => mix(own, tip, clamp01((q.y - root.y) / (L * 0.8)) ** 2), thin: up ? 0.03 : 0, flutter: 0.35, phase: rnd() * 0.3, open: -1, soft: 0.6, blur,
    });
  }
  return b.build();
}

// A tussock of rough dike grass: a small lumpy cushion with short blades fanning out of it. It is lit as level
// ground, like the turf it stands in, and darkens toward its foot, so tussocks of many sizes over the dark
// turf give the clumpy, mottled look of unmown grass at dusk. dry: the share of pale dead blades.
export function tussock(rnd, { R, H, blades, bladeLength, halfWidth, sides = 6, dry = 0.08, flex = 0.12 }) {
  const top = H + bladeLength * 0.7;
  const b = new PlantBuilder(flex, top);
  const open = (p) => -(0.3 + 0.7 * clamp01(p.y / top)); // negative: lit as level ground (see the plant shader)
  const bumps = [rnd() * 6.283, rnd() * 6.283];
  const shape = (az) => [R * (1 + 0.22 * Math.sin(2 * az + bumps[0]) + 0.14 * Math.sin(3 * az + bumps[1])), H];
  b.dome(V(), sides, 2, shape, () => mul(TURF, rnd.range(0.8, 1.05)), { low: -0.4, thin: 0, phase: 0, open, soft: 0.8 });
  for (let i = 0; i < blades; i++) {
    const az = rnd() * Math.PI * 2;
    const q = Math.sqrt(rnd());
    const root = V(Math.cos(az) * q * R * 0.9, H * 0.7 * (1 - q * q), Math.sin(az) * q * R * 0.9);
    const turn = az + rnd.gauss() * 0.9;
    const L = bladeLength * rnd.range(0.4, 1.25);
    const lay = 0.25 + 0.75 * q * rnd(); // blades at the rim lie outward, those in the middle stand
    const pts = [0, 0.5, 1].map((u) => V(root.x + Math.cos(turn) * L * lay * u, root.y + L * (u - 0.5 * lay * u * u), root.z + Math.sin(turn) * L * lay * u));
    const tone = mul(rnd() < dry ? mul(mix(HAY, TURF, rnd.range(0.3, 0.7)), 0.8) : mix(TURF, OLIVE, rnd() * 0.3), rnd.range(0.6, 1.3));
    const tip = mix(tone, TURF_TIP, rnd.range(0.2, 0.6)); // the tips carry a little of the red sky
    b.blade(pts, halfWidth * rnd.range(0.7, 1.4), V(-Math.sin(turn), rnd.range(-0.3, 0.3), Math.cos(turn)), {
      color: (q) => mix(tone, tip, clamp01((q.y - root.y) / (L * 0.8)) ** 2), thin: 0, flutter: 0.6, phase: rnd() * 0.5, open, soft: 0.5,
    });
  }
  return b.build();
}

// Tones of a mound: the solid inside, two ends of the usual blade color, and the odd dry blade.
const MOUND_TONES = {
  // Old growth on the mill bank: dead grass, sorrel, bramble. Very dark, brown or olive.
  scrub: { core: SCRUB, blade: [SCRUB, mix(SCRUB, SCRUB_WARM, 0.6)], dry: mix(SCRUB_WARM, DEAD, 0.5) },
  // The same growth seen from far across the water: one murky olive-brown, no green left in it.
  murky: { core: mix(SCRUB, DEAD, 0.3), blade: [mix(SCRUB, DEAD, 0.25), mix(SCRUB_WARM, DEAD, 0.45)], dry: mix(SCRUB_WARM, DEAD, 0.6) },
  // Dry ground right of the main mill: last year's grass and flattened reed, warm brown all over.
  withered: { core: mul(DEAD, 0.55), blade: [mix(SCRUB_WARM, DEAD, 0.6), DEAD], dry: STRAW },
};
const SKYWARD = 0.35;

// A soft mound of low growth: a solid lumpy cushion with blades arching out of it. The blades take
// their shading from the cushion, so a tuft reads as one soft lump and not as separate spikes.
// glow: how much light comes through the tips. upright 0: blades lie outward like turf, 1: they stand like rough meadow.
export function hummock(rnd, { R, H, blades, sides, rings, halfWidth, segs, bladeLength, dry = 0.06, flex = 0.05, upright = 0, tones = 'scrub', glow = 0.5 }) {
  const tone = MOUND_TONES[tones];
  const b = new PlantBuilder(flex, H + bladeLength * (0.6 + 0.4 * upright));
  const bumps = [rnd() * 6.283, rnd() * 6.283];
  const shape = (az) => [R * (1 + 0.16 * Math.sin(2 * az + bumps[0]) + 0.1 * Math.sin(3 * az + bumps[1])), H];
  b.dome(V(), sides, rings, shape, (p) => mul(tone.core, (0.5 + 0.3 * Math.max(0, p.y / H)) * rnd.range(0.9, 1.1)), { low: -0.5, thin: 0, phase: 0 });
  const reach = 0.75 * (1 - 0.7 * upright);
  for (let i = 0; i < blades; i++) {
    const az = rnd() * Math.PI * 2;
    const el = Math.asin(Math.pow(rnd(), 0.8));
    const n = V(Math.cos(az) * Math.cos(el), Math.sin(el) + SKYWARD, Math.sin(az) * Math.cos(el)).normalize();
    const root = V(Math.cos(az) * Math.cos(el) * R * 0.9, Math.sin(el) * H * 0.8, Math.sin(az) * Math.cos(el) * R * 0.9);
    const turn = az + rnd.gauss() * 0.8;
    const L = bladeLength * rnd.range(0.45, 1.2);
    const rise = rnd.range(0.35, 0.95) + 0.5 * upright;
    const pts = [];
    for (let s = 0; s <= segs; s++) {
      const u = s / segs;
      pts.push(V(root.x + Math.cos(turn) * L * reach * u, root.y + L * (rise * u - 0.55 * (1 - 0.7 * upright) * u * u), root.z + Math.sin(turn) * L * reach * u));
    }
    const c = rnd() < dry ? mix(tone.dry, tone.blade[1], rnd() * 0.6) : mix(tone.blade[0], tone.blade[1], rnd());
    b.blade(pts, halfWidth * rnd.range(0.7, 1.3), V(-Math.sin(turn), rnd.range(-0.3, 0.3), Math.cos(turn)), { color: mul(c, rnd.range(0.92, 1.08)), thin: (p) => 0.2 + glow * Math.max(0, p.y / b.height), flutter: 0.35, phase: rnd() * 0.3, normal: n, soft: STEM_SOFT });
  }
  return b.build();
}

// --- Shrubs and the small tree ------------------------------------------------------
// Branches first in the index, then leaves in random order, so fewer leaves can be drawn at once.
// brown: how far the foliage has turned from dull olive to brown. extra: { leaves, rnd }, more leaves among
// those, last in the index and from a stream of their own, so the bush without them stays the one it was.
// Its flex is minus its height: the wind moves its top by a share of that (see the plant material).
// Returns { geometry, branchIndexCount }.
export function shrub(rnd, { H, R, body, stems, leaves, whips, leafSize = 0.12, detail = 0, tree = false, brown = 0, extra = null }) {
  const b = new PlantBuilder(-H, H);
  const spots = [];
  const leafAt = (p, d, size, young) => spots.push({ p, d, size, young });
  // Openness to the sky: dark inside and low, open at the crown.
  const open = (p) => {
    const rr = Math.min(1, Math.hypot(p.x, p.z) / R);
    const hh = Math.min(1, Math.max(0, p.y / (H * body)));
    return Math.min(1, 0.6 + 0.3 * hh * hh + 0.1 * rr + (p.y > H * body ? 0.35 : 0));
  };
  const lumps = [];
  for (let i = 0; i < 7; i++) lumps.push([rnd() * 6.283, rnd.range(0.65, 1.25), rnd.range(0.7, 1.2)]);
  const lump = (az) => {
    let r = 0;
    let h = 0;
    let w = 0;
    for (const [a, lr, lh] of lumps) {
      const k = Math.exp(5 * (Math.cos(az - a) - 1));
      r += lr * k;
      h += lh * k;
      w += k;
    }
    return [r / w, h / w];
  };

  // Foliage in patches: olive, brown and pale, about a third of the bush each.
  const patch = [0, 1, 2, 3].map(() => rnd() * 6.283);
  const patchTone = (p) => 0.5 + 0.28 * Math.sin((p.x * 4.4) / R + patch[0]) * Math.sin((p.y * 6) / H + patch[1]) + 0.22 * Math.sin((p.z * 7) / R + patch[2] + p.y * 1.9);

  // crook: how far the branch wanders off its line at every joint.
  function branch(from, dir, len, r0, level, up, crook = 0.13) {
    const segs = level === 0 ? 5 : level === 1 ? 3 : 2;
    const pts = [from.clone()];
    const d = dir.clone();
    const p = from.clone();
    for (let i = 0; i < segs; i++) {
      d.add(V(rnd.gauss() * crook, up * rnd.range(0.4, 1.2), rnd.gauss() * crook)).normalize();
      p.addScaledVector(d, len / segs);
      pts.push(p.clone());
    }
    const radii = pts.map((_, i) => r0 * (1 - 0.72 * (i / segs)));
    const o = { color: mul(BARK, rnd.range(0.8, 1.2)), thin: 0, phase: 0.1, open };
    if (level === 0 && detail === 0) b.tube(pts, radii, o);
    else b.strip(pts, radii, o);
    return pts;
  }
  const along = (pts, u) => {
    const f = Math.min(0.9999, u) * (pts.length - 1);
    const i = Math.floor(f);
    return pts[i].clone().lerp(pts[i + 1], f - i);
  };
  const dirAt = (pts, u) => {
    const i = Math.min(pts.length - 2, Math.floor(u * (pts.length - 1)));
    return pts[i + 1].clone().sub(pts[i]).normalize();
  };
  const leafy = (pts, n, from, size, young) => {
    for (let i = 0; i < n; i++) {
      const u = from + (1 - from) * rnd();
      const d = dirAt(pts, u).multiplyScalar(0.6).add(V(rnd.gauss(), rnd.gauss() * 0.6, rnd.gauss()).normalize()).normalize();
      leafAt(along(pts, u), d, size * rnd.range(0.65, 1.3), young);
    }
  };

  const mains = [];
  if (tree) {
    const trunk = branch(V(0, -0.2, 0), V(0.05, 1, 0.03), H * 0.8, 0.075, 0, 0.1);
    for (let i = 0; i < stems; i++) {
      const u = 0.22 + 0.76 * ((i + rnd() * 0.6) / stems);
      const az = i * 2.4 + rnd.gauss() * 0.3;
      // Lopsided: long limbs on one side, short ones on the other.
      const spreadK = (0.5 + 0.55 * Math.sin(Math.PI * Math.min(1, u * 1.05))) * (1 + 0.4 * Math.cos(az - 2.6));
      mains.push(branch(along(trunk, u), V(Math.cos(az), 0.75, Math.sin(az)).normalize(), R * spreadK * rnd.range(0.85, 1.2), 0.024, 1, 0.13));
    }
  } else {
    for (let i = 0; i < stems; i++) {
      const az = (i / stems) * 6.283 + rnd.gauss() * 0.4;
      const tilt = rnd.range(0.15, 0.85);
      const [lr, lh] = lump(az);
      const d = V(Math.cos(az) * Math.sin(tilt), Math.cos(tilt), Math.sin(az) * Math.sin(tilt));
      const len = Math.min((H * body * lh) / Math.max(0.35, Math.cos(tilt)), (R * lr) / Math.max(0.2, Math.sin(tilt))) * rnd.range(0.85, 1.05);
      mains.push(branch(V(Math.cos(az) * 0.2, -0.2, Math.sin(az) * 0.2), d, len, rnd.range(0.018, 0.034), 0, 0.05));
    }
  }
  const subs = [];
  for (const m of mains) {
    const n = tree ? 5 : detail === 0 ? 6 : 3;
    for (let i = 0; i < n; i++) {
      const u = 0.3 + 0.7 * ((i + rnd()) / n);
      const az = rnd() * 6.283;
      const d = dirAt(m, u).add(V(Math.cos(az), 0.35, Math.sin(az)).multiplyScalar(0.8)).normalize();
      const s = branch(along(m, u), d, (tree ? R * 0.42 : R * 0.36) * rnd.range(0.6, 1.2), 0.009, 1, 0.12);
      subs.push(s);
    }
  }
  // A thicket of fine shoots all over the crown, crooked and forking twice, so the top of the bush is an airy
  // fan of twigs with the sky between them. Their tops follow the lumps of the bush.
  const shoots = [];
  for (let i = 0; i < whips; i++) {
    const az = rnd() * 6.283;
    const [lr, lh] = lump(az);
    const q = Math.sqrt(rnd());
    const from = V(Math.cos(az) * q * R * lr * 0.9, H * body * lh * Math.sqrt(1 - 0.8 * q * q) * 0.8, Math.sin(az) * q * R * lr * 0.9);
    // Shoots of all lengths: half of them clear the leaves by a good way, a few reach the full height.
    const room = (H - from.y) * (1 - 0.45 * q * q) * (0.35 + 0.65 * lh) * (0.15 + 0.85 * Math.pow(rnd(), 1.5));
    const out = 0.15 + 0.45 * q;
    const w = branch(from, V(Math.cos(az) * out + rnd.gauss() * 0.22, 1, Math.sin(az) * out + rnd.gauss() * 0.22).normalize(), Math.max(0.3, room), 0.007, 1, 0.05, 0.3);
    shoots.push(w);
    const forks = rnd.int(1, 3);
    for (let k = 0; k < forks; k++) {
      const side = branch(along(w, rnd.range(0.2, 0.8)), V(rnd.gauss() * 0.8, 0.8, rnd.gauss() * 0.8).normalize(), room * rnd.range(0.22, 0.5), 0.004, 2, 0.12, 0.3);
      shoots.push(side);
      if (rnd() < 0.5) shoots.push(branch(along(side, rnd.range(0.3, 0.8)), V(rnd.gauss() * 0.8, 0.7, rnd.gauss() * 0.8).normalize(), room * rnd.range(0.1, 0.25), 0.003, 2, 0.12, 0.3));
    }
  }

  // Leaves: some on the branches, some on the shoots (in small bunches near the tips), the rest fill the body.
  const nShoot = Math.round(leaves * (tree ? 0 : detail === 0 ? 0.5 : 0.2));
  const nBranch = Math.round(leaves * (tree ? 0.4 : 0.1)); // a tree has leaves on its twigs and in its crown, none inside
  for (let i = 0; i < nBranch / 5; i++) leafy(rnd.pick(subs), 5, tree ? 0.4 : 0.25, leafSize, false);
  // Along the shoots leaves of all sizes, more toward the ends, so every twig carries a loose plume of leaf.
  if (shoots.length) for (let i = 0; i < nShoot; i++) {
    const c = along(rnd.pick(shoots), Math.min(0.99, 0.2 + 0.8 * Math.sqrt(rnd())));
    leafAt(c.add(V(rnd.gauss() * 0.07, rnd.gauss() * 0.06, rnd.gauss() * 0.07)), V(rnd.gauss(), 0.4 + rnd.gauss() * 0.7, rnd.gauss()).normalize(), leafSize * rnd.range(0.8, 1.7), true);
  }
  // The tree's crown fills out into a rounded, leafy head around the limbs.
  if (tree) for (let i = 0; i < leaves * 0.6; i++) {
    const d = V(rnd.gauss(), rnd.gauss(), rnd.gauss()).normalize().multiplyScalar(0.55 + 0.45 * Math.sqrt(rnd()));
    leafAt(V(d.x * R * 0.95, H * 0.64 + d.y * H * 0.34, d.z * R * 0.95), V(rnd.gauss(), rnd.gauss(), rnd.gauss()).normalize(), leafSize * rnd.range(0.6, 1.3), true);
  }
  // The rest cover the crown as a thick, uneven shell.
  const mid = tree ? V(0, H * 0.52, 0) : V(0, 0.1, 0);
  const rest = leaves - spots.length;
  for (let i = 0; i < rest && !tree; i++) {
    const az = rnd() * 6.283;
    const [lr, lh] = lump(az);
    const el = Math.asin(Math.pow(rnd(), 0.8));
    const shell = 0.78 + 0.3 * rnd() + 0.05 * rnd.gauss();
    const up = H * body * lh;
    const p = V(mid.x + Math.cos(az) * Math.cos(el) * R * lr * shell, mid.y + Math.sin(el) * up * shell, mid.z + Math.sin(az) * Math.cos(el) * R * lr * shell);
    leafAt(p, V(Math.cos(az) + rnd.gauss() * 0.7, 0.3 + rnd.gauss() * 0.6, Math.sin(az) + rnd.gauss() * 0.7).normalize(), leafSize * rnd.range(0.9, 1.6), false);
  }
  // The solid inside: far enough in that only leaves draw the outline, dark like deep foliage.
  if (!tree) {
    const coreShape = (az) => {
      const [lr, lh] = lump(az);
      const uneven = detail === 0 ? rnd.range(0.76, 0.9) : rnd.range(0.62, 0.72);
      return [R * lr * uneven, H * body * lh * uneven];
    };
    b.dome(mid, detail === 0 ? 14 : 10, detail === 0 ? 5 : 3, coreShape, () => mul(mix(LEAF, SCRUB_WARM, brown * 0.6), rnd.range(0.85, 1.05)), { low: -0.15, thin: 0, phase: 0.1, open: (p) => open(p) * 0.85 });
  }
  const branchIndexCount = b.index.length;
  for (let i = spots.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [spots[i], spots[j]] = [spots[j], spots[i]];
  }
  const putLeaf = (s, rnd) => {
    const o = open(s.p);
    const out = V((s.p.x - mid.x) / R, (s.p.y - mid.y) / (H * body * (tree ? 0.4 : 1)), (s.p.z - mid.z) / R).normalize();
    const normal = out.add(V(rnd.gauss(), rnd.gauss(), rnd.gauss()).multiplyScalar(tree ? 0.4 : 0.2)).normalize();
    const tone = patchTone(s.p);
    b.leaf(s.p, s.d, V(rnd.gauss(), rnd.gauss(), rnd.gauss()), s.size, s.size * rnd.range(0.26, 0.42), {
      normal,
      // Close in tone, leaf to leaf: at this distance a bush is one dark mass, not a spray of dots.
      // The tree's thin crown lets the sky through: its leaves are olive-brown, or they would glow fresh green.
      color: mul(mix(LEAF, SCRUB_WARM, tree ? 0.3 + 0.3 * tone : Math.min(1, brown + tone * tone * 0.22)), rnd.range(0.93, 1.07) * (0.9 + 0.2 * tone)),
      thin: tree ? 0.6 : 0.04 + 0.22 * Math.min(1, Math.max(0, (s.p.y / H - body) * 4)), // only the fringe has sky behind it
      flutter: 0.6, phase: rnd() * 0.5, open: o,
    });
  };
  for (const s of spots) putLeaf(s, rnd);
  if (extra) {
    const near = R * 0.09;
    for (let i = 0; i < extra.leaves; i++) {
      const s = extra.rnd.pick(spots);
      const p = s.p.clone().add(V(extra.rnd.gauss() * near, extra.rnd.gauss() * near, extra.rnd.gauss() * near));
      putLeaf({ ...s, p, d: s.d.clone().add(V(extra.rnd.gauss(), extra.rnd.gauss(), extra.rnd.gauss()).multiplyScalar(0.5)).normalize() }, extra.rnd);
    }
  }
  return { geometry: b.build(), branchIndexCount };
}
