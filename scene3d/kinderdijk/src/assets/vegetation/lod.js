// Plants by distance (Quality tab, "Plants by distance"; vegetation.js decides which plant gets what):
//   near      every plant with its full model
//   farther   every second plant, its parts twice as wide (widenGeometry): half the triangles, the same cover.
//             A bush keeps standing and loses every second leaf instead.
//   farthest  neighbors are grouped into clumps (clumpGroups) and a clump is drawn as one flat picture that
//             turns to the viewer, leans with the ground and bends in the wind (the plant material's
//             KD_SPRITE variant). The pictures are made here, at load, from the plant models themselves
//             (createClumpBaker): a clump of the scene's own plants as it stands, seen from the photo's
//             viewpoint. Nothing comes from the photo or from outside.
// Distances count from the photo's viewpoint (ctx.eye): the levels are laid out once, not per frame.
import { coverGlsl } from './material.js';
import { shareGeometry } from '../../core/chunks.js';

export const TILE = 128; // a clump picture is this many pixels square

// The same model with every thin part `factor` times as wide. A part is thin when it has a middle line and
// a width (aSide); a solid body (a hummock's dome, the floor of a patch of turf) is made that much wider on
// the ground instead. fromIndex: only what the index draws from there on (a bush's leaves, which follow
// its branches), and no solid bodies.
export function widenGeometry(THREE, geometry, factor, fromIndex = 0) {
  const pos = geometry.attributes.position;
  const side = geometry.attributes.aSide;
  const index = geometry.index.array;
  const n = pos.count;
  const parent = new Int32Array(n);
  for (let i = 0; i < n; i++) parent[i] = i;
  const find = (i) => {
    while (parent[i] !== i) {
      parent[i] = parent[parent[i]];
      i = parent[i];
    }
    return i;
  };
  for (let i = 0; i < index.length; i += 3) {
    const a = find(index[i]);
    parent[find(index[i + 1])] = a;
    parent[find(index[i + 2])] = a;
  }
  const S = new Float32Array(side.array);
  const P = new Float32Array(pos.array);
  const thin = new Uint8Array(n);
  for (let v = 0; v < n; v++) if (Math.abs(S[v * 3]) + Math.abs(S[v * 3 + 1]) + Math.abs(S[v * 3 + 2]) > 1e-9) thin[find(v)] = 1;
  const used = new Uint8Array(n);
  for (let i = fromIndex; i < index.length; i++) used[index[i]] = 1;
  for (let v = 0; v < n; v++) {
    if (!used[v]) continue;
    if (thin[find(v)]) {
      for (let k = 0; k < 3; k++) {
        P[v * 3 + k] += (factor - 1) * S[v * 3 + k];
        S[v * 3 + k] *= factor;
      }
    } else if (!fromIndex) {
      P[v * 3] *= factor;
      P[v * 3 + 2] *= factor;
    }
  }
  const g = shareGeometry(THREE, geometry);
  g.setAttribute('position', new THREE.BufferAttribute(P, 3));
  g.setAttribute('aSide', new THREE.BufferAttribute(S, 3));
  g.computeBoundingSphere();
  g.computeBoundingBox();
  return g;
}

// Groups plants into clumps of neighbors. items: places in the list. across, depth: where each stands as
// seen from the eye, in meters sideways and away. size(d), wide(d), deep(d): how many plants a clump holds
// at distance d and the most it spans. A group is halved at its middle plant, along its longer side, until
// it fits. Returns arrays of places.
export function clumpGroups(items, across, depth, size, wide, deep) {
  const out = [];
  const stack = [Array.from(items)];
  while (stack.length) {
    const s = stack.pop();
    let a0 = Infinity;
    let a1 = -Infinity;
    let d0 = Infinity;
    let d1 = -Infinity;
    for (const r of s) {
      a0 = Math.min(a0, across[r]);
      a1 = Math.max(a1, across[r]);
      d0 = Math.min(d0, depth[r]);
      d1 = Math.max(d1, depth[r]);
    }
    const d = (d0 + d1) / 2;
    const w = (a1 - a0) / wide(d);
    const l = (d1 - d0) / deep(d);
    if (s.length > 1 && (s.length > 1.5 * size(d) || w > 1 || l > 1)) {
      const key = w >= l ? across : depth;
      s.sort((p, q) => key[p] - key[q] || p - q);
      const h = s.length >> 1;
      stack.push(s.slice(0, h), s.slice(h));
    } else {
      out.push(s);
    }
  }
  return out;
}

