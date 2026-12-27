// Small geometry kit for the mills: collects triangles with position, normal, uv, linear color and a
// detail threshold (the part disappears when the detail slider drops below it), then makes one geometry.
import * as THREE from 'three';

const v = (a) => (a.isVector3 ? a : new THREE.Vector3(a[0], a[1], a[2]));

export class Builder {
  constructor(rnd) {
    this.rnd = rnd;
    this.pos = [];
    this.nor = [];
    this.uv = [];
    this.col = [];
    this.det = [];
    this.detail = 0; // threshold for everything added next
    this.color = [1, 1, 1];
    this.tint = [1, 1, 1]; // color factor of the grid point being added
    this.sheltered = false; // true under eaves and overhangs, where the glow never reaches (stored as -1 - detail)
    this.shade = null; // optional (x, y, z) => 0..1 contact darkening
    this.tile = 1.5; // meters per texture tile
  }

  vert(p, n, u, w, k = 1) {
    this.pos.push(p.x, p.y, p.z);
    this.nor.push(n.x, n.y, n.z);
    this.uv.push(u, w);
    const s = k * (this.shade ? this.shade(p.x, p.y, p.z) : 1);
    const tint = this.tint;
    this.col.push(this.color[0] * s * tint[0], this.color[1] * s * tint[1], this.color[2] * s * tint[2]);
    this.det.push(this.sheltered ? -1 - this.detail : this.detail);
  }

  // Flat quad a b c d, counterclockwise from outside.
  quad(a, b, c, d, uvs, k) {
    const n = new THREE.Vector3().subVectors(c, a).cross(new THREE.Vector3().subVectors(d, b)).normalize();
    const p = [a, b, c, a, c, d];
    const i = [0, 1, 2, 0, 2, 3];
    p.forEach((q, j) => this.vert(q, n, uvs[i[j]][0], uvs[i[j]][1], k));
  }

  // Square-section beam through a list of points. size(i) or [w, t]: width along `side`, thickness across it.
  // sides: one direction or one per point. Grain runs along the beam (V).
  beam(points, size, side = [1, 0, 0], opt = {}) {
    const P = points.map(v);
    const n = P.length;
    const rings = [];
    const vs = [];
    let len = this.rnd() * 3;
    const u0 = this.rnd() * 3;
    const k = 0.86 + 0.14 * this.rnd();
    for (let i = 0; i < n; i++) {
      const dir = new THREE.Vector3().subVectors(P[Math.min(n - 1, i + 1)], P[Math.max(0, i - 1)]).normalize();
      const s0 = v(Array.isArray(side[0]) || side[0]?.isVector3 ? side[i] : side);
      const s = s0.clone().addScaledVector(dir, -s0.dot(dir)).normalize();
      const t = new THREE.Vector3().crossVectors(dir, s);
      const [w, h] = typeof size === 'function' ? size(i / (n - 1)) : size;
      const at = (a, b) => P[i].clone().addScaledVector(s, (a * w) / 2).addScaledVector(t, (b * h) / 2);
      rings.push([at(-1, -1), at(1, -1), at(1, 1), at(-1, 1)]);
      if (i) len += P[i].distanceTo(P[i - 1]);
      vs.push([len / this.tile, w / this.tile, h / this.tile]);
    }
    for (let i = 0; i < n - 1; i++) {
      for (let e = 0; e < 4; e++) {
        const f = (e + 1) % 4;
        const wU = vs[i][1 + (e % 2)];
        const u = u0 + e * 0.27;
        this.quad(rings[i][e], rings[i][f], rings[i + 1][f], rings[i + 1][e], [[u, vs[i][0]], [u + wU, vs[i][0]], [u + wU, vs[i + 1][0]], [u, vs[i + 1][0]]], k);
      }
    }
    if (!opt.open) {
      const c = [[0, 0], [0.1, 0], [0.1, 0.1], [0, 0.1]];
      const a = rings[0];
      const b = rings[n - 1];
      this.quad(a[3], a[2], a[1], a[0], c, k);
      this.quad(b[0], b[1], b[2], b[3], c, k);
    }
  }

