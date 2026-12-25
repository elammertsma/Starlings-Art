// Draws big meshes in pieces and leaves out the pieces that lie outside the view.
//
// Everything in the scene was placed for the photo's frame, so from the photo's camera position a
// wide screen sees all of it and nothing can be left out. An upright phone sees only the middle
// 40 to 50 degrees of that frame. So a mesh is cut where such a view ends: into a middle piece
// and up to three pieces on each side, by direction as seen from the photo's position. Few pieces,
// because every piece that is drawn costs a draw call: on a wide screen all but the ones behind
// the viewer are.
//
// Each piece is bounded by the corners of its wedge (a flat-topped trapezoid block), and before
// every rendering of the scene the pieces whose corners all lie outside one side of the camera's
// view are switched off. The test holds for any camera, wherever it stands and looks: the cuts
// only fit best from the photo's position. (three.js's own test bounds a mesh with one sphere,
// which fits a long wedge badly.)
//
// The pieces draw exactly what the whole mesh drew: nothing is thinned or simplified here.

// Where pieces end, radians to either side of the photo's view direction: 23 and 30 degrees (the
// edge of an upright phone's view, narrow and less narrow), and 100 degrees (what lies behind the
// viewer, which no view from the photo's position shows).
const CUTS = [0.4, 0.52, 1.75];
const NEAR = 8; // closer to the eye than this, things belong to the middle piece: their direction says little

const wrap = (a) => a - 2 * Math.PI * Math.round(a / (2 * Math.PI));

// Groups things on the ground into pieces. eye: { x, z, facing }, facing in radians left of -Z
// (the way the photo's camera looks). span(i, out) writes into out, for thing i, the directions
// it reaches from and to (radians left of the facing) and its nearest distance from the eye. A
// thing goes to a side piece only if all of it lies beyond that piece's cut, so every side piece
// ends at its cut exactly; whatever straddles a cut, surrounds the eye or stands close to it stays
// in the middle piece. weight: what one thing counts for; a side piece lighter than `least` joins
// its inner neighbor. Returns arrays of numbers of things, each in rising order, the middle first.
export function splitBySight(count, span, weight, least) {
  const n = CUTS.length;
  const groups = Array.from({ length: 2 * n + 1 }, () => []); // index n: the middle
  const out = [0, 0, 0];
  for (let i = 0; i < count; i++) {
    span(i, out);
    let g = n;
    if (out[2] >= NEAR && out[1] - out[0] < Math.PI) {
      if (out[0] > 0) g = n + CUTS.filter((c) => out[0] >= c).length;
      else if (out[1] < 0) g = n - CUTS.filter((c) => -out[1] >= c).length;
    }
    groups[g].push(i);
  }
  for (const side of [-1, 1]) {
    for (let k = n; k >= 1; k--) {
      const g = n + side * k;
      if (groups[g].length && groups[g].length * weight < least) {
        for (const i of groups[g]) groups[g - side].push(i);
        groups[g] = [];
      }
    }
  }
  const order = [n];
  for (let k = 1; k <= n; k++) order.push(n - k, n + k);
  return order.filter((g) => groups[g].length).map((g) => Uint32Array.from(groups[g]).sort());
}

// Direction of a point from the eye, radians left of the facing, and its distance.
export const sight = (eye, x, z) => [wrap(Math.atan2(-(x - eye.x), -(z - eye.z)) - eye.facing), Math.hypot(x - eye.x, z - eye.z)];