// One clump as the eye sees it. eye: { x, y, z }. inst: the kind's plants (see addMesh in vegetation.js).
// ranks: the clump's plants. box: the model's bounding box. Returns where the picture of this clump stands
// (its foot at the plant nearest to the eye, so the ground in front never covers it), how the ground lies
// under it, and how large it is.
export function clumpPlace(eye, inst, ranks, box) {
  const { xs, ys, zs, sizes } = inst;
  const n = ranks.length;
  let cx = 0;
  let cz = 0;
  let cy = 0;
  let sx = 0;
  let sy = 0;
  for (const r of ranks) {
    cx += xs[r] / n;
    cz += zs[r] / n;
    cy += ys[r] / n;
    sx += sizes[r * 2] / n;
    sy += sizes[r * 2 + 1] / n;
  }
  const dc = Math.hypot(cx - eye.x, cz - eye.z) || 1;
  const fx = (cx - eye.x) / dc; // away from the eye, level
  const fz = (cz - eye.z) / dc;
  const ax = -fz; // across, as the plant shader turns a strip (cross(up, to the camera))
  const az = fx;
  let a0 = Infinity;
  let a1 = -Infinity;
  let d0 = Infinity;
  let d1 = -Infinity;
  let saa = 0;
  let say = 0;
  let sdd = 0;
  let sdy = 0;
  for (const r of ranks) {
    const a = (xs[r] - cx) * ax + (zs[r] - cz) * az;
    const d = (xs[r] - eye.x) * fx + (zs[r] - eye.z) * fz;
    a0 = Math.min(a0, a);
    a1 = Math.max(a1, a);
    d0 = Math.min(d0, d);
    d1 = Math.max(d1, d);
    saa += a * a;
    say += a * (ys[r] - cy);
    sdd += (d - dc) * (d - dc);
    sdy += (d - dc) * (ys[r] - cy);
  }
  // How the ground lies under the clump: its rise across and away, from the plants' own feet. Plants that
  // stand close together say little about it: the slope is taken the flatter, the less they are spread.
  const clamp = (v, m) => Math.max(-m, Math.min(m, v));
  const lieAcross = clamp(say / (saa + 0.3 * n), 0.4);
  const lieAway = clamp(sdy / (sdd + 0.3 * n), 0.4);
  const y = cy - lieAway * (dc - d0);
  const pitch = Math.atan2(eye.y - y, d0);
  const tall = (box.max.y - Math.min(0, box.min.y)) * sy;
  return {
    n, x: eye.x + fx * d0, y, z: eye.z + fz * d0, fx, fz, ax, az, front: d0,
    spread: a1 - a0, deep: d1 - d0, sx, sy, pitch, lieAcross,
    // How high it stands in the view: its plants, and the ground it covers.
    rise: tall + (d1 - d0) * Math.max(0, Math.sin(pitch) + lieAway),
  };
}