  // Box from its center, half sizes and an orthonormal frame [x, y, z].
  box(c, w, h, d, frame) {
    const C = v(c);
    const [X, Y] = frame ? frame.map(v) : [new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, 1, 0)];
    this.beam([C.clone().addScaledVector(Y, -h / 2), C.clone().addScaledVector(Y, h / 2)], [w, d], X);
  }

  // Round pole, radius r0 at a to r1 at b.
  pole(a, b, r0, r1, sides = 7, opt = {}) {
    const A = v(a);
    const B = v(b);
    const dir = new THREE.Vector3().subVectors(B, A);
    const L = dir.length();
    dir.normalize();
    const s = Math.abs(dir.y) > 0.9 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0);
    s.addScaledVector(dir, -s.dot(dir)).normalize();
    const t = new THREE.Vector3().crossVectors(dir, s);
    const u0 = this.rnd() * 3;
    const v0 = this.rnd() * 3;
    const k = 0.86 + 0.14 * this.rnd();
    const segs = opt.segs ?? 1;
    const bend = opt.bend ?? 0;
    const pt = (i, j) => {
      const f = j / segs;
      const g = (i / sides) * Math.PI * 2;
      const r = r0 + (r1 - r0) * f;
      const n = s.clone().multiplyScalar(Math.cos(g)).addScaledVector(t, Math.sin(g));
      const p = A.clone().addScaledVector(dir, L * f).addScaledVector(n, r);
      p.y -= bend * 4 * f * (1 - f);
      return [p, n, u0 + ((i / sides) * 6.28 * r0) / this.tile, v0 + (L * f) / this.tile];
    };
    for (let j = 0; j < segs; j++)
      for (let i = 0; i < sides; i++) {
        const q = [pt(i, j), pt(i + 1, j), pt(i + 1, j + 1), pt(i, j + 1)];
        for (const m of [0, 1, 2, 0, 2, 3]) this.vert(q[m][0], q[m][1], q[m][2], q[m][3], k);
      }
    for (let i = 1; i < sides - 1; i++) {
      for (const m of [0, i + 1, i]) this.vert(pt(m, 0)[0], dir.clone().negate(), m * 0.03, 0, k);
      for (const m of [0, i, i + 1]) this.vert(pt(m, segs)[0], dir, m * 0.03, 0, k);
    }
  }

  // Smooth surface from a grid of points: f(i, j) -> { p, u, v, k, tint, sheltered }. wrap: columns close on themselves.
  grid(ni, nj, f, { wrap = false, flip = false } = {}) {
    const g = [];
    for (let j = 0; j <= nj; j++) for (let i = 0; i <= ni; i++) g.push(f(i, j));
    const at = (i, j) => g[j * (ni + 1) + i];
    const nrm = g.map(() => new THREE.Vector3());
    const tris = [];
    const e1 = new THREE.Vector3();
    const e2 = new THREE.Vector3();
    for (let j = 0; j < nj; j++)
      for (let i = 0; i < ni; i++) {
        const a = j * (ni + 1) + i;
        const q = [a, a + 1, a + ni + 2, a + ni + 1];
        for (const T of [[q[0], q[1], q[2]], [q[0], q[2], q[3]]]) {
          const t = flip ? [T[0], T[2], T[1]] : T;
          e1.subVectors(g[t[1]].p, g[t[0]].p);
          e2.subVectors(g[t[2]].p, g[t[0]].p);
          const n = e1.clone().cross(e2);
          if (n.lengthSq() < 1e-14) continue;
          for (const m of t) nrm[m].add(n);
          tris.push(t);
        }
      }
    if (wrap)
      for (let j = 0; j <= nj; j++) {
        const a = nrm[j * (ni + 1)];
        const b = nrm[j * (ni + 1) + ni];
        a.add(b);
        b.copy(a);
      }
    for (const n of nrm) n.normalize();
    for (const t of tris) for (const m of t) {
      if (g[m].tint) this.tint = g[m].tint;
      this.sheltered = !!g[m].sheltered;
      this.vert(g[m].p, nrm[m], g[m].u, g[m].v, g[m].k ?? 1);
    }
    this.tint = [1, 1, 1];
    this.sheltered = false;
    return at;
  }

  // Ring (torus) around `axis`.
  ring(c, R, r, axisZ = [0, 0, 1], X = [1, 0, 0], nu = 20, nv = 6) {
    const C = v(c);
    const Z = v(axisZ);
    const A = v(X);
    const B = new THREE.Vector3().crossVectors(Z, A);
    this.grid(nu, nv, (i, j) => {
      const a = (i / nu) * Math.PI * 2;
      const b = (j / nv) * Math.PI * 2;
      const d = A.clone().multiplyScalar(Math.cos(a)).addScaledVector(B, Math.sin(a));
      return { p: C.clone().addScaledVector(d, R + r * Math.cos(b)).addScaledVector(Z, r * Math.sin(b)), u: a, v: b };
    });
  }

  get triangles() {
    return this.pos.length / 9;
  }

  geometry() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.pos, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(this.nor, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(this.uv, 2));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.col, 3));
    g.setAttribute('aDetail', new THREE.Float32BufferAttribute(this.det, 1));
    g.computeBoundingSphere();
    return g;
  }
}
