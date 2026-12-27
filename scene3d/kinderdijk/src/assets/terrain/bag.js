// Collects many small pieces into one geometry with vertex colors, so each kind of object is one draw call.
// Every vertex also carries `aGround`, the unscaled ground height under its piece (for the bank height
// slider), and `aRim`, used by the tree material to break up leafy outlines.
export function createBag(ctx) {
  const { THREE } = ctx;
  const pos = [];
  const nor = [];
  const col = [];
  const gnd = [];
  const rim = [];
  const v = new THREE.Vector3();
  const n = new THREE.Vector3();
  const nm = new THREE.Matrix3();
  return {
    get triangles() {
      return pos.length / 9;
    },
    // color: linear [r, g, b] or a function (x, y, z) in local space.
    add(geometry, matrix, color, ground = 0) {
      const g = geometry.index ? geometry.toNonIndexed() : geometry;
      const p = g.attributes.position;
      const q = g.attributes.normal;
      nm.getNormalMatrix(matrix);
      for (let i = 0; i < p.count; i++) {
        v.fromBufferAttribute(p, i);
        const c = typeof color === 'function' ? color(v.x, v.y, v.z) : color;
        v.applyMatrix4(matrix);
        n.fromBufferAttribute(q, i).applyMatrix3(nm).normalize();
        pos.push(v.x, v.y, v.z);
        nor.push(n.x, n.y, n.z);
        col.push(c[0], c[1], c[2]);
        gnd.push(ground);
        rim.push(-1);
      }
    },
    vertex(p, nn, c, r, ground = 0) {
      pos.push(p[0], p[1], p[2]);
      nor.push(nn[0], nn[1], nn[2]);
      col.push(c[0], c[1], c[2]);
      gnd.push(ground);
      rim.push(r);
    },
    build() {
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
      g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
      g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
      g.setAttribute('aGround', new THREE.Float32BufferAttribute(gnd, 1));
      g.setAttribute('aRim', new THREE.Float32BufferAttribute(rim, 1));
      return g;
    },
  };
}

// Turns a measured photo position (full-resolution pixels) into a world place.
export function createPhotoFrame(ctx) {
  const { CONFIG, groundHeight } = ctx;
  const { CAMERA, FRAME, cameraForward } = CONFIG;
  const f = cameraForward();
  const yaw = (CAMERA.yawDeg * Math.PI) / 180;
  const r = [Math.cos(yaw), 0, -Math.sin(yaw)];
  const u = [r[1] * f[2] - r[2] * f[1], r[2] * f[0] - r[0] * f[2], r[0] * f[1] - r[1] * f[0]];
  const focal = FRAME.height / 2 / Math.tan((CAMERA.fovY * Math.PI) / 360);
  const eye = CAMERA.position;
  function ray(px, py) {
    const a = (px - FRAME.width / 2) / focal;
    const b = (FRAME.height / 2 - py) / focal;
    return [0, 1, 2].map((i) => f[i] + r[i] * a + u[i] * b);
  }
  const HORIZON = 1249;
  return {
    // Point at a horizontal distance along the direction of a photo column (measured at the horizon).
    atDistance(px, dist) {
      const d = ray(px, HORIZON);
      const l = Math.hypot(d[0], d[2]);
      return [eye[0] + (d[0] / l) * dist, eye[2] + (d[2] / l) * dist];
    },
    // Height above the water of something whose top is `up` pixels above the horizon at that distance.
    heightAt(px, up, dist) {
      const d = ray(px, HORIZON - up);
      return eye[1] + (d[1] / Math.hypot(d[0], d[2])) * dist;
    },
    // Where the ray through a pixel meets the land or the water surface.
    onGround(px, py) {
      const d = ray(px, py);
      for (let t = 5; t < 900; t += 0.05) {
        const x = eye[0] + d[0] * t;
        const z = eye[2] + d[2] * t;
        const h = Math.max(0, groundHeight(x, z));
        if (eye[1] + d[1] * t <= h) return [x, h, z];
      }
      return null;
    },
    // First place along a photo column, beyond `from` meters, where the ground reaches height h.
    shoreAlong(px, h, from) {
      const d = ray(px, HORIZON);
      const l = Math.hypot(d[0], d[2]);
      for (let t = from; t < 400; t += 0.05) {
        const x = eye[0] + (d[0] / l) * t;
        const z = eye[2] + (d[2] / l) * t;
        if (groundHeight(x, z) >= h) return [x, z, t];
      }
      return null;
    },
  };
}