// Makes the clump pictures. Two layered textures, one layer a picture:
//   A  color (times coverage) and coverage      B  openness to the sky, thinness (both times coverage), coverage
// A picture is drawn large with hard edges and then averaged down, which gives soft, true coverage.
export function createClumpBaker(ctx, clumpUniforms) {
  const { THREE, renderer, groundHeight } = ctx;
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 100);
  const uniforms = {
    uBakeMode: { value: 0 },
    uBakeToCam: { value: new THREE.Vector3(0, 0, 1) },
    uBakeWidth: { value: 0.05 }, // smallest full width of a part, in meters, at the distance the clump stands at
    uBakeTone: { value: 0 },
    uBakeLie: { value: new THREE.Vector3() }, // the way across the clump (x, z) and how much its ground rises that way
  };
  const material = new THREE.ShaderMaterial({
    uniforms,
    side: THREE.DoubleSide,
    vertexColors: true,
    vertexShader: /* glsl */ `
attribute vec3 aSide;
attribute vec4 aBend;
attribute vec3 aMisc;
attribute vec3 aSoft;
attribute vec4 iPlant;
attribute vec3 iGround; // the ground around the plant: its height at x = z = 0 and its rise along x and z
uniform vec3 uBakeToCam;
uniform float uBakeWidth;
uniform float uBakeTone;
uniform vec3 uBakeLie;
varying vec4 vSoft;
varying vec3 vAlbedo;
varying vec2 vAux;
varying float vAbove;
void main() {
  // The plant as the plant material places it (vegetation/material.js), in still air.
  vec3 kdRoot = instanceMatrix[3].xyz;
  vec3 kdAxis = position - aSide;
  mat3 kdInst = mat3(instanceMatrix);
  vec3 kdWorldAxis = kdInst * kdAxis;
  vec3 kdSide = kdInst * aSide;
  float kdNarrow = 0.5 * uBakeWidth / (abs(aMisc.y) * length(kdInst[0]));
  float kdBlur = max(abs(aSoft.z) - 1.0, 0.0);
  float kdKeep = kdBlur > 0.0 ? 1.0 : 1.0 - smoothstep(0.15, 0.4, kdNarrow);
  float kdWide = clamp(kdNarrow * (1.0 + 2.0 * kdBlur), 1.0, 24.0);
  float kdEdge = min(abs(aSoft.z), 0.8);
  vSoft = vec4(aSoft.xy, sign(aSoft.z) * kdEdge * kdKeep, 0.0);
  if (aMisc.y < 0.0) kdSide = normalize(cross(vec3(0.0, 1.0, 0.0), uBakeToCam)) * aSide.x * length(kdInst[0]);
  float kdH = aBend.x;
  float kdOwn = 6.2832 * fract(iPlant.x * 7.31);
  kdWorldAxis.xz += vec2(cos(kdOwn), sin(kdOwn)) * ((aMisc.x < 0.0 ? 0.08 : aMisc.x) * 0.8 * fract(iPlant.x * 31.7) * kdH * kdH * length(kdInst[1]));
  float kdTop = clamp(kdH, 0.0, 1.0);
  float open = aMisc.z < 0.0
    ? -aMisc.z * mix(0.7, 1.0, iPlant.w)
    : aMisc.z * mix(mix(0.3, 1.0, iPlant.w), 1.0, kdTop * kdTop * 0.75) * mix(0.55, 1.0, smoothstep(0.0, 0.5, kdTop));
  vAux = vec2(open, aBend.z);
  // Lighter and darker plants within the clump; the clump's own tone is added when it is drawn.
  vAlbedo = color * exp2((iPlant.y - uBakeTone) * 0.55);
  // Without the ground's slope across the clump: the card leans with the ground it is drawn on.
  vec3 at = kdRoot + kdWorldAxis + kdSide * kdWide;
  vAbove = at.y - iGround.x - dot(at.xz, iGround.yz);
  at.y -= uBakeLie.z * dot(at.xz, uBakeLie.xy);
  gl_Position = projectionMatrix * viewMatrix * vec4(at, 1.0);
}`,
    fragmentShader: /* glsl */ `
uniform float uBakeMode;
varying vec4 vSoft;
varying vec3 vAlbedo;
varying vec2 vAux;
varying float vAbove;
void main() {
  if (vAbove < 0.0) discard; // what the ground hides is not in the picture, which stands in front of that ground
${coverGlsl('vSoft')}
  if (kdCover < 0.5) discard;
  gl_FragColor = uBakeMode < 0.5 ? vec4(vAlbedo, 1.0) : vec4(clamp(vAux, 0.0, 1.0), 0.0, 1.0);
}`,
  });
  let A = null;
  let B = null;
  let layers = 0;
  const m4 = new THREE.Matrix4();
  const color = new THREE.Color();

  // Room for `count` pictures. True when the textures were made anew (every picture has to be made again).
  function reserve(count) {
    if (A && count <= layers) return false;
    for (const t of [A, B]) if (t) t.dispose();
    layers = Math.max(8, Math.ceil(count / 8) * 8);
    const opts = { depthBuffer: true, stencilBuffer: false, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter };
    A = new THREE.WebGLArrayRenderTarget(TILE, TILE, layers, { ...opts, type: THREE.HalfFloatType });
    B = new THREE.WebGLArrayRenderTarget(TILE, TILE, layers, { ...opts, type: THREE.UnsignedByteType });
    for (const t of [A, B]) {
      t.texture.wrapS = THREE.RepeatWrapping; // a wide clump repeats its picture across
      t.texture.wrapT = THREE.ClampToEdgeWrapping;
    }
    clumpUniforms.tClumpA.value = A.texture;
    clumpUniforms.tClumpB.value = B.texture;
    return true;
  }

  // Draws the clump `ranks` of a kind into picture `layer`. place: from clumpPlace. widthAngle: the plant
  // material's smallest width of a part, as an angle. drawCount: how much of the model's index to draw.
  // last: this is the last picture for now. The smaller copies (mipmaps) of all pictures are made then, at once.
  // Returns the picture's size in the world: { w, h, y0 } (y0: its lower edge against the clump's foot).
  function bake(layer, geometry, inst, ranks, place, widthAngle, drawCount, last) {
    A.texture.generateMipmaps = B.texture.generateMipmaps = last;
    const { xs, ys, zs, matrices, data } = inst;
    const n = ranks.length;
    const geo = shareGeometry(THREE, geometry);
    geo.setDrawRange(0, Math.min(geometry.index.count, drawCount));
    const mesh = new THREE.InstancedMesh(geo, material, n);
    const own = new Float32Array(n * 4);
    const lie = new Float32Array(n * 3);
    let tone = 0;
    const p = place.pitch;
    const f = [place.fx * Math.cos(p), -Math.sin(p), place.fz * Math.cos(p)]; // the way the eye looks at the clump
    const up = [place.fx * Math.sin(p), Math.cos(p), place.fz * Math.sin(p)];
    const P = geometry.attributes.position.array;
    const pad = widthAngle * place.front; // thin parts are drawn at least this wide
    let r1 = 0;
    let u0 = Infinity;
    let u1 = -Infinity;
    let reach = 0;
    ranks.forEach((r, i) => {
      m4.fromArray(matrices, r * 16);
      m4.elements[12] = xs[r] - place.x;
      m4.elements[13] = ys[r] - place.y;
      m4.elements[14] = zs[r] - place.z;
      mesh.setMatrixAt(i, m4);
      own.set(data.subarray(r * 4, r * 4 + 4), i * 4);
      tone += data[r * 4 + 1] / n;
      const g = groundHeight(xs[r], zs[r]);
      const gx = (groundHeight(xs[r] + 0.4, zs[r]) - groundHeight(xs[r] - 0.4, zs[r])) / 0.8;
      const gz = (groundHeight(xs[r], zs[r] + 0.4) - groundHeight(xs[r], zs[r] - 0.4)) / 0.8;
      lie.set([g - place.y - gx * (xs[r] - place.x) - gz * (zs[r] - place.z), gx, gz], i * 3);
      // The picture is cut to what the plants reach, so its pixels are not spent on air.
      const e = m4.elements;
      for (let v = 0; v < P.length; v += 3) {
        const x = e[0] * P[v] + e[4] * P[v + 1] + e[8] * P[v + 2] + e[12];
        const z = e[2] * P[v] + e[6] * P[v + 1] + e[10] * P[v + 2] + e[14];
        const a = x * place.ax + z * place.az;
        const y = e[1] * P[v] + e[5] * P[v + 1] + e[9] * P[v + 2] + e[13] - place.lieAcross * a;
        const u = x * up[0] + y * up[1] + z * up[2];
        r1 = Math.max(r1, Math.abs(a));
        u0 = Math.min(u0, u);
        u1 = Math.max(u1, u);
        reach = Math.max(reach, Math.hypot(x, y, z));
      }
    });
    r1 += pad + 0.02;
    u0 -= pad * 0.5 + 0.01;
    u1 += pad + 0.02;
    geo.setAttribute('iPlant', new THREE.InstancedBufferAttribute(own, 4));
    geo.setAttribute('iGround', new THREE.InstancedBufferAttribute(lie, 3));
    mesh.frustumCulled = false;
    scene.add(mesh);
    const far = reach + 10;
    camera.left = -r1;
    camera.right = r1;
    camera.bottom = u0;
    camera.top = u1;
    camera.near = 0.01;
    camera.far = 2 * far;
    camera.position.set(-f[0] * far, -f[1] * far, -f[2] * far);
    camera.up.set(0, 1, 0);
    camera.lookAt(0, 0, 0);
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld(true);
    uniforms.uBakeToCam.value.set(-f[0], -f[1], -f[2]);
    uniforms.uBakeWidth.value = pad;
    uniforms.uBakeTone.value = tone;
    uniforms.uBakeLie.value.set(place.ax, place.az, place.lieAcross);
    const prevTarget = renderer.getRenderTarget();
    const prevAlpha = renderer.getClearAlpha();
    renderer.getClearColor(color);
    renderer.setClearColor(0x000000, 0);
    for (const mode of [0, 1]) {
      uniforms.uBakeMode.value = mode;
      renderer.setRenderTarget(mode ? B : A, layer);
      renderer.clear();
      renderer.render(scene, camera);
    }
    renderer.setRenderTarget(prevTarget);
    renderer.setClearColor(color, prevAlpha);
    scene.remove(mesh);
    for (const name of Object.keys(geo.attributes)) if (name !== 'iPlant' && name !== 'iGround') geo.deleteAttribute(name);
    geo.setIndex(null);
    geo.dispose();
    mesh.dispose();
    const cos = Math.cos(p);
    return { w: 2 * r1, h: (u1 - u0) / cos, y0: u0 / cos };
  }

  return {
    reserve,
    bake,
    // For tests: a picture's openness, thinness and coverage as bytes (RGBA, bottom row first).
    read(layer) {
      const out = new Uint8Array(TILE * TILE * 4);
      const prev = renderer.getRenderTarget();
      renderer.setRenderTarget(B, layer);
      renderer.readRenderTargetPixels(B, 0, 0, TILE, TILE, out);
      const color = new Uint16Array(TILE * TILE * 4);
      renderer.setRenderTarget(A, layer);
      renderer.readRenderTargetPixels(A, 0, 0, TILE, TILE, color);
      renderer.setRenderTarget(prev);
      return { aux: out, color };
    },
    get layers() {
      return layers;
    },
    dispose() {
      for (const t of [A, B]) if (t) t.dispose();
      A = B = null;
      layers = 0;
      material.dispose();
    },
  };
}