// The corners of the block around a set of points, as 24 numbers (8 corners), or null when the
// points cannot be bounded by a wedge (they surround the eye or lie too close to it): such a piece
// is always drawn. each(put) calls put(x, z, reach) per point, reach being how far the thing at
// that point extends sideways. y0, y1: lowest and highest the content gets.
export function sightBlock(eye, each, y0, y1) {
  let sx = 0, sz = 0;
  each((x, z) => {
    const r = Math.hypot(x - eye.x, z - eye.z) || 1;
    sx += (x - eye.x) / r;
    sz += (z - eye.z) / r;
  });
  if (Math.hypot(sx, sz) < 1e-6) return null;
  const mid = Math.atan2(sx, sz); // direction of the middle, from +Z toward +X
  let a0 = Infinity, a1 = -Infinity, r0 = Infinity, r1 = 0;
  let open = false;
  each((x, z, reach = 0) => {
    const r = Math.hypot(x - eye.x, z - eye.z);
    if (r <= reach * 1.05 + 0.5) {
      open = true;
      return;
    }
    const a = wrap(Math.atan2(x - eye.x, z - eye.z) - mid);
    const half = Math.asin(reach / r);
    a0 = Math.min(a0, a - half);
    a1 = Math.max(a1, a + half);
    r0 = Math.min(r0, r - reach);
    r1 = Math.max(r1, r + reach);
  });
  if (open || !(a1 - a0 < 2.0)) return null; // wider than about 115 degrees: no wedge
  const half = (a1 - a0) / 2;
  const center = mid + (a0 + a1) / 2;
  const far = r1 / Math.cos(half); // the straight far side has to clear the arc
  const out = new Float32Array(24);
  let k = 0;
  for (const [r, a] of [[r0, center - half], [r0, center + half], [far, center - half], [far, center + half]]) {
    for (const y of [y0, y1]) {
      out[k++] = eye.x + Math.sin(a) * r;
      out[k++] = y;
      out[k++] = eye.z + Math.cos(a) * r;
    }
  }
  return out;
}

// Switches pieces on and off for a camera. A piece: { mesh, block } with block from sightBlock.
// A mesh is drawn when its userData.on is not false and its block touches the view.
// Pieces of one mesh can be given together with the whole mesh (addSet): while every piece is in
// view the whole is drawn instead, in one draw call, as if the mesh had never been cut.
export function createCuller(THREE) {
  const pieces = [];
  const sets = [];
  const m = new THREE.Matrix4();
  const planes = new Float32Array(20); // left, right, bottom, top, near: a, b, c, d each
  const add = (mesh, block) => {
    mesh.frustumCulled = false; // tested here instead
    const piece = { mesh, block, inside: true };
    pieces.push(piece);
    return piece;
  };
  return {
    pieces,
    add,
    // whole: the uncut mesh. parts: [{ mesh, block }]. Returns the pieces as the culler holds them.
    addSet(whole, parts) {
      whole.frustumCulled = false;
      const members = parts.map((p) => add(p.mesh, p.block));
      sets.push({ whole, members });
      return members;
    },
    // Forgets the pieces and sets of meshes that are no more. meshes: a Set.
    drop(meshes) {
      for (let i = pieces.length - 1; i >= 0; i--) if (meshes.has(pieces[i].mesh)) pieces.splice(i, 1);
      for (let i = sets.length - 1; i >= 0; i--) if (meshes.has(sets[i].whole)) sets.splice(i, 1);
    },
    // Call right before the scene is rendered with this camera.
    run(camera) {
      camera.updateMatrixWorld();
      const e = m.copy(camera.matrixWorld).invert().premultiply(camera.projectionMatrix).elements;
      // Rows of the matrix; a point is inside a side when row3 +- rowK gives a positive number.
      for (let j = 0; j < 4; j++) {
        const r0 = e[j * 4], r1 = e[j * 4 + 1], r2 = e[j * 4 + 2], r3 = e[j * 4 + 3];
        planes[j] = r3 + r0;
        planes[4 + j] = r3 - r0;
        planes[8 + j] = r3 + r1;
        planes[12 + j] = r3 - r1;
        planes[16 + j] = r3 + r2;
      }
      for (const piece of pieces) {
        const block = piece.block;
        let inside = true;
        if (block) {
          for (let p = 0; p < 20 && inside; p += 4) {
            let any = false;
            for (let c = 0; c < 24 && !any; c += 3) any = planes[p] * block[c] + planes[p + 1] * block[c + 1] + planes[p + 2] * block[c + 2] + planes[p + 3] > 0;
            inside = any;
          }
        }
        piece.inside = inside;
        piece.mesh.visible = inside && piece.mesh.userData.on !== false;
      }
      for (const { whole, members } of sets) {
        const all = members.every((p) => p.inside || p.mesh.userData.on === false);
        whole.visible = all && whole.userData.on !== false;
        if (all) for (const p of members) p.mesh.visible = false;
      }
    },
  };
}

