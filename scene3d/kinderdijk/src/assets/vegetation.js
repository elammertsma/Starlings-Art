// Reeds, grass, sedge, shrubs and one small tree: instanced 3D plants that sway in the shared wind.
// Models: vegetation/geometry.js. Shading and wind: vegetation/material.js. This file places them.
import { DEAD, TAN, RUSSET, AMBER, EMBER, reedClump, reedStand, reedSheaf, reedMass, plumeHaze, grassTuft, sward, tussock, hummock, shrub } from './vegetation/geometry.js';
import { createPlantMaterial } from './vegetation/material.js';
import { widenGeometry, clumpGroups, clumpPlace, createClumpBaker, clumpCard } from './vegetation/lod.js';
import { splitBySight, sight, sightBlock, shareGeometry } from '../core/chunks.js';

const DEG = Math.PI / 180;
const OVER = 1.8; // lists are built this much denser than the default; the density sliders draw a part of them
const MOST_BUSH = 3; // the same for the bushes, and for the leaves on each
const STALKS_PER_GROUP = 4.5; // mean size of a group of single reed stalks in the water
const LEAST = 3000; // a side piece of a kind of plant has at least this many triangles (at the default density, full quality)

export async function create(ctx) {
  const { THREE, scene, CONFIG, params } = ctx;
  const { LAYOUT, MILLS, CAMERA } = CONFIG;
  const { noise2, millLandDistance, shoreWobble, pathMask } = ctx.ground;
  const ground = ctx.groundHeight;
  const { material, sprite: clumpMaterial, uniforms, clumpUniforms } = createPlantMaterial(ctx);
  // The core gives haze, and with it the shared shader values, to what is in the scene at load. A level
  // without clumps has no mesh with the clump material then, so both get it here.
  ctx.applyHaze(material);
  ctx.applyHaze(clumpMaterial);
  const group = new THREE.Group();
  group.name = 'vegetation';
  const entries = [];
  const pieces = []; // every mesh of every entry, as the culler holds it
  // Cycle 10 switches (see the debug parameters at the end). Each scales how much of its meshes is drawn.
  const look = { leftMass: 0, bedPlumes: 0 };
  const smooth = (a, b, x) => {
    const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
    return t * t * (3 - 2 * t);
  };
  const bearing = (x, z) => Math.atan2(-x, -z) / DEG; // degrees left of -Z, seen from the camera
  const offMills = (x, z, r = 7) => MILLS.every((m) => Math.hypot(x - m.x, z - m.z) > r);

  // --- Instancing ---------------------------------------------------------------
  const m4 = new THREE.Matrix4();
  const quat = new THREE.Quaternion();
  const quat2 = new THREE.Quaternion();
  const euler = new THREE.Euler();
  const pos = new THREE.Vector3();
  const scl = new THREE.Vector3();
  // list items: { x, z, y, s, yaw, tx, tz, c, g, open }. tx, tz: lean of the whole plant toward +X, +Z in radians.
  // share: a function that gives the part of the mesh to draw, 0 to 1, on top of the density sliders.
  // A kind of plant is only noted here: its model and its plants, in the order they are drawn in. What is
  // drawn for each plant follows from its distance (see "Plants by distance" below).
  const kinds = [];
  function addMesh(name, geometry, list, { density, layer = ctx.LAYERS.BOTH, rnd, keepOrder = false, over = OVER, leaves = null, share = null }) {
    if (!list.length) return;
    if (!keepOrder) {
      for (let i = list.length - 1; i > 0; i--) {
        const j = Math.floor(rnd() * (i + 1));
        [list[i], list[j]] = [list[j], list[i]];
      }
    }
    // The whole list, in its drawn order: place in the list decides which plants the density
    // sliders and the quality setting leave out, the first ones staying longest.
    const matrices = new Float32Array(list.length * 16);
    const data = new Float32Array(list.length * 4);
    const xs = new Float32Array(list.length);
    const ys = new Float32Array(list.length);
    const zs = new Float32Array(list.length);
    const sizes = new Float32Array(list.length * 2); // sideways and upward scale
    list.forEach((p, i) => {
      euler.set(p.tz || 0, 0, -(p.tx || 0));
      quat.setFromEuler(euler);
      quat2.setFromAxisAngle(THREE.Object3D.DEFAULT_UP, p.yaw);
      quat.multiply(quat2);
      m4.compose(pos.set(p.x, p.y ?? ground(p.x, p.z), p.z), quat, scl.set(p.s, p.s * (p.sy || 1), p.s));
      m4.toArray(matrices, i * 16);
      xs[i] = pos.x;
      ys[i] = pos.y;
      zs[i] = pos.z;
      sizes[i * 2] = scl.x;
      sizes[i * 2 + 1] = scl.y;
      data[i * 4] = rnd();
      data[i * 4 + 1] = p.c ?? rnd.range(-1, 1);
      data[i * 4 + 2] = p.g ?? rnd.range(-0.4, 0.4);
      data[i * 4 + 3] = p.open ?? 1;
    });
    if (!geometry.boundingSphere) geometry.computeBoundingSphere();
    if (!geometry.boundingBox) geometry.computeBoundingBox();
    kinds.push({ name, geometry, inst: { n: list.length, matrices, data, xs, ys, zs, sizes }, density, layer, over, leaves, share, id: kinds.length });
  }

  // Draws some plants of a list with one model. inst: the list (see addMesh). ranks: the places in the list
  // to draw, rising. entry: what the density sliders need ({ name, density, total, over, ... }, see
  // applyDensity). extra: more per-plant values, as [name, array, size].
  const OWN = new Set(['iPlant', 'iClump', 'iLie']); // a mesh's own values; everything else belongs to the model
  const built = [];
  function emit(name, geometry, mat, inst, ranks, layer, entry, extra = null) {
    const { matrices, data, xs, ys, zs, sizes } = inst;
    // One mesh for the middle of the photo's view and up to two for each side of it (see
    // core/chunks.js), so that what an upright phone cannot see is not drawn. Each piece keeps its
    // plants in list order and knows their places in the list (`ranks`): drawing "the first N of
    // the list" stays exactly that.
    const ball = geometry.boundingSphere;
    const each = geometry.index.count / 3 / entry.over; // triangles one list entry stands for at the default density
    // How far a plant reaches sideways from its root: its model (a ball around it), the wind's push
    // (sway, as a share of its size) and, for a leaning plant, what the height slider adds.
    const reachOf = (r, tall, sway) => (Math.hypot(ball.center.x, ball.center.z) + ball.radius) * Math.max(sizes[r * 2], sizes[r * 2 + 1] * 0.35 * tall) * (1 + sway) + 0.3;
    const span = (i, out) => {
      const r = ranks[i];
      const [a, d] = sight(ctx.eye, xs[r], zs[r]);
      const reach = reachOf(r, 1, 0.3);
      const half = reach < d ? Math.asin(reach / d) : Math.PI;
      out[0] = a - half;
      out[1] = a + half;
      out[2] = d - reach;
    };
    const make = (sel) => {
      const geo = shareGeometry(THREE, geometry);
      const mesh = new THREE.InstancedMesh(geo, mat, sel.length);
      const own = new Float32Array(sel.length * 4);
      sel.forEach((r, i) => {
        mesh.setMatrixAt(i, m4.fromArray(matrices, r * 16));
        own.set(data.subarray(r * 4, r * 4 + 4), i * 4);
      });
      geo.setAttribute('iPlant', new THREE.InstancedBufferAttribute(own, 4));
      for (const [key, values, size] of extra || []) {
        const mine = new Float32Array(sel.length * size);
        sel.forEach((r, i) => mine.set(values.subarray(r * size, r * size + size), i * size));
        geo.setAttribute(key, new THREE.InstancedBufferAttribute(mine, size));
      }
      mesh.name = name;
      mesh.layers.set(layer);
      mesh.computeBoundingSphere(); // used to draw near pieces first
      mesh.userData.ranks = sel;
      group.add(mesh);
      built.push(mesh);
      return mesh;
    };
    // The block around a piece's plants (set by boundPieces below). A plant reaches as far as its
    // model, grown by the height slider, plus what the wind and the bank height move it.
    const bound = (piece, sel) => {
      piece.bound = (tall, sway, bank) => {
        let y0 = Infinity;
        let y1 = -Infinity;
        for (const r of sel) {
          const top = (ball.center.y + ball.radius) * sizes[r * 2 + 1] * tall;
          y0 = Math.min(y0, ys[r] - ball.radius * sizes[r * 2 + 1]);
          y1 = Math.max(y1, Math.max(ys[r], 0) * bank + top * (1 + sway));
        }
        piece.block = sightBlock(ctx.eye, (put) => { for (const r of sel) put(xs[r], zs[r], reachOf(r, tall, sway)); }, y0 - 0.3, y1 + 0.3);
      };
      pieces.push(piece);
    };
    const groups = splitBySight(ranks.length, span, each, LEAST).map((g) => g.map((i) => ranks[i]));
    const meshes = groups.map(make);
    if (groups.length === 1) {
      bound(ctx.culler.add(meshes[0], null), groups[0]);
    } else {
      // The uncut list as well: it is drawn, in one call, whenever all of its pieces are in view.
      const whole = make(ranks);
      ctx.culler.addSet(whole, meshes.map((mesh) => ({ mesh, block: null }))).forEach((piece, k) => bound(piece, groups[k]));
      meshes.unshift(whole);
    }
    entries.push({ ...entry, name, meshes });
    return meshes;
  }
  // Splits a list over several model variants.
  const deal = (list, n, rnd) => {
    const out = Array.from({ length: n }, () => []);
    for (const p of list) out[Math.floor(rnd() * n)].push(p);
    return out;
  };

  // Neighbors lean together: a slow field over the ground plus a little of their own.
  function lean(p, rnd, field = 0.1, own = 0.05) {
    p.tx = (noise2(p.x * 0.55 + 3, p.z * 0.55 + 40) - 0.5) * 2 * field + rnd.gauss() * own;
    p.tz = (noise2(p.x * 0.55 + 71, p.z * 0.55 + 9) - 0.5) * 2 * field + rnd.gauss() * own;
    return p;
  }

  // --- Reed belt along the dike ---------------------------------------------------
  const waterline = (x, z) => LAYOUT.dike.xWater + shoreWobble(x, z) * 0.35;
  // The belt at distance d from the waterline into the canal (negative: up the bank), as measured on the photo:
  //   dense  the bed that hugs the dike, a strip a step or two wide: solid at the bank, see-through at its outer edge
  //   loose  single stalks in the open shallows, per square meter: a few beside the bed, fewer the farther out
  //   stray  single reeds that stand in the grass above the bed
  function belt(x, z) {
    const d = waterline(x, z) - x;
    const n = noise2(x * 0.33 + 12, z * 0.21 + 5);
    const n2 = noise2(x * 0.9 + 60, z * 0.75 + 33);
    // Farther along the dike reeds spill up the grass in clumps of a few meters. Near the camera they stay at
    // the foot of the slope, and short grass covers the bank.
    const spill = (smooth(0.4, 0.7, noise2(x * 0.3 + 31, z * 0.5 + 77)) * 2.1 + 0.35 * n2 + 0.9 * noise2(x * 1.7 + 19, z * 0.9 + 4) - 0.3) * smooth(-24, -42, z) - 0.3 * smooth(-34, -20, z);
    // The edge between reeds and grass wanders by a few decimeters from one step to the next, and every few
    // meters a clump of reed climbs a step up the bank. Not beside the camera: reeds on the bank there would
    // stand in the picture as tall as the mills.
    const ahead = smooth(-12, -17, z);
    const land = -0.35 - spill + ahead * ((noise2(z * 0.35 + 5, 3.3) - 0.5) * 0.9 + (noise2(z * 1.1 + 1, 7.7) - 0.5) * 0.5 - 1.2 * smooth(0.55, 0.8, noise2(z * 0.23 + 3, 9.5)));
    const edge = 1.25 + (n - 0.5) * 1.0 + (n2 - 0.5) * 0.6; // where the solid bed ends
    const gaps = 0.3 + 0.7 * smooth(0.2, 0.45, n2);
    // The last half step of the bed toward the grass is broken: turf shows through it in places, and its reeds
    // lean out over the turf (see where the tufts are made).
    const over = 1 - smooth(land - 0.2, land + 0.5, d);
    const dense = smooth(land - 0.35, land + 0.2, d) * (1 - 0.8 * smooth(edge * 0.4, edge + 0.5, d)) * (1 - smooth(edge + 0.6, edge + 1.8, d)) * gaps * (1 - 0.75 * over * smooth(0.4, 0.62, noise2(x * 1.2 + 13, z * 1.1 + 8)));
    // Single stalks: close to the camera they stand far out in the shallows; farther along the canal only beside
    // the bed. Toward the open water at the left they thin out to a few stragglers.
    const D = Math.hypot(x - CAMERA.position[0], z - CAMERA.position[2]);
    const out = d - edge;
    const reach = 2.2 + 6.8 * (1 - smooth(18, 26, D));
    const groups = 0.6 + 0.6 * noise2(x * 0.17 + 40, z * 0.13 + 8) + 0.4 * (n - 0.5);
    // Thickest right beside the bed at the camera's feet, where the photo's stalks close into a mass.
    const beside = 1 + (1 - smooth(13, 21, D)) * Math.exp(-Math.max(0, out) / 1.5);
    const loose = 25 * Math.exp(-Math.max(0, out) / 1.9) * beside * smooth(0, 0.8, out) * (1 - smooth(reach - 1.2, reach, out)) * groups * (1 - smooth(30, 37, bearing(x, z))) * (0.85 + 0.15 * smooth(34, 27, bearing(x, z)));
    const stray = ahead * (1 - smooth(land - 1.3, land - 0.1, d) ** 2) * smooth(land - 1.5, land - 1.2, d) * smooth(0.35, 0.7, noise2(x * 0.8 + 3, z * 0.45 + 91));
    return { d, D, out, dense, loose, stray, over, land };
  }
  // Height of the bed above the water: breast to head high, in uneven waves, and in tufts of a step or two
  // that stand a little above or below their neighbors. Along the canal its top line wanders: taller clumps
  // a few steps long, lower gaps between them. Far along the dike the bed sinks into the grass of the bank
  // instead of running on to a point at the horizon.
  const beltHeight = (x, z) => (1.3 + 0.4 * noise2(x * 0.4 + 7, z * 0.3 + 21) + 0.3 * noise2(x * 1.5 + 41, z * 1.2 + 2) ** 2) * (0.88 + 0.24 * noise2(x * 2.1 + 3, z * 0.9 + 57))
    * (0.74 + 0.32 * noise2(z * 0.3 + 3, 5.5) + 0.2 * noise2(z * 0.08 + 11, 2.5)) * (1 - 0.5 * smooth(-50, -120, z));

  function reedBelt() {
    const rnd = ctx.rng('reed-belt');
    // dense: tufts per square meter in the bed. loose: scale of the single stalks.
    const zones = [
      { name: 'near', z0: -34, z1: -10.5, dense: 9.5, loose: 1 },
      { name: 'mid', z0: -95, z1: -34, dense: 8, loose: 0.6 },
      { name: 'far', z0: -460, z1: -95, dense: 1.4, loose: 0.1 },
      { name: 'side', z0: -10.5, z1: 26, dense: 2.4, loose: 0.7 },
    ];
    const lists = {};
    for (const zone of zones) {
      const tufts = [];
      const loose = [];
      const strays = [];
      const x0 = -13;
      const x1 = -1.2;
      const area = (zone.z1 - zone.z0) * (x1 - x0);
      const peak = Math.max(zone.dense, zone.loose * 30);
      const tries = Math.round(area * peak * OVER);
      for (let i = 0; i < tries; i++) {
        const x = rnd.range(x0, x1);
        const z = rnd.range(zone.z0, zone.z1);
        const u = rnd() * peak;
        const b = belt(x, z);
        const drop = 0.85 * Math.max(0, -ground(x, z)); // tops stay level where the bed drops
        const low = 1 - 0.16 * smooth(-22, -12, z); // shorter toward the camera's feet, where the photo's bed tops lie lower
        if (u < zone.dense * b.dense) {
          // The tallest reeds of a tuft stand about 2.1 m in the model. Shorter up the bank and at the outer edge.
          const s = (Math.min(2, low * beltHeight(x, z)) * (1 - 0.3 * smooth(0.2, 1.2, -b.d) - 0.15 * smooth(-0.3, 1.2, b.out)) + drop) / 2.1;
          const tone = noise2(x * 1.3 + 90, z * 0.9 + 14);
          // One tuft in ten stands a head taller than the rest.
          const tall = rnd() < 0.1 ? rnd.range(1.08, 1.2) : 1;
          // Beside the camera no reed tops 2 m, or it would stand in the picture as tall as the mills.
          const sCap = (2.05 + drop + 1.5 * smooth(12, 18, b.D)) / 2.4;
          // thin: at the outer edge the bed is single reeds with water between them, not a mass.
          const tuft = lean({ x, z, s: Math.min(sCap, s * rnd.range(0.8, 1.1) * tall), yaw: rnd() * 6.283, thin: b.out > -0.45, open: 0.5 + 0.2 * smooth(-0.6, 0.6, b.out), c: rnd.gauss() * 0.25 + (tone - 0.5) * 0.9 + 1.2, g: rnd.range(0.1, 0.6) }, rnd, 0.1, 0.06);
          tuft.tx += b.over * rnd.range(0.05, 0.4);
          tufts.push(tuft);
        } else if (u < zone.dense * b.dense + (zone.loose * b.loose) / STALKS_PER_GROUP) {
          // The tallest tips in the open water end along one line in the picture, as in the photo (about 0.88 of
          // its height): stalks farther from the camera are shorter, and none reaches the horizon. Farther along
          // the canal, beside the bed, they reach its own height. The stalk models stand about 1.9 m with their heads.
          const cap = Math.min(2.2, 2.6 - 0.052 * b.D) + 0.5 * (1 - smooth(0.8, 2.5, b.out)) * smooth(18, 26, b.D);
          if (cap < 0.9) continue;
          // They stand in tight groups of three to eight, a few alone, with open water between the groups. Every
          // stalk has its own root, height and lean: a group is tall or short as a whole, and within it heights
          // still differ, so over the whole scatter they differ by a factor of three and no tips line up. Most
          // stand within a few degrees of upright; one in five leans far over, either way, and crosses its neighbors.
          const count = rnd() < 0.25 ? rnd.int(1, 2) : rnd.int(3, 8);
          const wide = rnd.range(0.15, 0.6);
          const tall = 1 - 0.6 * rnd() ** 1.3;
          for (let k = 0; k < count; k++) {
            const a = rnd() * 6.283;
            const q = wide * Math.sqrt(rnd());
            const h = cap * Math.max(0.33, Math.min(1.08, tall * rnd.range(0.6, 1.12))) + drop;
            const stalk = lean({ x: x + Math.cos(a) * q, z: z + Math.sin(a) * q, s: h / 1.9, yaw: rnd() * 6.283, open: 0.6, c: rnd.gauss() * 0.3 - 0.6, g: rnd.range(0.4, 0.9) }, rnd, 0.04, 0.07);
            if (rnd() < 0.2) {
              stalk.tx += rnd.range(0.2, 0.35) * (rnd() < 0.5 ? -1 : 1);
              stalk.tz += rnd.range(-0.15, 0.15);
            }
            loose.push(stalk);
          }
        } else if (u < zone.dense * 0.4 * b.stray) {
          strays.push(lean({ x, z, s: rnd.range(0.5, 0.9), yaw: rnd() * 6.283, open: 0.6, c: rnd.gauss() * 0.3 - 0.5, g: rnd.range(0, 0.5) }, rnd, 0.1, 0.1));
        }
      }
      lists[zone.name] = { tufts, loose, strays };
    }
    const reed = (o) => reedClump(rnd, o);
    const opt = { density: 'reed', rnd };
    const MAIN = { ...opt, layer: ctx.LAYERS.MAIN_ONLY };
    // The bed next to the bank only shows itself, never its mirror image, from the dike. It is made of many thin,
    // nearly straight reeds, half of them with a small seed head, over broad soft strands that stand for the
    // depth of the stand. Three pieces for its solid part, three with fewer reeds and strands for its see-through edge.
    // Soft, as the photo's bed is, and open to the light from behind: where the bright water or the sky stands
    // behind the tops they glow orange-brown.
    const stand = { uneven: 0.5, glow: 0.75, leafy: 0.4, radius: [0.003, 0.0055], plumeChance: 0.5, blur: 0.3 };
    // With the plume haze switch on (see bedPlumes), a quarter of the solid bed's stalk pieces make way for it.
    const BED = { ...MAIN, share: () => 1 - 0.25 * Math.min(1, look.bedPlumes) };
    const solid = lists.near.tufts.filter((p) => !p.thin);
    const edge = lists.near.tufts.filter((p) => p.thin);
    [
      { reeds: 9, spread: 0.3, vary: 0.16, fan: 0.06 },
      { reeds: 10, spread: 0.4, vary: 0.2, fan: 0.09, leafy: 0.7 },
      { reeds: 9, spread: 0.34, vary: 0.22, fan: 0.12, plumeChance: 0.6 },
    ].forEach((k, i, all) => addMesh(`reed bed near ${i}`, reedStand(rnd, { ...stand, fill: 7, ...k }), solid.filter((_, j) => j % all.length === i), BED));
    [
      { reeds: 5, spread: 0.3, vary: 0.2, fan: 0.07 },
      { reeds: 6, spread: 0.42, vary: 0.26, fan: 0.1, plumeChance: 0.6 },
      { reeds: 4, spread: 0.25, vary: 0.22, fan: 0.13, leafy: 0.7 },
    ].forEach((k, i, all) => addMesh(`reed bed edge ${i}`, reedStand(rnd, { ...stand, fill: 3, ...k }), edge.filter((_, j) => j % all.length === i), MAIN));
    // In the water, cheap stand-ins fill the gaps between the stems with the mirrored bed.
    addMesh('reed bed near mirror', reed({ stems: 2, spread: 0.3, detail: 2, plumeChance: 0.5, plumeSize: 0.8, glow: 0.4 }), lists.near.tufts.map((p) => ({ ...p })), { ...opt, layer: ctx.LAYERS.REFLECTION_ONLY });
    // Out in the water: single thin stalks against the bright water, amber-brown where the light comes through
    // their thin tops and rust red farther down, a little out of focus (the camera is focused on the mill far
    // behind them). Two in three carry a seed head, a soft dark tuft, upright on one and hanging to a side on
    // the next; a few have a leaf. Each piece is one stalk (the list sets how tall each stands and how it
    // leans). Nine different pieces.
    const thin = { stems: 1, spread: 0, detail: 1, radius: [0.005, 0.009], brokenChance: 0, leafy: 0.25, vary: 0.04, glow: 0.6, plumeSize: 0.9, plumeChance: 1, tone: RUSSET, blur: 0.5, upright: true };
    const stalks = [
      {}, { leafy: 1, droop: 0.3 }, { plumeSize: 1.2, droop: 0.6 },
      { plumeSize: 1.4, droop: 0.15 }, { plumeChance: 0, leafy: 1.2 }, { plumeSize: 0.75, droop: 0.8 },
      { plumeSize: 0.6 }, { plumeChance: 0 }, { plumeSize: 1.7, droop: 0.45, detail: 0, leafy: 0.12 },
    ];
    deal(lists.near.loose.concat(lists.side.loose), stalks.length, rnd).forEach((l, i) => addMesh(`reed stalk ${i}`, reed({ ...thin, ...stalks[i] }), l, opt));
    // Single reeds in the grass above the bed, all along the dike ahead (the belt leaves none beside the camera).
    addMesh('reed stray', reed({ ...thin, tone: null, glow: 0.3, upright: false, blur: 0.25, stems: 2, spread: 0.15, plumeChance: 0.7, vary: 0.3, leafy: 1 }), lists.near.strays.concat(lists.mid.strays, lists.far.strays), MAIN);
    // Beyond 60 m only the soft mass of the bed can be seen.
    const isFar = (p) => p.z < -60;
    deal(lists.mid.tufts.filter((p) => !isFar(p)), 2, rnd).forEach((l, i) => addMesh(`reed bed mid ${i}`, reedStand(rnd, { reeds: 6, spread: 0.4, vary: 0.2 + 0.06 * i, fan: 0.08 + 0.05 * i, leafy: 0.3, plumeChance: 0.5, glow: 0.4, uneven: 0.5, radius: [0.005, 0.009] }), l, opt));
    addMesh('reed loose mid', reed({ ...thin, upright: false, blur: 0.2, plumeChance: 0.8, stems: 2, spread: 0.3, vary: 0.2, radius: [0.006, 0.011] }), lists.mid.loose, opt);
    addMesh('reed mass far', reedSheaf(rnd, { strands: 6, spread: 0.7, width: 0.07, segs: 2, fan: 0.2, glow: 0.35, uneven: 0.5 }), lists.far.tufts.concat(lists.far.loose, lists.mid.tufts.filter(isFar)), opt);
    addMesh('reed tuft side', reed({ stems: 4, spread: 0.35, detail: 2, plumeSize: 0.9, glow: 0.4 }), lists.side.tufts, opt);
    bedPlumes(lists.near.tufts, lists.mid.tufts.filter((p) => !isFar(p)));
  }

  // Switch "Reed bed: plume haze and ragged edge". The bed above is fine upright lines with a ruled top and a
  // clean edge against the grass. The photo's bed is a soft mass of seed heads with a ragged edge. Added here,
  // from random numbers of their own so the rest stays as it was: soft seed heads all through the upper bed,
  // standing above its top line in one stretch and below it in the next; clumps of reed out in the grass
  // beside the bed; and tall dark grass that reaches in among the first reeds.
  function bedPlumes(near, mid) {
    const rnd = ctx.rng('reed-bed-plumes');
    const share = () => look.bedPlumes;
    const tint = (x, z) => rnd.gauss() * 0.2 + (noise2(x * 1.3 + 90, z * 0.9 + 14) - 0.5) * 0.9; // the bed's own lighter and darker stretches
    // The heads stay under the tips of the stalks, by a finger in one stretch and by a forearm in the next:
    // the stalks keep standing against the bright water, out of a top line that rises and falls. None in the
    // last broken half step of the bed toward the grass, where turf shows through it.
    const heads = (p) => ({ x: p.x + rnd.gauss() * 0.12, z: p.z + rnd.gauss() * 0.12, s: p.s * (0.78 + 0.24 * noise2(p.z * 0.8 + 31, 6.6)), yaw: rnd() * 6.283, tx: p.tx, tz: p.tz, c: tint(p.x, p.z) + 1.05, g: rnd.range(0.1, 0.6), open: p.open });
    const inBed = (p) => belt(p.x, p.z).over < 0.4;
    const o = { density: 'reed', rnd, layer: ctx.LAYERS.MAIN_ONLY, over: 1.2, share };
    deal(near.filter(inBed).map(heads), 2, rnd).forEach((l, i) => addMesh(`reed bed plumes ${i}`, plumeHaze(rnd, { tufts: 20, spread: 0.4, size: 1.2, from: 0.25 }), l, o));
    addMesh('reed bed plumes mid', plumeHaze(rnd, { tufts: 9, spread: 0.45, size: 1.4, from: 0.3 }), mid.filter(inBed).map(heads), o);
    const clumps = [];
    const bays = [];
    const tries = Math.round(60 * 3 * 14 * 1.5);
    for (let i = 0; i < tries; i++) {
      const z = rnd.range(-70, -11);
      const x = waterline(LAYOUT.dike.xWater, z) + rnd.range(-0.9, 2.1);
      const y = ground(x, z);
      if (y < -0.1) continue;
      const b = belt(x, z);
      const up = b.land - b.d; // meters up the bank from where the bed begins
      // Reed clumps a step or two out in the grass, a few stems each, far apart. Dark grass in bays a few steps
      // long, up to hip high, that covers the feet of the first reeds.
      if (up > 0.5 && up < 1.7 && rnd() < 0.25 * smooth(0.62, 0.75, noise2(x * 1.1 + 51, z * 0.7 + 17))) {
        clumps.push(lean({ x, z, y, s: rnd.range(0.35, 0.6), yaw: rnd() * 6.283, c: tint(x, z) + 0.8, g: rnd.range(0.1, 0.6), open: 0.6 }, rnd, 0.12, 0.1));
      } else if (up > -0.9 && up < 0.4 && rnd() < smooth(0.45, 0.6, noise2(z * 0.45 + 29, 3.1)) * (0.4 + 0.6 * smooth(0.3, 0.6, noise2(x * 1.4 + 7, z * 1.2 + 29)))) {
        bays.push({ x, z, y, s: rnd.range(1.5, 2.9), sy: rnd.range(0.8, 1.15), yaw: rnd() * 6.283, c: rnd.gauss() * 0.3 - 1.0, g: rnd.range(0, 0.5), open: 0.4 });
      }
    }
    addMesh('reed clumps in grass', reedStand(rnd, { reeds: 6, spread: 0.3, vary: 0.25, fan: 0.12, uneven: 0.5, glow: 0.75, leafy: 0.6, radius: [0.003, 0.0055], plumeChance: 0.6, fill: 2, blur: 0.3 }), clumps, o);
    addMesh('grass among reeds', grassTuft(rnd, { blades: 14, spread: 0.18, H: 0.42, halfWidth: 0.008, segs: 2, flex: 0.06, dry: 0.2, arch: 0.5, glow: 0.1, blur: 0.3 }), bays, { ...o, density: 'grass' });
  }

  // --- Mill land: a low, dark, uneven bank ------------------------------------------
  function millLand() {
    const rnd = ctx.rng('mill-land');
    const cam = CAMERA.position;
    const shore = LAYOUT.millShore.map((p) => [...p]);
    shore[0] = [-11.5, -760];
    shore[shore.length - 1] = [-150, -6];
    const near = []; // mounds of old grass and herbs
    const far = [];
    const reeds = []; // the odd clump of dry reed
    const reedsFar = [];
    const turf = []; // the mown yard by the water
    const fringe = []; // dark sedge and grass that hangs over the water along the yard
    const stems = []; // single reeds left standing in it
    const field = []; // the wide stand of dead reed and tall herbs behind the yard, up to the horizon
    // The left of the bank, before and among the bushes, is thick with old reed in the photo.
    const reedyBearing = (x, z) => {
      const a = bearing(x, z);
      return smooth(43, 48, a) * (1 - smooth(61, 64, a));
    };
    // Left of the bushes the reed stands as high as the horizon.
    const highReed = (x, z) => {
      const a = bearing(x, z);
      return smooth(53, 55.5, a) * (1 - smooth(60, 61.5, a));
    };
    // In front of the main mill the yard is mown down to the water. Everything there stays under this height,
    // or its mirror image would cover the bright water.
    const mown = (x, z, d) => {
      const a = bearing(x, z);
      const k = smooth(17, 19, a) * (1 - smooth(42, 46, a)) * smooth(-106, -92, z);
      return 0.13 + 0.045 * Math.max(0, d - 2) + 4 * (1 - k);
    };
    // Right of the main mill the bank is dry and warm brown; in front of it and to the left, dark olive.
    const dry = (x, z) => 1 - smooth(31, 36, bearing(x, z));
    // A white bench stands right of the main mill (photo x 0.4255, y 0.83; the terrain builder places it).
    // Nothing between the camera and the bench may reach into the line of sight to it. True where a plant
    // that stands `tall` meters high is clear of that line, which drops 1.28 m per 100 m from the eye.
    const clearOfBench = (x, z, tall) => {
      const a = bearing(x, z);
      const D = Math.hypot(x - cam[0], z - cam[2]);
      if (a < 30.7 || a > 33.8 || D > 170) return true;
      return ground(x, z) + tall < cam[1] - 0.0128 * D - 0.3;
    };
    const mound = (x, z, s, more) => {
      const D = Math.hypot(x - cam[0], z - cam[2]);
      if (!clearOfBench(x, z, 0.8 * s)) return;
      (D < 95 ? near : far).push({ x, z, s, sy: rnd.range(0.7, 1.35), yaw: rnd() * 6.283, c: 0.4 + rnd.gauss() * 0.4, g: rnd.range(-0.4, 0.8), open: 0.8, ...more });
    };
    for (let i = 0; i + 1 < shore.length; i++) {
      const [ax, az] = shore[i];
      const [bx, bz] = shore[i + 1];
      const len = Math.hypot(bx - ax, bz - az);
      const nx = -(bz - az) / len;
      const nz = (bx - ax) / len;
      const n = Math.round(len * 34 * OVER);
      for (let k = 0; k < n; k++) {
        const t = rnd();
        const off = rnd.range(-7, 7);
        const x = ax + (bx - ax) * t + nx * off;
        const z = az + (bz - az) * t + nz * off;
        const D = Math.hypot(x - cam[0], z - cam[2]);
        if (rnd() > Math.min(1, (42 / D) ** 1.5)) continue; // fewer, relatively wider plants with distance
        const d = millLandDistance(x, z);
        if (d < -0.5 || !offMills(x, z, 6.5)) continue;
        // Humps, dips and low stretches along the bank, a few meters to tens of meters long.
        const hump = noise2(x * 0.13 + 80, z * 0.13 + 14);
        const fine = noise2(x * 0.5 + 8, z * 0.5 + 54);
        const west = smooth(-31, -37, x) * smooth(-55, -40, z); // the overgrown stretch at the left of the photo
        const overgrown = reedyBearing(x, z);
        const reedy = smooth(0.55, 0.72, noise2(x * 0.21 + 5, z * 0.21 + 61) + 0.1 * west + 0.4 * west * overgrown);
        const cap = mown(x, z, d);
        if (cap < 0.5) {
          if (rnd() < 0.05) stems.push(lean({ x, z, s: rnd.range(0.12, 0.45), yaw: rnd() * 6.283, open: 0.7, c: -1.2 }, rnd, 0.1, 0.1));
          // The yard ends in a soft, dark, uneven edge of sedge, a hand to a foot high, not in a line: low enough that
          // its mirror image is a narrow dark line and the water stays bright up to the bank.
          else if (d < 1.5 && rnd() < 0.7 * (0.3 + fine)) fringe.push({ x, z, s: rnd.range(0.4, 0.9) * (0.5 + hump), sy: rnd.range(0.6, 1.4) * (1 - 0.4 * smooth(0.5, 1.5, d)), yaw: rnd() * 6.283, c: -0.5 + 1.0 * dry(x, z) + rnd.gauss() * 0.3, g: rnd.range(-0.5, 0.1), open: 0.7 });
          continue;
        }
        const tone = noise2(x * 0.3 + 50, z * 0.3 + 7);
        // The reed reaches a step inland in one place and ten in the next, so it never forms a strip along the shore.
        const reach = 1 + 6 * hump + 4 * west;
        if (rnd() < (0.6 + 0.4 * overgrown) * reedy * (1 - smooth(reach, reach + 2 + 3 * fine, d)) * (0.25 + 0.75 * smooth(0.4, 1, d))) {
          const high = highReed(x, z) * west;
          const s = (0.2 + 0.3 * fine + 0.3 * hump + 0.2 * west + 0.15 * west * overgrown + 0.16 * high * smooth(0, 2, d)) * rnd.range(0.6, 1.15);
          if (!clearOfBench(x, z, 2 * s)) continue;
          // Old reed against the light: dull dark brown, darkest among the bushes at the left, nowhere pale.
          (D < 95 ? reeds : reedsFar).push(lean({ x, z, s, yaw: rnd() * 6.283, c: rnd.gauss() * 0.2 + (tone - 0.5) * 0.6 - 0.7 - 0.5 * overgrown + 0.1 * dry(x, z), g: rnd.range(-0.3, 0.2) - 0.6 * (1 - dry(x, z)), open: 0.8 }, rnd, 0.14, 0.09));
          continue;
        }
        const wet = smooth(-0.5, 1.4, d); // lowest at the water's edge
        const s = (0.45 + 1.5 * hump * hump + 0.5 * fine * hump + 0.35 * west) * (0.55 + 0.45 * wet) * (1 + 0.5 * smooth(90, 300, D));
        if (rnd() < 0.55 + 0.6 * fine) mound(x, z, s, { g: (fine - 0.65) * 1.2 + rnd.gauss() * 0.15 + 0.8 * dry(x, z), c: (tone - 0.5) * 2 + (fine - 0.5) * 0.8 + 1.5 + 0.4 * dry(x, z) + rnd.gauss() * 0.2 });
      }
    }
    // The mown yard itself: low turf in patches of green and brown.
    for (let i = 0; i < 3000 * OVER; i++) {
      const a = rnd.range(16, 46) * DEG;
      const D = 44 * Math.pow(2.6, rnd());
      const x = -Math.sin(a) * D;
      const z = -Math.cos(a) * D;
      const d = millLandDistance(x, z);
      const cap = mown(x, z, d);
      if (d < 0.1 || cap > 0.85 || !offMills(x, z, 6.5)) continue;
      const patch = noise2(x * 0.22 + 41, z * 0.16 + 8);
      const fine = noise2(x * 0.7 + 8, z * 0.5 + 54);
      if (rnd() > 0.45 + fine) continue;
      turf.push({ x, z, s: rnd.range(0.8, 1.5), sy: Math.min(2.4, (cap / 0.17) * (0.35 + 0.9 * fine)), yaw: rnd() * 6.283, c: (patch - 0.5) * 1.2 + (fine - 0.5) * 0.5 + rnd.gauss() * 0.1 + 1.1 + 0.8 * dry(x, z), g: (patch - 0.5) * 0.8, open: 0.8 });
    }
    // The feet of the mills stand in low rough grass: each mill shows down to the ground.
    MILLS.forEach((m, k) => {
      const n = Math.round((k === 0 ? 90 : 60) * OVER);
      for (let i = 0; i < n; i++) {
        const a = rnd() * 6.283;
        const r = rnd.range(5.4, 9.5);
        const tall = noise2(Math.cos(a) * 2.2 + 20 + k * 9, Math.sin(a) * 2.2 + 20);
        mound(m.x + Math.cos(a) * r, m.z + Math.sin(a) * r, (0.35 + 0.5 * tall * tall) * (k === 0 ? 0.6 : 1.1), { c: (tall - 0.5) * 1.2 - 0.4 + rnd.gauss() * 0.2, g: rnd.range(-0.4, 0.2) });
      }
    });
    // Rough meadow behind the bank, spread evenly over the picture rather than over the ground.
    const n = Math.round(1500 * OVER);
    for (let i = 0; i < n; i++) {
      const az = rnd.range(2, 100) * DEG;
      const D = 34 * Math.pow(500 / 34, Math.pow(rnd(), 1.15));
      const x = -Math.sin(az) * D;
      const z = -Math.cos(az) * D;
      if (millLandDistance(x, z) < 5 || !offMills(x, z)) continue;
      const patch = noise2(x * 0.055 + 2, z * 0.055 + 90);
      if (rnd() > 0.15 + 1.1 * smooth(0.3, 0.65, patch)) continue;
      mound(x, z, Math.min(mown(x, z, 12) * 1.6, 0.5 + 0.9 * patch) * rnd.range(0.7, 1.3) * (1 + 0.5 * smooth(90, 300, D)), { g: rnd.range(0.4, 1), c: (noise2(x * 0.12 + 33, z * 0.12) - 0.5) * 1 + 0.8 + rnd.gauss() * 0.2 });
    }
    const fields = Math.round(3000 * OVER);
    for (let i = 0; i < fields; i++) {
      const a = rnd.range(11, 58) * DEG;
      const D = 80 * Math.pow(3.3, Math.pow(rnd(), 1.25));
      const x = -Math.sin(a) * D;
      const z = -Math.cos(a) * D;
      if (millLandDistance(x, z) < 3 || !offMills(x, z, 9)) continue;
      // It grows in patches 5 to 30 m across, thick and tall in one, thin and low or gone in the next, and
      // starts behind the yard in tongues and bays: nowhere do plants stand in a line at one depth.
      const patch = noise2(x * 0.045 + 12, z * 0.045 + 40);
      const own = noise2(x * 0.16 + 2, z * 0.16 + 81);
      const front = 104 + 44 * (patch - 0.5) + 16 * (own - 0.5);
      if (rnd() > smooth(front - 9, front + 12, D) * (0.2 + 0.9 * smooth(0.25, 0.6, 0.6 * own + 0.4 * noise2(x * 0.09 + 5, z * 0.09 + 70)))) continue;
      const high = smooth(0.2, 0.8, noise2(x * 0.09 + 12, z * 0.05 + 40));
      // Ankle to waist high, so the horizon and its far trees show over it on both sides of the main mill.
      const s = (0.12 + 0.34 * high * (0.4 + patch) + 0.3 * own) * rnd.range(0.6, 1.2);
      if (!clearOfBench(x, z, 2 * s)) continue;
      // Dull brown against the light, a shade darker in the hollows and left of the mill, a shade lighter in the
      // haze toward the horizon, and nowhere pale.
      field.push(lean({ x, z, s, yaw: rnd() * 6.283, c: (own - 0.5) * 0.9 + (patch - 0.5) * 0.9 + rnd.gauss() * 0.12 + 0.75 + 0.35 * smooth(130, 210, D) - 0.6 * smooth(36, 46, a / DEG), g: rnd.range(0.2, 0.9) - 0.9 * smooth(0.7, 1, high), open: 0.8 }, rnd, 0.1, 0.06));
    }
    // The basin shore left of the main mill: a dense stand of old reed, taller than a man, from the bank out
    // into the shallows. It hides the bank and its waterline, its top is the skyline under the bushes, and
    // its mirror image is what darkens the water at the left of the photo.
    const stand = [];
    const tries = Math.round(3400 * OVER);
    for (let i = 0; i < tries; i++) {
      const a = rnd.range(38, 78);
      const D = 38 + 34 * Math.sqrt(rnd());
      const x = -Math.sin(a * DEG) * D;
      const z = -Math.cos(a * DEG) * D;
      const d = millLandDistance(x, z);
      if (d > 3.4 || d < -6.5) continue;
      const patch = noise2(x * 0.28 + 14, z * 0.28 + 66);
      // Thickest at the water's edge; ragged toward the open water; it ends where the mown yard begins.
      const k = smooth(38, 41, a) * (1 - smooth(72, 78, a)) * smooth(-6.5 + 2.5 * patch, -3.5 + 2 * patch, d) * (1 - 0.6 * smooth(1.5, 3.4, d));
      if (rnd() > k) continue;
      // Tops 2 to 2.4 m above the water, in slow waves; lower toward the mill.
      const bushes = smooth(44.5, 46.5, a) * (1 - smooth(53.5, 55.5, a)); // there the bushes show over it
      // Clumps a step or two wide stand a hand or two above or below their neighbors and differ in tone. Left of
      // the bushes the stand is a shade lighter and warmer.
      const clump = noise2(x * 1.1 + 3, z * 1.1 + 47);
      const top = (1.5 + 0.55 * smooth(42, 47, a)) * (0.94 + 0.24 * patch) * (0.84 + 0.34 * clump) * (1 - 0.32 * bushes) * rnd.range(0.85, 1.08);
      // Rooted at the waterline, not on the bed below it: the dark foot of the stand and its mirror image then
      // meet in one murky band that hides the water's edge.
      const y = Math.max(ground(x, z), -0.1);
      stand.push(lean({ x, z, y, s: (top - y) / 2.0, yaw: rnd() * 6.283, c: rnd.gauss() * 0.3 + (patch - 0.5) * 0.8 + (clump - 0.5) * 0.7 - 0.2 + 0.3 * smooth(47, 41, a) + 0.7 * smooth(51, 56, a) - 0.4 * bushes, g: rnd.range(-0.5, 0.1), open: 0.45 }, rnd, 0.1, 0.06));
    }
    // Switch "Left bank reeds: soft mass". The same stand as a mass (see reedMass): every piece faces the
    // camera, neighbors hardly differ in tone (the tone changes over a few steps instead), and the top line
    // sits a third lower in stretches of several meters. Its random numbers are its own.
    const rndMass = ctx.rng('left-reed-mass');
    const mass = stand.map((p) => {
      const a = bearing(p.x, p.z);
      const low = 1 - 0.38 * smooth(0.4, 0.7, noise2(p.x * 0.17 + 90, p.z * 0.17 + 12)) - 0.16 * noise2(p.x * 0.6 + 7, p.z * 0.6 + 33);
      const patch = noise2(p.x * 0.28 + 14, p.z * 0.28 + 66);
      const clump = noise2(p.x * 1.1 + 3, p.z * 1.1 + 47);
      const bushes = smooth(44.5, 46.5, a) * (1 - smooth(53.5, 55.5, a));
      return { x: p.x, z: p.z, y: p.y, s: p.s * low * 1.1, yaw: a * DEG, tx: p.tx, tz: p.tz, c: rndMass.gauss() * 0.06 + (patch - 0.5) * 1.1 + (clump - 0.5) * 0.7 - 0.3 + 0.3 * smooth(47, 41, a) + 0.7 * smooth(51, 56, a) - 0.8 * bushes, g: rndMass.range(0.2, 0.5), open: 0.45 };
    });
    const grass = { density: 'grass', rnd };
    const shape = { R: 0.6, H: 0.28, tones: 'scrub', flex: 0.08, glow: 0.2 };
    const kinds = [
      { blades: 16, bladeLength: 0.5, halfWidth: 0.014, upright: 0.8, dry: 0.3 },
      { blades: 18, bladeLength: 0.36, halfWidth: 0.02, upright: 0.4, dry: 0.12 },
      { blades: 12, bladeLength: 0.7, halfWidth: 0.012, upright: 1, dry: 0.4 },
    ];
    deal(near, 3, rnd).forEach((l, i) => addMesh(`bank growth ${i}`, hummock(rnd, { ...shape, ...kinds[i], sides: 7, rings: 2, segs: 2 }), l, grass));
    // The yard is green in front of the mill and withered brown to the right of it.
    const isDry = turf.map((p) => rnd() < dry(p.x, p.z));
    ['scrub', 'withered'].forEach((tones, i) => addMesh(`yard turf ${tones}`, hummock(rnd, { ...shape, tones, H: 0.07, blades: 12, bladeLength: 0.12, halfWidth: 0.016, upright: 0.3, dry: 0.3, sides: 6, rings: 1, segs: 1 }), turf.filter((_, j) => isDry[j] === (i === 1)), grass));
    addMesh('bank growth far', hummock(rnd, { ...shape, tones: 'murky', blades: 9, bladeLength: 0.5, halfWidth: 0.05, upright: 0.8, dry: 0.2, sides: 6, rings: 1, segs: 1 }), far, grass);
    const fringeDry = fringe.map((p) => rnd() < dry(p.x, p.z));
    ['scrub', 'withered'].forEach((tones, i) => addMesh(`yard fringe ${tones}`, hummock(rnd, { ...shape, tones, R: 0.4, H: 0.16, blades: 16, bladeLength: 0.55, halfWidth: 0.014, upright: 0.85, dry: 0.15, glow: 0.15, sides: 6, rings: 1, segs: 2 }), fringe.filter((_, j) => fringeDry[j] === (i === 1)), grass));
    const reed = { density: 'reed', rnd };
    const old = { segs: 2, tone: DEAD };
    [
      { strands: 13, spread: 0.6, width: 0.08, vary: 0.3, fan: 0.18, uneven: 0.4 },
      { strands: 12, spread: 0.8, width: 0.1, vary: 0.4, fan: 0.26, uneven: 0.4 },
    ].forEach((k, i) => addMesh(`bank reed ${i}`, reedSheaf(rnd, { ...old, glow: 0.18, ...k }), reeds.filter((_, j) => j % 2 === i), reed));
    addMesh('bank reed stems', reedClump(rnd, { stems: 1, spread: 0, detail: 1, leafy: 0.4, plumeChance: 0.4, plumeSize: 0.7, glow: 0.3 }), stems, reed);
    [
      { strands: 11, spread: 0.7, width: 0.055, vary: 0.2, fan: 0.1 },
      { strands: 10, spread: 0.85, width: 0.065, vary: 0.26, fan: 0.16 },
    ].forEach((k, i) => addMesh(`reed stand left ${i}`, reedSheaf(rnd, { segs: 2, tone: TAN, glow: 0.3, uneven: 0.5, foot: 0.65, tips: 3, blur: 0.2, ...k }), stand.filter((_, j) => j % 2 === i), { ...reed, share: () => 1 - look.leftMass }));
    [
      { strands: 8, spread: 0.7, width: 0.15, fan: 0.16 },
      { strands: 7, spread: 0.85, width: 0.18, fan: 0.24 },
    ].forEach((k, i) => addMesh(`reed mass left ${i}`, reedMass(rndMass, { tone: TAN, glow: 0.3, foot: 0.5, ...k }), mass.filter((_, j) => j % 2 === i), { density: 'reed', rnd: rndMass, share: () => look.leftMass }));
    // Many broad soft strands, close in tone and dull, nearly as dark at the foot as at the top, that overlap
    // into one murky brown strip: no strand shows as a shape or as a pale speck. The mirror image of the bank in front covers that of the field, so the
    // field is left out of the water.
    [
      { strands: 13, spread: 2.2, width: 0.33, vary: 0.3, fan: 0.16 },
      { strands: 13, spread: 2.8, width: 0.4, vary: 0.36, fan: 0.22 },
    ].forEach((k, i) => addMesh(`reed field ${i}`, reedSheaf(rnd, { ...old, tone: RUSSET, glow: 0.05, uneven: 0.1, foot: 1, ...k }), field.filter((_, j) => j % 2 === i), { ...reed, layer: ctx.LAYERS.MAIN_ONLY }));
    addMesh('bank reed far', reedSheaf(rnd, { ...old, glow: 0.18, strands: 6, spread: 0.8, width: 0.08, vary: 0.3, fan: 0.2 }), reedsFar, reed);
  }

  // --- Dike and field grass ------------------------------------------------------------
  function dikeGrass() {
    const rnd = ctx.rng('dike-grass');
    const MAIN = { density: 'grass', rnd, layer: ctx.LAYERS.MAIN_ONLY };
    const short = [];
    const clumps = []; // tussocks of all sizes that stand in the turf
    const mid = [];
    const side = [];
    // Slow change of tone across the dike: a little lighter beside the path, darker down the slope to the reeds.
    const tone = (lit, shade) => 0.5 * lit - 0.85 * shade - 0.6;
    // The reeds shade the slope and the first step of the crest: a soft dark zone in which reeds and grass
    // merge, and whose edge wanders along the dike instead of following the foot of the bed.
    const shadeAt = (x, z) => 1 - smooth(-2.2, 0, x + 0.7 - (noise2(z * 0.3 + 14, 2.7) - 0.5) * 1.2 - (noise2(z * 1.1 + 5, 8.1) - 0.5) * 0.5);
    // At the camera's feet the grass is seen from steeper above, into its dark hollows: darker than farther
    // along the dike, and green, with none of the yellow of the lit tips.
    const nearAt = (z) => smooth(-19, -13, z);
    // The turf is combed by the wind, a little differently from patch to patch.
    const downwind = Math.atan2(-ctx.uniforms.uWindDir.value.y, ctx.uniforms.uWindDir.value.x);
    const put = (z0, z1, perM2, far, sink) => {
      const n = Math.round((z1 - z0) * 12.2 * perM2 * OVER);
      for (let i = 0; i < n; i++) {
        const x = rnd.range(-3.9, 8.3);
        const z = rnd.range(z0, z1);
        const y = ground(x, z);
        // Rough growth steps down into the wet edge of the reeds.
        if (y < (x < 0 ? -0.24 : 0.02)) continue;
        const track = pathMask(x, z);
        if (track > 0.12 && !(track < 0.55 && rnd() < 0.25)) continue;
        const p = noise2(x * 0.8 + 17, z * 0.45 + 70);
        // Longer toward the water on both sides, short on the crest and between the tracks.
        const rough = Math.max(1 - smooth(-2.9, -1.3, x), smooth(5.0, 7.4, x) * 0.85);
        const shade = shadeAt(x, z);
        const between = x > -0.3 && x < 2.7;
        // The strip beside the path is the lightest; the turf darkens toward the reeds.
        const lit = smooth(-1.6, -0.2, x) * (1 - smooth(3.4, 4.6, x));
        const item = {
          // The cushions overlap into one cover over the ground; beside the bare tracks they sit lower, so their rims do not show.
          x, z, y: y + 0.01 - 0.04 * Math.min(1, 4 * Math.max(track, pathMask(x - 0.45, z), pathMask(x + 0.45, z))),
          yaw: downwind + (noise2(x * 0.5 + 9, z * 0.3 + 41) - 0.5) * 2.4 + rnd.gauss() * 0.8,
          // The lighter and darker patches come from the plant shader. Here only the slow change across the dike.
          c: tone(lit, shade) + 0.2 - 0.3 * nearAt(z),
          g: 0.3 * lit + 0.1 - 0.6 * nearAt(z), open: 0.6 + 0.4 * lit,
        };
        // Turf follows the slope of the bank.
        item.tx = Math.atan((ground(x - 0.2, z) - ground(x + 0.2, z)) / 0.4);
        item.tz = Math.atan((ground(x, z - 0.2) - ground(x, z + 0.2)) / 0.4);
        const h = (0.75 + 0.5 * p + rough * 0.4) * (between || track > 0.12 ? 0.6 : 1) * rnd.range(0.8, 1.2);
        item.s = far ? h * 1.15 : h;
        // Low on the ditch bank, so the water shows over it from the path.
        item.sy = 1 - 0.55 * smooth(5.4, 7, x);
        sink.push(item);
      }
    };
    put(-34, -9.5, 4.6, false, short);
    put(-160, -34, 2.3, true, mid);
    put(-9.5, 14, 1.6, true, side);
    // Tussocks: rough clumps from a hand to a forearm wide, crowded in one place and sparse in the next, lighter
    // and yellower on top than the dark turf between them. They are what mottles the dike: lumps that stand up,
    // so they stay round-ish from eye height and shrink with distance. None on the bare tracks, small ones
    // between them, the largest where the bank runs down to the reeds and to the ditch.
    const tries = Math.round(50.5 * 12.2 * 7.5 * OVER);
    for (let i = 0; i < tries; i++) {
      const x = rnd.range(-3.9, 8.3);
      const z = rnd.range(-60, -9.5);
      const y = ground(x, z);
      if (y < (x < 0 ? -0.1 : 0.05) || Math.max(pathMask(x, z), pathMask(x - 0.15, z), pathMask(x + 0.15, z)) > 0.1) continue;
      const between = x > -0.3 && x < 2.7;
      const crowd = smooth(0.25, 0.7, noise2(x * 0.9 + 44, z * 0.6 + 3)) * (0.4 + 0.6 * smooth(0.3, 0.6, noise2(x * 2.6 + 7, z * 1.9 + 60)));
      if (rnd() > (between ? 0.3 : 0.15 + 0.85 * crowd) * smooth(-62, -30, z)) continue;
      const rough = Math.max(1 - smooth(-2.9, -1.3, x), smooth(5.0, 7.4, x) * 0.85);
      const shade = shadeAt(x, z);
      const lit = smooth(-1.6, -0.2, x) * (1 - smooth(3.4, 4.6, x));
      // Most are lighter than the turf they stand in. Three in ten are dark, smaller and steeper: the shaded
      // hollows between them.
      const dark = rnd() < 0.3;
      clumps.push({
        x, z, y: y - 0.01,
        s: (0.55 + 1.0 * rnd() ** 2.2) * (between ? 0.55 : 0.8 + 0.45 * rough) * (1 + 0.5 * smooth(-30, -60, z)) * (dark ? 0.7 : 1),
        sy: rnd.range(0.7, 1.3) * (1 - 0.4 * smooth(5.4, 7, x)) * (dark ? 1.5 : 1), yaw: rnd() * 6.283,
        c: tone(lit, shade) + (dark ? -0.7 + rnd.gauss() * 0.3 : 1.35 + rnd.gauss() * 0.8) - 0.3 * nearAt(z),
        g: rnd.range(0.2, 0.8) - 0.8 * nearAt(z), open: 0.6 + 0.4 * lit,
      });
    }
    // Cushions wide enough to leave no ground bare between them, wherever the tufts happen to fall, with soft
    // rims that blend into each other. Over them broad soft blades a hand long, which take their tone from the ground in
    // clumps (see the plant shader): from the path the turf is a soft clumpy cover, not strokes. The odd blade is
    // dull straw.
    [
      { blades: 16, tall: 0, comb: 0.5 },
      { blades: 15, tall: 0.08, comb: 0.4 },
    ].forEach((k, i, all) => addMesh(`turf ${i}`, sward(rnd, { R: 0.65, bladeLength: 0.11, halfWidth: 0.02, sides: 7, tipGlow: 0.4, floor: 0.95, dry: 0.05, blur: 0.3, rim: 0.6, green: 1.15, ...k }), short.filter((_, j) => j % all.length === i), MAIN));
    [
      { R: 0.13, H: 0.09, blades: 12, bladeLength: 0.1, halfWidth: 0.008 },
      { R: 0.18, H: 0.12, blades: 13, bladeLength: 0.12, halfWidth: 0.009, dry: 0.12 },
      { R: 0.25, H: 0.09, blades: 13, bladeLength: 0.08, halfWidth: 0.01 },
      { R: 0.1, H: 0.1, blades: 11, bladeLength: 0.14, halfWidth: 0.008, dry: 0.16 },
    ].forEach((k, i, all) => addMesh(`tussock ${i}`, tussock(rnd, k), clumps.filter((_, j) => j % all.length === i), MAIN));
    // Where the turf meets the reeds: knee-high tufts of rough grass in the shadow of the bed, nearly black and
    // soft, thick in one place and missing in the next, that run in among the reed stems, so the two never
    // meet along a line.
    const verge = [];
    const vergeTries = Math.round(85 * 2.6 * 7 * OVER);
    for (let i = 0; i < vergeTries; i++) {
      const z = rnd.range(-95, -10);
      const x = waterline(LAYOUT.dike.xWater, z) + rnd.range(-0.9, 1.7);
      const y = ground(x, z);
      if (y < -0.12) continue;
      const crowd = noise2(x * 0.7 + 23, z * 0.38 + 51);
      if (rnd() > smooth(0.3, 0.65, crowd) * (1 - smooth(0.9, 1.7, x - waterline(x, z)))) continue;
      verge.push({ x, z, y, s: rnd.range(0.9, 1.8) * (0.6 + 0.8 * crowd), sy: rnd.range(0.7, 1.2), yaw: rnd() * 6.283, c: rnd.gauss() * 0.4 - 0.7, g: rnd.range(0, 0.6), open: 0.5 });
    }
    addMesh('verge tufts', grassTuft(rnd, { blades: 14, spread: 0.16, H: 0.42, halfWidth: 0.008, segs: 2, flex: 0.06, dry: 0.25, arch: 0.5, glow: 0.1, blur: 0.3 }), verge, MAIN);
    addMesh('turf mid', sward(rnd, { R: 0.85, blades: 4, bladeLength: 0.22, halfWidth: 0.03, sides: 5, tall: 0.2, tipGlow: 0.4 }), mid, MAIN);
    addMesh('grass side', grassTuft(rnd, { blades: 12, spread: 0.2, H: 0.2, halfWidth: 0.0045, segs: 2, flex: 0.05, dry: 0.15, arch: 0.7 }), side, MAIN);

    // Field east of the ditch and its bank.
    const field = [];
    const n = Math.round(1500 * OVER);
    for (let i = 0; i < n; i++) {
      const D = 18 * Math.pow(420 / 18, Math.pow(rnd(), 1.2));
      const az = rnd.range(-75, -1.5) * DEG;
      const bank = rnd() < 0.3;
      const z = -Math.cos(az) * D;
      const x = bank ? LAYOUT.ditchRight.xFar + rnd.range(-0.3, 1.2) : -Math.sin(az) * D;
      const y = ground(x, z);
      if (x < 16 || y < 0.02) continue;
      const p = noise2(x * 0.05 + 9, z * 0.05 + 3);
      field.push({ x, z, y, s: (bank ? 0.8 : 0.4 + 0.6 * p) * rnd.range(0.7, 1.3), yaw: rnd() * 6.283, c: rnd.gauss() * 0.4, open: 0.7 });
    }
    addMesh('field grass', grassTuft(rnd, { blades: 8, spread: 0.6, H: 0.5, halfWidth: 0.012, segs: 1, flex: 0.06, dry: 0.3, arch: 0.4 }), field, MAIN);
  }

  // --- Shrubs and the tree -----------------------------------------------------------------
  // Measured on the photo as (pixel column, distance), so each bush lands where the photo has one.
  function shrubs() {
    const rnd = ctx.rng('shrubs');
    const more = ctx.rng('more shrubs'); // for what the Bushes slider adds, so the first ones stay as they are
    const at = (px, D) => {
      const a = CAMERA.yawDeg * DEG + Math.atan((1376 - px) / 2023);
      return { x: -Math.sin(a) * D, z: -Math.cos(a) * D };
    };
    const item = (px, D, s, sy = 1) => ({ ...at(px, D), s, sy, yaw: rnd() * 6.283, c: rnd.range(0.6, 1.4), g: rnd.range(-0.4, 0.2), open: 0.9 });
    // Model height 4.6 m: a solid leafy body up to 2.7 m (about the horizon line), its foot behind the reed
    // stand, and a fan of forking twigs above it, thick with leaf.
    // A ragged hedge on top of the bank. Order matters: the slider draws the first ones first.
    const bank = [
      item(385, 51.5, 1.12), item(470, 53.5, 0.95), item(590, 51.5, 0.98), item(655, 53, 0.72), item(8, 57, 1), item(530, 52, 0.85),
      item(430, 50.5, 0.8, 1.1), item(560, 50.5, 0.78), item(626, 50.5, 0.8, 1.1), item(-50, 56, 0.95), item(500, 50.5, 0.72), item(352, 52.5, 0.7),
      item(410, 54.5, 0.98), item(545, 55, 0.92), item(-160, 56, 1), item(605, 54.5, 0.85), item(450, 50.6, 0.6, 0.8), item(610, 50, 0.5, 0.8),
      item(480, 50.4, 0.6, 0.8), item(345, 52, 0.5, 0.8),
    ];
    const kinds = [
      { R: 1.9, body: 0.56, stems: 7, whips: 40 },
      { R: 2.3, body: 0.53, stems: 8, whips: 48 },
      { R: 1.7, body: 0.56, stems: 6, whips: 36 },
      { R: 2.1, body: 0.5, stems: 7, whips: 42 },
    ].map((k) => shrubGeo({ H: 4.6, leaves: 1250, leafSize: 0.1, brown: 0.15, ...k }));
    const o = { density: 'shrub', rnd, keepOrder: true, over: MOST_BUSH };
    // The lists above and below hold the bushes up to an amount of 1.2. What the slider adds after that is
    // smaller bushes that fill in beside them, on land, clear of the mills, and nowhere lower than the one they stand by.
    const grown = (list, apart) => {
      const all = [...list];
      for (let i = 0; all.length < Math.round((list.length * MOST_BUSH) / 1.2); i++) {
        const by = list[i % list.length];
        let { x, z } = by;
        for (let tries = 0; tries < 12; tries++) {
          const a = more() * 6.283;
          const d = apart * by.s * more.range(0.5, 1.3);
          const [px, pz] = [by.x + Math.cos(a) * d, by.z + Math.sin(a) * d];
          if (!offMills(px, pz, 7) || ground(px, pz) < Math.max(0.15, ground(by.x, by.z) - 0.5)) continue;
          [x, z] = [px, pz];
          break;
        }
        all.push({ ...by, x, z, s: by.s * more.range(0.55, 0.9), yaw: more() * 6.283, c: by.c + more.range(-0.3, 0.3), g: by.g + more.range(-0.1, 0.1) });
      }
      return all;
    };
    kinds.forEach((g, i) => addMesh(`shrub ${i}`, g.geometry, grown(bank.filter((_, k) => k % 4 === i), 2.4), { ...o, leaves: g }));
    const small = shrubGeo({ H: 5.2, R: 1.9, stems: 15, leaves: 2700, whips: 0, leafSize: 0.14, body: 1, tree: true });
    addMesh('small tree', small.geometry, [item(832, 109, 1), item(812, 113, 0.7)].map((p) => ({ ...p, c: 1.1, g: 0.8 })), { ...o, leaves: small, over: 1 });

    // The wide bush in front of the second mill: several bushes of unequal height grown into one murky
    // olive-brown mass with an uneven top and a short fringe of twigs.
    const thicket = [
      [1600, 90, 1.1, 1.12], [1572, 92, 0.95, 0.82], [1628, 93, 0.9, 0.92], [1552, 95, 0.55, 1.2], [1650, 96, 0.5], [1612, 86.5, 0.7, 0.8], [1585, 87, 0.55],
    ].map((p) => ({ ...item(...p), c: rnd.range(1.1, 1.7), g: rnd.range(0.6, 1), open: 0.95 }));
    const soft = [
      { R: 2.6, body: 0.74, whips: 44 },
      { R: 2.2, body: 0.68, whips: 40 },
    ].map((k) => shrubGeo({ H: 4.2, stems: 5, leaves: 900, leafSize: 0.13, detail: 1, brown: 0.4, ...k }));
    soft.forEach((g, i) => addMesh(`thicket ${i}`, g.geometry, grown(thicket.filter((_, k) => k % 2 === i), 2.4), { ...o, leaves: g }));

    // Rounded bushes of all sizes along the canal and around the feet of the farther mills.
    const lumps = [];
    const lump = (x, z, s) => lumps.push({ x, z, s, sy: rnd.range(0.6, 1.1), yaw: rnd() * 6.283, c: rnd.range(-0.1, 1.1), g: rnd.range(0.2, 0.9), open: 0.85 });
    MILLS.forEach((m, k) => {
      if (k === 0) return;
      // Low bushes of all sizes beside each mill, none high enough to hide its foot.
      for (let i = 0; i < 8; i++) {
        const a = rnd.range(-0.4, Math.PI + 0.6); // on the side of the camera
        const r = rnd.range(7, 14);
        lump(m.x + Math.cos(a) * r, m.z + Math.sin(a) * r, (0.3 + 0.55 * rnd() ** 1.5) * (1 + k * 0.15));
      }
    });
    for (let i = 0; i < 46; i++) {
      const z = -118 * Math.pow(6, rnd());
      const x = -30.5 - 24 * rnd() ** 1.7;
      if (offMills(x, z, 9)) lump(x, z, (0.22 + 0.85 * rnd() ** 2.2) * (1 - z / 1100));
    }
    for (const px of [1110, 1190, 1300, 1330, 1445, 1500]) {
      const p = at(px + rnd.range(-15, 15), rnd.range(118, 170));
      lump(p.x, p.z, rnd.range(0.45, 0.85));
    }
    const round = [
      { R: 2.6, body: 0.85, whips: 9 },
      { R: 1.9, body: 0.78, whips: 12 },
      { R: 3.4, body: 0.68, whips: 8 },
    ].map((k) => shrubGeo({ H: 3.6, stems: 4, leaves: 260, leafSize: 0.24, detail: 1, ...k }));
    round.forEach((g, i) => addMesh(`bush ${i}`, g.geometry, grown(lumps.filter((_, k) => k % 3 === i), 3.5), { ...o, leaves: g }));

    function shrubGeo(opts) {
      const g = shrub(rnd, { ...opts, leaves: Math.round(opts.leaves * 1.6), extra: { leaves: Math.round(opts.leaves * (MOST_BUSH - 1.6)), rnd: more } });
      g.leafIndexCount = g.geometry.index.count - g.branchIndexCount;
      g.over = MOST_BUSH;
      return g;
    }
  }

  reedBelt();
  millLand();
  dikeGrass();
  shrubs();
  scene.add(group);

  // --- Plants by distance -------------------------------------------------------------------
  // See vegetation/lod.js. `lod` holds the Quality tab's settings: whether plants get simpler with
  // distance at all; for reeds, grass and bushes the distance from which a plant is drawn simpler
  // and the distance from which it joins a clump picture; how much sooner both happen in the mirror
  // image; and how many plants make a clump. Distances count from the photo's viewpoint.
  let quality = ctx.quality;
  // Grass and bushes start at the level's amounts (QUALITY.plants) and follow a change of level.
  const density = { reed: 1, grass: quality.plants?.grass ?? 1, shrub: quality.plants?.shrub ?? 1 };
  // How much of a bush's model is drawn: its branches and, by the amount of plants, a part of its leaves.
  const leafRange = (leaves, share = 1) => {
    const q = 0.45 + 0.55 * quality.vegetation;
    const part = Math.min(1, (Math.min(MOST_BUSH, density.shrub) / leaves.over) * q) * share;
    return leaves.branchIndexCount + Math.floor((leaves.leafIndexCount * part) / 6) * 6;
  };
  // How many of a kind's plants are drawn, from the front of its list, by the density sliders and the quality level.
  const countOf = (e) => {
    const want = density[e.density];
    // Fewer bushes and thinner foliage together, so the slider has no steps.
    if (e.leaves) return Math.min(e.total, Math.ceil((e.total / e.over) * Math.min(1, want * 1.6) * (want > 1 ? want : 1)));
    return Math.min(e.total, Math.round((e.total / e.over) * want * quality.vegetation * (e.share ? e.share() : 1)));
  };
  const cloneLod = (l) => ({ on: !!l?.on, reed: [...(l?.reed || [40, 70])], grass: [...(l?.grass || [25, 50])], shrub: [...(l?.shrub || [40, 120])], mirror: l?.mirror || 1, clump: l?.clump || 5 });
  let lod = cloneLod(ctx.quality.lod);
  const baker = createClumpBaker(ctx, clumpUniforms);
  const card = clumpCard(THREE);
  const eyeAt = { x: ctx.eye.x, y: CAMERA.position[1], z: ctx.eye.z };
  const VARIANTS = 3; // different pictures a kind of plant gets, and each is used mirrored as well
  const OWN_PICTURE = 8; // of a kind with no more plants than this, every bush gets a picture of its own
  // An even scatter of numbers from 0 to 1, one for each plant of each kind, the same on every run.
  const scatter = (id, r) => {
    let h = Math.imul(r + 1, 2654435761) ^ Math.imul(id + 7, 40503);
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h ^= h >>> 13;
    return (h >>> 0) / 4294967296;
  };
  // The smallest width a thin part is drawn at, as an angle (see update below).
  const widthAngle = () => {
    const perPixel = (2 * Math.tan((ctx.camera.fov * DEG) / 2)) / Math.max(1, ctx.size.height);
    return Math.max(2 / 1965, perPixel * 0.9);
  };
  // Grass whose floor, made twice as wide, would reach over the gravel or the ditch: it stays as it is.
  function beside(kind, r) {
    if (kind.density !== 'grass') return false;
    kind.tight ||= new Int8Array(kind.inst.n);
    if (!kind.tight[r]) {
      const { xs, zs, sizes } = kind.inst;
      const box = kind.geometry.boundingBox;
      const reach = 2 * Math.max(box.max.x, -box.min.x) * sizes[r * 2] + 0.2;
      let hit = false;
      for (let a = -1; a <= 1 && !hit; a += 0.25) hit = pathMask(xs[r] + a * reach, zs[r]) > 0.1 || overDitch(xs[r] + a * reach, zs[r]);
      kind.tight[r] = hit ? 1 : -1;
    }
    return kind.tight[r] > 0;
  }
  const overDitch = (x, z) => x > LAYOUT.path.xCenter && ground(x, z) < 0.03;
  // Which plants of a kind are drawn whole, which simpler and which in clumps. far: distances count
  // this many times (the mirror image). The line between two levels wanders by a sixth from plant
  // to plant, so that it never shows as a line on the ground.
  function levelsOf(kind, far) {
    const { xs, zs, n } = kind.inst;
    const [simple, clump] = lod.on ? lod[kind.density] : [Infinity, Infinity];
    let whole = [];
    let fewer = [];
    let clumps = [];
    for (let r = 0; r < n; r++) {
      const d = Math.hypot(xs[r] - eyeAt.x, zs[r] - eyeAt.z) * far * (kind.leaves ? 1 : 0.85 + 0.3 * scatter(kind.id, r));
      (d < simple || (d < clump && beside(kind, r)) ? whole : d < clump ? fewer : clumps).push(r);
    }
    // A handful of plants is not worth a mesh of its own: they stay with the level before.
    const tris = kind.geometry.index.count / 3;
    const join = (a, b) => a.concat(b).sort((p, q) => p - q);
    const worth = (list) => (list.length * tris) / kind.over; // triangles at the default density
    if (clumps.length && worth(clumps) < 3000 && !kind.leaves) [fewer, clumps] = [join(fewer, clumps), []];
    if (fewer.length && worth(fewer) < 600) [whole, fewer] = [join(whole, fewer), []];
    return { whole, fewer, clumps, far };
  }
  const sameLevels = (a, b) => a.whole.length === b.whole.length && a.fewer.length === b.fewer.length;
  // What the model says about itself, for its clump pictures.
  function modelOf(kind) {
    if (kind.model) return kind.model;
    const misc = kind.geometry.attributes.aMisc;
    const bend = kind.geometry.attributes.aBend;
    let turf = 0;
    let top = 0;
    for (let v = 0; v < misc.count; v++) {
      if (misc.getZ(v) < 0) turf++;
      top = Math.max(top, bend.getX(v));
    }
    const { xs, zs, n } = kind.inst;
    const across = new Float32Array(n);
    const depth = new Float32Array(n);
    for (let r = 0; r < n; r++) {
      const [a, d] = sight(ctx.eye, xs[r], zs[r]);
      across[r] = a * d;
      depth[r] = d;
    }
    let tall = 0;
    for (let r = 0; r < n; r++) tall += (kind.geometry.boundingBox.max.y * kind.inst.sizes[r * 2 + 1]) / n;
    return (kind.model = { flex: misc.getX(0), turf: turf > misc.count / 2, top: Math.max(0.2, top), tall, across, depth });
  }

  // A clump's width and height so that the white bench stays in sight (see clearOfBench in millLand): a
  // clump beside the line of sight ends at it, one that stands in it stays below it.
  function clearOf(at, w, h) {
    if (at.front > 170) return [w, h];
    const half = Math.atan(w / 2 / at.front) / DEG;
    const a = bearing(at.x - eyeAt.x, at.z - eyeAt.z);
    if (a + half < 30.7 || a - half > 33.8) return [w, h];
    const beside = Math.max(30.7 - a, a - 33.8);
    const narrow = 2 * at.front * Math.tan(beside * DEG);
    if (narrow > 0.4 * w) return [narrow, h];
    return [w, Math.min(h, Math.max(0.15, eyeAt.y - 0.0128 * at.front - 0.3 - at.y))];
  }

  const onTrack = (x, z) => Math.max(pathMask(x, z), pathMask(x - 0.3, z), pathMask(x + 0.3, z)) > 0.1;
  // A clump beside the track or the ditch ends where the gravel or the water begins: its width and how far its middle moves sideways.
  function offTrack(at, w) {
    const free = (dir) => {
      let a = 0;
      while (a < w / 2 && pathMask(at.x + dir * (a + 0.1) * at.ax, at.z + dir * (a + 0.1) * at.az) < 0.1 && !overDitch(at.x + dir * (a + 0.1) * at.ax, at.z + dir * (a + 0.1) * at.az)) a += 0.1;
      return Math.min(a, w / 2);
    };
    const [l, r] = [free(-1), free(1)];
    return l + r > w - 0.01 ? [w, 0] : [Math.max(0.1, l + r), (r - l) / 2];
  }
  let bakedAngle = 0; // the smallest width the pictures were made with

  function buildLevels() {
    // What was built before goes.
    const gone = new Set(built);
    for (const mesh of built) {
      group.remove(mesh);
      const g = mesh.geometry;
      for (const name of Object.keys(g.attributes)) if (!OWN.has(name)) g.deleteAttribute(name); // the model's own data stays
      g.setIndex(null);
      g.dispose();
      mesh.dispose();
    }
    ctx.culler.drop(gone);
    built.length = 0;
    pieces.length = 0;
    entries.length = 0;

    const mirrorFar = lod.on ? 1 / lod.mirror : 1;
    const clumpsToDraw = [];
    const pictures = [];
    for (const kind of kinds) {
      const entry = { density: kind.density, total: kind.inst.n, over: kind.over, leaves: kind.leaves, share: kind.share };
      let builds;
      if (kind.layer === ctx.LAYERS.BOTH) {
        const main = levelsOf(kind, 1);
        const mirror = mirrorFar === 1 ? main : levelsOf(kind, mirrorFar);
        builds = sameLevels(main, mirror) ? [[ctx.LAYERS.BOTH, main]] : [[ctx.LAYERS.MAIN_ONLY, main], [ctx.LAYERS.REFLECTION_ONLY, mirror]];
      } else {
        builds = [[kind.layer, levelsOf(kind, kind.layer === ctx.LAYERS.REFLECTION_ONLY ? mirrorFar : 1)]];
      }
      kind.pictures = null;
      for (const [layer, levels] of builds) {
        if (levels.whole.length) emit(kind.name, kind.geometry, material, kind.inst, Uint32Array.from(levels.whole), layer, entry);
        if (levels.fewer.length) {
          // A bush keeps standing and loses every second leaf; of the others every second plant stays.
          // What stays is twice as wide.
          kind.wide ||= kind.leaves ? widenGeometry(THREE, kind.geometry, 1.5, kind.leaves.branchIndexCount) : widenGeometry(THREE, kind.geometry, 2);
          const stay = kind.leaves ? levels.fewer : levels.fewer.filter((r) => r % 2 === 0);
          if (stay.length) emit(`${kind.name} (fewer)`, kind.wide, material, kind.inst, Uint32Array.from(stay), layer, { ...entry, leafShare: 0.5 });
        }
        if (levels.clumps.length) {
          const model = modelOf(kind);
          const start = lod[kind.density][1];
          // The two sides of the track are grouped on their own. Turf that lies under the gravel would stick
          // out of it as part of a clump, and is left out.
          const sides = [[], []];
          const drawn = countOf(entry);
          const here = levels.clumps.filter((r) => r < drawn);
          for (const r of here) if (!onTrack(kind.inst.xs[r], kind.inst.zs[r])) sides[kind.inst.xs[r] < LAYOUT.path.xCenter ? 0 : 1].push(r);
          const groups = kind.leaves
            ? here.map((r) => [r])
            : sides.flatMap((side) => side.length ? clumpGroups(side, model.across, model.depth, (d) => lod.clump * Math.min(6, Math.max(1, (d * levels.far) / start)), (d) => Math.max(1, 0.05 * d), (d) => Math.max(0.8, Math.min(0.15 * d, (0.7 * model.tall) / (eyeAt.y / d + 0.05)))) : []);
          if (!groups.length) continue;
          const places = groups.map((g) => clumpPlace(eyeAt, kind.inst, g, kind.geometry.boundingBox));
          const sit = (i) => {
            const pic = { kind, group: groups[i], place: places[i], layer: pictures.length };
            pictures.push(pic);
            return pic;
          };
          let pick;
          if (kind.leaves && kind.inst.n <= OWN_PICTURE) {
            kind.pictures ||= [];
            pick = groups.map((g, i) => kind.pictures[g[0]] || (kind.pictures[g[0]] = sit(i)));
          } else {
            // The clumps that sit for the kind's pictures: of the usual size, one nearer, one farther and one
            // between. Thin parts are drawn wider with distance, so a picture made far away would show a near
            // clump as a solid lump: each clump takes the picture made at the distance most like its own
            // (counted in sizes of the plant).
            const away = places.map((p) => p.front / p.sy);
            if (!kind.pictures) {
              const sorted = groups.map((_, i) => i).sort((i, j) => away[i] - away[j]);
              const size = groups.map((g) => g.length).sort((p, q) => p - q)[groups.length >> 1];
              const usual = sorted.filter((i) => groups[i].length === size);
              const from = usual.length >= VARIANTS ? usual : sorted;
              const seats = new Set(Array.from({ length: VARIANTS }, (_, k) => from[Math.floor(((k + 0.5) / VARIANTS) * from.length)]));
              kind.pictures = [...seats].map((i) => Object.assign(sit(i), { away: away[i] }));
            }
            pick = away.map((d) => kind.pictures.reduce((best, p) => (Math.abs(Math.log(p.away / d)) < Math.abs(Math.log(best.away / d)) ? p : best)));
          }
          clumpsToDraw.push({ kind, layer, groups, places, pick });
        }
      }
    }

    // The pictures, then the clumps that show them: all kinds of plant together, in one draw call.
    if (pictures.length) {
      baker.reserve(pictures.length);
      bakedAngle = widthAngle();
      const last = pictures[pictures.length - 1];
      for (const pic of pictures) Object.assign(pic, baker.bake(pic.layer, pic.kind.geometry, pic.kind.inst, pic.group, pic.place, bakedAngle, pic.kind.leaves ? leafRange(pic.kind.leaves) : Infinity, pic === last));
    }
    const buckets = new Map();
    for (const { kind, layer, groups, places, pick } of clumpsToDraw) {
      const model = modelOf(kind);
      if (!buckets.has(layer)) buckets.set(layer, []);
      const { data } = kind.inst;
      groups.forEach((g, i) => {
        const at = places[i];
        const pic = pick[i];
        const from = pic.place;
        const [full, h] = clearOf(at, Math.max(0.05, at.spread + (pic.w - from.spread) * (at.sx / from.sx)), pic.h * (at.rise / from.rise));
        const [w, shift] = kind.leaves ? [full, 0] : offTrack(at, full);
        const tone = [0, 0, 0];
        for (const r of g) for (let k = 0; k < 3; k++) tone[k] += data[r * 4 + 1 + k] / g.length;
        const share = (at.n / from.n) * (w / full);
        buckets.get(layer).push({
          front: at.front,
          x: at.x + shift * at.ax, y: at.y + shift * at.lieAcross + pic.y0 * (h / pic.h), z: at.z + shift * at.az, w, h,
          plant: [scatter(kind.id + 2000, g[0]), tone[0], tone[1], tone[2]],
          // A clump with many more plants than its picture shows repeats the picture; one with far fewer shows a part of it.
          clump: [pic.layer, (share < 0.75 ? share : Math.max(1, Math.round(share))) * (kind.leaves || scatter(kind.id + 3000, g[0]) < 0.5 ? 1 : -1), Math.max(-1, model.flex), (model.turf ? -1 : 1) * model.top],
          lie: at.lieAcross,
        });
      });
    }
    for (const [layer, items] of buckets) {
      items.sort((p, q) => p.front - q.front); // near ones first: they hide the others, which then cost nothing
      const n = items.length;
      const inst = { n, matrices: new Float32Array(n * 16), data: new Float32Array(n * 4), xs: new Float32Array(n), ys: new Float32Array(n), zs: new Float32Array(n), sizes: new Float32Array(n * 2) };
      const clump = new Float32Array(n * 4);
      const lie = new Float32Array(n * 4);
      items.forEach((it, i) => {
        m4.compose(pos.set(it.x, it.y, it.z), quat.identity(), scl.set(it.w, it.h, it.w));
        m4.toArray(inst.matrices, i * 16);
        inst.data.set(it.plant, i * 4);
        inst.xs[i] = it.x;
        inst.ys[i] = it.y;
        inst.zs[i] = it.z;
        inst.sizes[i * 2] = it.w;
        inst.sizes[i * 2 + 1] = it.h;
        clump.set(it.clump, i * 4);
        lie[i * 4] = it.lie;
      });
      emit('clumps', card, clumpMaterial, inst, Uint32Array.from(inst.xs.keys()), layer, { clumps: true, total: n, over: 1, leaves: null }, [['iClump', clump, 4], ['iLie', lie, 4]]);
    }
  }
  buildLevels();

  // --- Debug parameters ---------------------------------------------------------------------
  // How many of a piece's plants are among the first `count` of the whole list.
  const firstOf = (ranks, count) => {
    let lo = 0;
    let hi = ranks.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (ranks[mid] < count) lo = mid + 1;
      else hi = mid;
    }
    return lo;
  };
  function applyDensity() {
    for (const e of entries) {
      // The clumps hold only plants that are drawn (see buildLevels): all of them show.
      const count = e.clumps ? e.total : countOf(e);
      const range = e.leaves ? leafRange(e.leaves, e.leafShare) : null; // leafShare: a far bush with half its leaves
      e.count = count;
      for (const mesh of e.meshes) {
        mesh.count = firstOf(mesh.userData.ranks, count);
        if (range !== null) mesh.geometry.setDrawRange(0, range);
        mesh.userData.on = mesh.count > 0; // the culler (core/chunks.js) decides what is drawn
        mesh.visible = mesh.userData.on;
      }
    }
  }
  let relay = 0; // when the plants are to be laid out anew (see update)
  const relayLater = () => lod.on && (relay = performance.now()); // the clumps hold the plants that were drawn when they were made
  const P = (def) => params.define({ tab: 'Foliage', step: 0.01, ...def });
  P({ id: 'foliage.reedDensity', group: 'Amount', label: 'Reeds', min: 0, max: OVER, value: 1, onChange: (v) => ((density.reed = v), applyDensity(), relayLater()) });
  P({ id: 'foliage.grassDensity', group: 'Amount', label: 'Grass', min: 0, max: OVER, value: density.grass, onChange: (v) => ((density.grass = v), applyDensity(), relayLater()) });
  P({ id: 'foliage.shrubDensity', group: 'Amount', label: 'Bushes', min: 0, max: MOST_BUSH, value: density.shrub, onChange: (v) => ((density.shrub = v), applyDensity(), relayLater()) });
  P({ id: 'foliage.height', group: 'Look', label: 'Plant height', min: 0.4, max: 1.8, value: 1, onChange: (v) => (uniforms.uVegHeight.value = v) });
  P({ id: 'foliage.colorVariation', group: 'Look', label: 'Color variation', min: 0, max: 2.5, value: 1, onChange: (v) => (uniforms.uVegVariation.value = v) });
  P({ id: 'foliage.translucency', group: 'Look', label: 'Light through leaves', min: 0, max: 4, value: 1, onChange: (v) => (uniforms.uVegThrough.value = v) });
  P({ id: 'foliage.bend', group: 'Wind', label: 'Bending', min: 0, max: 4, value: 1, onChange: (v) => (uniforms.uVegBend.value = v) });
  P({ id: 'foliage.bendTall', group: 'Wind', label: 'Bushes: bending with height', unit: 'm', min: 0, max: 1.5, value: uniforms.uVegBendTall.value, onChange: (v) => (uniforms.uVegBendTall.value = v),
    note: 'How far the wind moves the top of a 5 m bush. One twice as tall bends four times as far. Bending and Wind strength act on top of this.' });
  // Alternative looks from Cycle 10. They lost their blind checks at whole-frame size, so they start at 0 (off).
  P({ id: 'foliage.leftReedMass', group: 'Alternative looks', label: 'Left bank reeds: soft mass instead of stalks', min: 0, max: 1, value: 0, onChange: (v) => ((look.leftMass = v), applyDensity(), relayLater()) });
  P({ id: 'foliage.bedPlumes', group: 'Alternative looks', label: 'Reed bed: plume haze and ragged edge', min: 0, max: 1.2, value: 0, onChange: (v) => ((look.bedPlumes = v), applyDensity(), relayLater()) });
  P({ id: 'foliage.grassClumps', group: 'Alternative looks', label: 'Grass: clumps instead of bright single blades', min: 0, max: 1, value: 0, onChange: (v) => (uniforms.uVegClump.value = v) });
  // Quality tab.
  const Q = (def) => params.define({ tab: 'Quality', order: 40, group: 'Plants', step: 0.01, ...def });
  Q({ id: 'quality.vegetation', label: 'Amount of plants', min: 0.2, max: 1, step: 0.05, value: quality.vegetation, onChange: (v) => ctx.leveling() || ((quality.vegetation = v), applyDensity(), relayLater()) });
  // Plants by distance (see buildLevels above). A change lays the plants out anew, a moment after the last one.
  const D = (id, label, get, set, more) => params.define({ tab: 'Quality', order: 41, group: 'Plants by distance', id: `quality.${id}`, label, value: get(lod), ...more,
    onChange: (v) => {
      if (ctx.leveling()) return;
      set(lod, v);
      relay = performance.now();
    } });
  const meters = { unit: 'm', min: 5, max: 400, step: 5 };
  const LOD = [
    ['lod', 'Simpler plants with distance', (l) => l.on, (l, v) => (l.on = !!v), { type: 'toggle' }],
    ['lodReedSimple', 'Reeds: every second one, twice as wide, beyond', (l) => l.reed[0], (l, v) => (l.reed[0] = v), meters],
    ['lodReedClump', 'Reeds: clumps as flat pictures beyond', (l) => l.reed[1], (l, v) => (l.reed[1] = v), meters],
    ['lodGrassSimple', 'Grass: every second tuft, twice as wide, beyond', (l) => l.grass[0], (l, v) => (l.grass[0] = v), meters],
    ['lodGrassClump', 'Grass: clumps as flat pictures beyond', (l) => l.grass[1], (l, v) => (l.grass[1] = v), meters],
    ['lodBushSimple', 'Bushes: half the leaves, twice as wide, beyond', (l) => l.shrub[0], (l, v) => (l.shrub[0] = v), meters],
    ['lodBushClump', 'Bushes: flat pictures beyond', (l) => l.shrub[1], (l, v) => (l.shrub[1] = v), meters],
    ['lodMirror', 'In the mirror image: at this share of those distances', (l) => l.mirror, (l, v) => (l.mirror = v), { min: 0.2, max: 1, step: 0.05 }],
    ['lodClump', 'Plants in a clump', (l) => l.clump, (l, v) => (l.clump = v), { min: 2, max: 12, step: 1 }],
  ];
  for (const row of LOD) D(...row);
  applyDensity();

  // The pieces' bounds follow the sliders that move plants: height, bending, wind and bank height.
  let bounded = '';
  function boundPieces() {
    const tall = Math.max(1, uniforms.uVegHeight.value);
    const gale = uniforms.uVegBend.value * Math.max(1, ctx.uniforms.uWindSpeed.value / CONFIG.WIND.speed);
    const sway = Math.max(0.3, 2.3 * uniforms.uVegBendTall.value * tall) * gale; // the second: the tallest bush, 6 m, in a gust
    const bank = Math.max(1, ctx.uniforms.uGroundScale.value);
    const key = `${tall.toFixed(2)} ${sway.toFixed(2)} ${bank.toFixed(2)}`;
    if (key === bounded) return;
    bounded = key;
    for (const piece of pieces) piece.bound(tall, sway, bank);
  }
  boundPieces();
  function relayLevels() {
    relay = 0;
    buildLevels();
    applyDensity();
    bounded = '';
    boundPieces();
    ctx.invalidate();
  }

  // The pictures live in the graphics card's memory only: made again when the card has dropped them.
  const restored = () => relayLater();
  ctx.renderer.domElement.addEventListener('webglcontextrestored', restored);

  return {
    group,
    update() {
      // The pictures are made for the size a pixel has on screen: anew when that has changed much.
      const angle = widthAngle();
      if (lod.on && !relay && Math.abs(Math.log2(angle / bakedAngle)) > 0.4) relay = performance.now();
      if (relay && (ctx.isShot || performance.now() - relay > 250)) relayLevels();
      boundPieces();
      // Thin parts never get narrower than about 2 photo pixels, or one pixel of the real picture: the photo holds no hairlines.
      uniforms.uVegPixel.value = angle;
      // Without edge smoothing a pixel is either covered or not: about half covered counts as covered.
      clumpUniforms.uClumpLook.value.y = quality.msaa ? 0.15 : 0.4;
    },
    setQuality(q) {
      quality = q;
      ctx.showQuality('quality.vegetation', q.vegetation);
      ctx.showQuality('foliage.grassDensity', q.plants?.grass ?? 1);
      ctx.showQuality('foliage.shrubDensity', q.plants?.shrub ?? 1);
      lod = cloneLod(q.lod);
      for (const [id, , get] of LOD) ctx.showQuality(`quality.${id}`, get(lod));
      relayLevels();
    },
    // For the speed test: every plant whole (false), or by distance again. Returns whether that changed anything.
    useLevels(on) {
      if (lod.on === on) return false;
      lod.on = on;
      relayLevels();
      return true;
    },
    // For the speed test: other distances for the levels (a level's `lod` from config.js), until the
    // function this returns is called. null where they are the ones in use.
    tryLevels(other) {
      const was = lod;
      const next = cloneLod(other);
      if (JSON.stringify(next) === JSON.stringify(was)) return null;
      lod = next;
      relayLevels();
      return () => {
        lod = was;
        relayLevels();
      };
    },
    // For tests: what is drawn at which level.
    levels: () => ({
      lod,
      bakedAngle,
      layers: baker.layers,
      kinds: kinds.map((k) => ({ name: k.name, n: k.inst.n, pictures: Object.values(k.pictures || []).map((p) => ({ layer: p.layer, n: p.group.length, w: p.w, h: p.h, y0: p.y0, front: p.place.front, spread: p.place.spread, deep: p.place.deep, rise: p.place.rise })) })),
      entries: entries.map((e) => ({ name: e.name, total: e.total, count: e.count, meshes: e.meshes.length, layer: e.meshes[0].layers.mask, tris: e.meshes[0].geometry.index.count / 3 })),
      read: (layer) => baker.read(layer),
    }),
    // Counts for reports and tests.
    describe() {
      return entries.map((e) => {
        const first = e.meshes[0];
        const g = first.geometry;
        const tris = Math.min(g.index.count, g.drawRange.count) / 3;
        return { name: e.name, instances: e.count, trisEach: tris, tris: tris * e.count, pieces: e.meshes.length, reflected: first.layers.mask !== 2, main: first.layers.mask !== 4 };
      });
    },
    dispose() {
      ctx.renderer.domElement.removeEventListener('webglcontextrestored', restored);
      scene.remove(group);
      for (const e of entries) {
        for (const mesh of e.meshes) {
          mesh.geometry.dispose();
          mesh.dispose();
        }
      }
      for (const kind of kinds) kind.wide?.dispose();
      baker.dispose();
      card.dispose();
      clumpMaterial.dispose();
      material.dispose();
    },
  };
}