// The card a clump picture is drawn on: one unit wide and high, in two steps so that it can bend.
// The plant shader turns it to the viewer (a strip: aMisc.y below 0) and takes its size from the instance.
export function clumpCard(THREE) {
  const rows = 3;
  const pos = [];
  const nor = [];
  const col = [];
  const side = [];
  const bend = [];
  const misc = [];
  const soft = [];
  const index = [];
  for (let j = 0; j < rows; j++) {
    const y = j / (rows - 1);
    for (const sx of [-1, 1]) {
      pos.push(sx * 0.5, y, 0);
      nor.push(0, 0, 1);
      col.push(1, 1, 1);
      side.push(sx * 0.5, 0, 0);
      bend.push(y, 0, 0, 0);
      misc.push(0, -0.5, 1);
      soft.push(sx, 0, 0);
    }
    if (j) {
      const a = (j - 1) * 2;
      index.push(a, a + 1, a + 2, a + 2, a + 1, a + 3);
    }
  }
  const g = new THREE.BufferGeometry();
  const f = (name, arr, n) => g.setAttribute(name, new THREE.Float32BufferAttribute(arr, n));
  f('position', pos, 3);
  f('normal', nor, 3);
  f('color', col, 3);
  f('aSide', side, 3);
  f('aBend', bend, 4);
  f('aMisc', misc, 3);
  f('aSoft', soft, 3);
  g.setIndex(index);
  g.computeBoundingSphere();
  g.computeBoundingBox();
  return g;
}