// A geometry that shares another's vertex data (the buffers are stored once) and can carry its own
// index and its own per-instance attributes.
export function shareGeometry(THREE, geometry) {
  const g = new THREE.BufferGeometry();
  for (const name in geometry.attributes) g.setAttribute(name, geometry.attributes[name]);
  if (geometry.index) g.setIndex(geometry.index);
  g.setDrawRange(geometry.drawRange.start, geometry.drawRange.count);
  if (geometry.boundingSphere) g.boundingSphere = geometry.boundingSphere.clone();
  if (geometry.boundingBox) g.boundingBox = geometry.boundingBox.clone();
  return g;
}

// Cuts one merged geometry into pieces (splitBySight; a side piece has at least `least` triangles).
// The pieces share the vertex buffers and each has its own index. Returns [{ geometry, block }];
// grow(y) gives the highest a vertex at height y can get (sliders), and `reach` is how far the
// shaders move things sideways.
export function splitGeometry(THREE, geometry, eye, least, { grow = (y) => y, reach = 0 } = {}) {
  const pos = geometry.attributes.position;
  const index = geometry.index ? geometry.index.array : null;
  const count = (index ? index.length : pos.count) / 3;
  const at = (k) => (index ? index[k] : k);
  // A triangle reaches from its leftmost to its rightmost corner. One whose corners lie on both
  // sides of the seam behind the eye gets a span of more than half a turn, which keeps it in the middle.
  const span = (t, out) => {
    out[0] = Infinity;
    out[1] = -Infinity;
    out[2] = Infinity;
    for (let j = 0; j < 3; j++) {
      const v = at(t * 3 + j);
      const [a, r] = sight(eye, pos.getX(v), pos.getZ(v));
      out[0] = Math.min(out[0], a - reach / Math.max(r, 1));
      out[1] = Math.max(out[1], a + reach / Math.max(r, 1));
      out[2] = Math.min(out[2], r - reach);
    }
  };
  const groups = splitBySight(count, span, 1, least);
  return groups.map((tris) => {
    const g = new THREE.BufferGeometry();
    for (const name in geometry.attributes) g.setAttribute(name, geometry.attributes[name]);
    const own = new Uint32Array(tris.length * 3);
    for (let k = 0; k < tris.length; k++) for (let j = 0; j < 3; j++) own[k * 3 + j] = at(tris[k] * 3 + j);
    g.setIndex(new THREE.BufferAttribute(own, 1));
    let y0 = Infinity, y1 = -Infinity;
    const box = new THREE.Box3();
    const v = new THREE.Vector3();
    for (let k = 0; k < own.length; k++) {
      box.expandByPoint(v.fromBufferAttribute(pos, own[k]));
      y0 = Math.min(y0, v.y, grow(v.y));
      y1 = Math.max(y1, v.y, grow(v.y));
    }
    // A sphere around the piece's own triangles: the renderer sorts by its middle, near pieces first.
    g.boundingSphere = box.getBoundingSphere(new THREE.Sphere());
    const block = sightBlock(eye, (put) => { for (let k = 0; k < own.length; k++) put(pos.getX(own[k]), pos.getZ(own[k]), reach); }, y0 - reach, y1 + reach);
    return { geometry: g, block };
  });
}

// Cuts a merged geometry in two by a test on its triangles: [those that pass, the rest], sharing
// the vertex buffers. test(ax, ay, az, bx, by, bz, cx, cy, cz) gets a triangle's corners. A side
// that would be empty comes back as null.
export function divideGeometry(THREE, geometry, test) {
  const pos = geometry.attributes.position;
  const index = geometry.index ? geometry.index.array : null;
  const count = (index ? index.length : pos.count) / 3;
  const at = (k) => (index ? index[k] : k);
  const sides = [[], []];
  for (let t = 0; t < count; t++) {
    const a = at(t * 3), b = at(t * 3 + 1), c = at(t * 3 + 2);
    const pass = test(pos.getX(a), pos.getY(a), pos.getZ(a), pos.getX(b), pos.getY(b), pos.getZ(b), pos.getX(c), pos.getY(c), pos.getZ(c));
    sides[pass ? 0 : 1].push(a, b, c);
  }
  return sides.map((list) => {
    if (!list.length) return null;
    const g = new THREE.BufferGeometry();
    for (const name in geometry.attributes) g.setAttribute(name, geometry.attributes[name]);
    g.setIndex(new THREE.BufferAttribute(Uint32Array.from(list), 1));
    return g;
  });
}
