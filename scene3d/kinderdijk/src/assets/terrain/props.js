// Small things near the main mill, the canal and the path: benches, a jetty, a gate, posts, stones.
import { createBag } from './bag.js';

const OLD_PAINT = [0.74, 0.66, 0.62]; // white paint, a little weathered: among the few pale things on the mill bank
const OAK = [0.21, 0.185, 0.155];
const TAR = [0.06, 0.05, 0.042];

export function buildProps(ctx, photo) {
  const { THREE, groundHeight, ground, CONFIG } = ctx;
  const rnd = ctx.rng('terrain-props');
  const wet = createBag(ctx); // can be mirrored by the water
  const dry = createBag(ctx); // main view only
  const places = [];
  const box = new THREE.BoxGeometry(1, 1, 1);
  const post = new THREE.CylinderGeometry(0.85, 1, 1, 7);
  const base = new THREE.Matrix4();
  const local = new THREE.Matrix4();
  const E = new THREE.Euler();
  const Q = new THREE.Quaternion();
  const shade = (c, k = 0.18) => {
    const m = 1 + rnd.range(-k, k);
    return c.map((v) => v * m);
  };
  // Adds a unit shape scaled to (sx, sy, sz), at a local position in the current base frame.
  const put = (bag, geo, c, y0, px, py, pz, sx, sy, sz, rx = 0, ry = 0, rz = 0) => {
    local.compose(new THREE.Vector3(px, py, pz), Q.setFromEuler(E.set(rx, ry, rz)), new THREE.Vector3(sx, sy, sz)).premultiply(base);
    bag.add(geo, local, c, y0);
  };
  const frame = (x, y, z, yaw, pitch = 0, roll = 0) => base.compose(new THREE.Vector3(x, y, z), Q.setFromEuler(E.set(pitch, yaw, roll, 'YXZ')), new THREE.Vector3(1, 1, 1));
  const faceCamera = (x, z) => Math.atan2(-x, -z);
  E.order = 'XYZ';

  // --- Old garden benches, their feet sunk in the grass. px, py: the middle of the bench's feet in the photo.
  // From the dike they are a hundred meters away, so the boards that face the viewer (the top of the back, the
  // front of the seat, the legs) are broad enough to stay about two photo pixels wide.
  function bench(px, py, length, turn) {
    const [x, y, z] = photo.onGround(px, py);
    frame(x, y - 0.1, z, faceCamera(x, z) + turn);
    E.order = 'XYZ';
    const L = length;
    const part = (...at) => put(dry, box, shade(OLD_PAINT, 0.06), y, ...at);
    for (const s of [-1, 0.45, 1]) {
      const lx = s * (L / 2 - 0.12);
      part(lx, 0.21, 0.2, 0.07, 0.46, 0.07);
      part(lx, 0.42, -0.25, 0.07, 0.9, 0.06, -0.16);
      part(lx, 0.41, 0, 0.05, 0.06, 0.5);
    }
    for (let i = 0; i < 4; i++) part(0, 0.455, 0.2 - i * 0.13, L, 0.03, 0.1);
    part(0, 0.41, 0.26, L, 0.09, 0.03); // board under the front of the seat
    part(0, 0.84, -0.31, L, 0.11, 0.03, -0.16); // the back is one broad board along its top
    places.push({ what: 'bench', x, z, radius: L / 2 + 0.4 });
  }
  bench(790, 1289, 2.4, 0.25);
  bench(1171, 1291, 3.0, -0.05);

  // --- A low old jetty of a few planks on short posts, at the water's edge in front of the main mill.
  {
    const [, , edge] = photo.shoreAlong(1313, 0, 40);
    const [x, z] = photo.atDistance(1313, edge - 0.7);
    frame(x, 0, z, faceCamera(x, z) + 0.12, 0, 0.02);
    E.order = 'XYZ';
    for (let i = 0; i < 4; i++) put(wet, box, shade(OAK), 0, rnd.range(-0.08, 0.08), 0.2 + rnd.range(-0.01, 0.01), 0.36 - i * 0.24, 2.5 + rnd.range(-0.15, 0.15), 0.045, 0.21);
    for (const lx of [-1, 0.05, 1]) for (const lz of [-0.3, 0.32]) put(wet, post, shade(TAR), 0, lx, -0.05, lz, 0.05, 0.5, 0.05);
    places.push({ what: 'jetty', x, z, radius: 1.25 });
  }

  // --- Boarded gate across the far end of the path. The photo shows it as a small dark block there.
  {
    const z = -188;
    const x = CONFIG.LAYOUT.path.xCenter - 1.25;
    const y = groundHeight(x, z);
    frame(x, y, z, 0.05);
    E.order = 'XYZ';
    for (const s of [-1, 1]) put(dry, box, shade(TAR), y, s * 0.6, 0.66, 0, 0.13, 1.35, 0.13);
    for (let i = 0; i < 6; i++) put(dry, box, shade(TAR), y, 0, 0.26 + i * 0.19, 0, 1.15, 0.183, 0.05);
    put(dry, box, shade(TAR), y, 0, 0.72, 0.05, 1.3, 0.11, 0.05, 0, 0, 0.7);
    places.push({ what: 'gate', x, z, radius: 1.2 });
  }

  // --- A few old posts, all that is left of a fence: x, z, height, lean.
  for (const [x, z, h, tilt] of [[13.4, -61, 0.75, 0.16], [12.9, -74.5, 0.95, -0.07], [13.8, -112, 1.05, 0.05], [-45.2, -96, 1.0, 0.09]]) {
    const y = groundHeight(x, z);
    frame(x, y, z, rnd.range(0, 3));
    E.order = 'XYZ';
    put(dry, post, shade([0.075, 0.066, 0.055]), y, 0, h / 2 - 0.12, 0, 0.055, h, 0.055, tilt, 0, tilt * 0.6);
    places.push({ what: 'post', x, z, radius: 0.15 });
  }

  // --- Loose stones on and beside the track, mostly along its edges.
  const stones = [0, 1, 2].map((k) => {
    const g = new THREE.IcosahedronGeometry(1, 0);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const m = 0.75 + 0.45 * ground.noise2(p.getX(i) * 3 + k * 11, p.getZ(i) * 3 + p.getY(i) * 5 + 9);
      p.setXYZ(i, p.getX(i) * m, p.getY(i) * m * 0.65, p.getZ(i) * m);
    }
    g.computeVertexNormals();
    return g;
  });
  for (let n = 0, tries = 0; n < 420 && tries < 12000; tries++) {
    const z = 6 - 62 * Math.pow(rnd(), 1.4);
    const x = CONFIG.LAYOUT.path.xCenter + rnd.range(-1.35, 1.35);
    const m = ground.pathMask(x, z);
    if (rnd() > 0.06 + 3.2 * m * (1 - m) + 0.35 * m) continue;
    const r = 0.01 + 0.045 * Math.pow(rnd(), 3.5);
    const y = groundHeight(x, z);
    frame(x, y + r * 0.1, z, rnd.range(0, 6.28));
    E.order = 'XYZ';
    const k = rnd.range(0.75, 1.15);
    put(dry, stones[n % 3], [0.27 * k, 0.21 * k, 0.18 * k], y, 0, 0, 0, r, r, r * rnd.range(0.7, 1.3));
    n++;
  }

  const material = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85, side: THREE.DoubleSide });
  material.name = 'terrain props';
  material.onBeforeCompile = (shader) => {
    ctx.addSharedUniforms(shader);
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\n#include <kd_shared_pars>\nattribute float aGround;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\ntransformed.y += max(aGround, 0.0) * (uGroundScale - 1.0);');
  };
  material.customProgramCacheKey = () => 'kd-terrain-props-1';
  return { wet, dry, material, places };
}
