// Planar reflection of the live scene.
//
// Each frame the scene is drawn once more from the camera mirrored in the water plane, with the
// near clip plane laid on the water so nothing below the surface leaks in. The picture is then
// reduced into a small pyramid that halves only the height at each step. Reading a higher step
// gives a reflection smeared along the screen's vertical, which is how ripples stretch reflections
// at a low angle, at a fixed cost of two lookups whatever the length of the smear.
//
// The pyramid also carries, in alpha, one over the distance from the mirrored eye to whatever is
// reflected. The water shader uses it to keep reflections attached to the things that cast them:
// a reed's mirror image stays sharp and still at its foot and wobbles more toward its tip.

const LEVELS = 6; // pyramid steps above the full picture
const GUTTER = 2; // empty rows between steps in an atlas
const SIDE = 0.1; // sideways spread added per pyramid step, as a fraction of that step's vertical reach
const OVERSCAN = 1.08; // the mirror view is this much wider than the camera's, so bent lookups near the frame edge find something

const QUAD_VERT = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = position.xy * 0.5 + 0.5;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`;

// Halves the height: a 1-3-3-1 filter made of two bilinear lookups.
const REDUCE_FRAG = /* glsl */ `
precision highp float;
uniform sampler2D tSrc;
uniform vec4 uSrc;      // where the source step lives in its texture: scale, offset, lowest v, highest v
uniform float uTexel;   // one source row, in v
uniform float uSide;    // sideways offset of the two lookups, in u
varying vec2 vUv;
#ifdef FIRST
uniform highp sampler2D tDepth;
uniform vec4 uProjXY;   // mirror projection: [0][0], [1][1], [2][0], [2][1]
uniform vec4 uProjZ;    // its third row, which holds the oblique clip plane
float invDistance(vec2 uv) {
  float zb = textureLod(tDepth, uv, 0.0).r;
  if (zb >= 0.9999999) return 0.0; // sky
  vec2 r = (uv * 2.0 - 1.0 + uProjXY.zw) / uProjXY.xy;
  float t = uProjZ.w / (zb * 2.0 - 1.0 - uProjZ.x * r.x - uProjZ.y * r.y + uProjZ.z);
  return 1.0 / max(t * sqrt(dot(r, r) + 1.0), 0.05);
}
#endif
void main() {
  float v = vUv.y * uSrc.x + uSrc.y;
  vec2 a = vec2(vUv.x - uSide, clamp(v - 0.75 * uTexel, uSrc.z, uSrc.w));
  vec2 b = vec2(vUv.x + uSide, clamp(v + 0.75 * uTexel, uSrc.z, uSrc.w));
  vec4 c = 0.5 * (textureLod(tSrc, a, 0.0) + textureLod(tSrc, b, 0.0));
#ifdef FIRST
  c.a = 0.5 * (invDistance(vec2(vUv.x, v - 0.5 * uTexel)) + invDistance(vec2(vUv.x, v + 0.5 * uTexel)));
#endif
  gl_FragColor = c;
}`;

export function createReflection(ctx) {
  const { THREE, renderer } = ctx;

  const mirror = new THREE.PerspectiveCamera();
  mirror.name = 'water mirror camera';
  mirror.matrixAutoUpdate = false;
  mirror.layers.set(ctx.LAYERS.BOTH);
  mirror.layers.enable(ctx.LAYERS.REFLECTION_ONLY);

  // Shared with the water material by reference.
  const uniforms = {
    tRefl: { value: null },
    tPyrA: { value: null },
    tPyrB: { value: null },
    uLvl: { value: Array.from({ length: LEVELS + 1 }, () => new THREE.Vector4(1, 0, 0, 1)) },
    uTexMat: { value: new THREE.Matrix4() },
    uReflInfo: { value: new THREE.Vector2(1, 1) }, // focal length and height of the reflection image, pixels
  };

  const quadGeo = new THREE.BufferGeometry();
  quadGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3));
  const mk = (defines) =>
    new THREE.ShaderMaterial({
      defines,
      uniforms: {
        tSrc: { value: null },
        tDepth: { value: null },
        uSrc: { value: new THREE.Vector4(1, 0, 0, 1) },
        uTexel: { value: 1 },
        uSide: { value: 0 },
        uProjXY: { value: new THREE.Vector4() },
        uProjZ: { value: new THREE.Vector4() },
      },
      vertexShader: QUAD_VERT,
      fragmentShader: REDUCE_FRAG,
      depthTest: false,
      depthWrite: false,
      toneMapped: false,
    });
  const reduceFirst = mk({ FIRST: 1 });
  const reduce = mk({});
  const quad = new THREE.Mesh(quadGeo, reduce);
  quad.frustumCulled = false;
  const quadScene = new THREE.Scene();
  quadScene.add(quad);
  const quadCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

  ctx.passes?.push({ root: quadScene, camera: quadCam, mesh: quad, materials: [reduceFirst, reduce] });

  let target = null; // the mirrored scene
  let atlasA = null; // odd pyramid steps
  let atlasB = null; // even pyramid steps
  let rects = []; // per step: { atlas, y, h }
  let size = { w: 0, h: 0, samples: -1 };

  function disposeTargets() {
    for (const t of [target, atlasA, atlasB]) if (t) t.dispose();
    if (target && target.depthTexture) target.depthTexture.dispose();
    target = atlasA = atlasB = null;
  }

  function setSize(w, h, samples) {
    w = Math.max(8, Math.round(w));
    h = Math.max(8, Math.round(h));
    samples = Math.max(0, Math.min(samples | 0, renderer.capabilities.maxSamples || 0));
    if (target && size.w === w && size.h === h && size.samples === samples) return;
    disposeTargets();
    size = { w, h, samples };

    const depthTexture = new THREE.DepthTexture(w, h);
    target = new THREE.WebGLRenderTarget(w, h, {
      type: THREE.HalfFloatType,
      samples,
      depthBuffer: true,
      stencilBuffer: false,
      depthTexture,
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      generateMipmaps: false,
    });
    target.texture.name = 'water reflection';

    // Step i is h / 2^i rows tall and as wide as the picture. Odd steps stack in one atlas and
    // even steps in the other, so every step reads the atlas it is not written to.
    rects = [{ atlas: null, y: 0, h }];
    const tall = [0, 0];
    let rows = h;
    for (let i = 1; i <= LEVELS; i++) {
      rows = Math.max(1, Math.ceil(rows / 2));
      const which = i & 1; // 1: atlas A, 0: atlas B
      rects.push({ atlas: which, y: tall[which], h: rows });
      tall[which] += rows + GUTTER;
    }
    const opt = { type: THREE.HalfFloatType, depthBuffer: false, stencilBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: false };
    atlasA = new THREE.WebGLRenderTarget(w, Math.max(1, tall[1]), opt);
    atlasB = new THREE.WebGLRenderTarget(w, Math.max(1, tall[0]), opt);
    atlasA.scissorTest = atlasB.scissorTest = true;

    uniforms.tRefl.value = target.texture;
    uniforms.tPyrA.value = atlasA.texture;
    uniforms.tPyrB.value = atlasB.texture;
    uniforms.uLvl.value[0].set(1, 0, 0.5 / h, 1 - 0.5 / h);
    for (let i = 1; i <= LEVELS; i++) {
      const r = rects[i];
      const H = (r.atlas ? atlasA : atlasB).height;
      uniforms.uLvl.value[i].set(r.h / H, r.y / H, (r.y + 0.5) / H, (r.y + r.h - 0.5) / H);
    }
  }

  // Places the mirror camera for `camera` and a water surface at height `level`.
  function placeMirror(camera, level) {
    const e = camera.matrixWorld.elements;
    // The camera's frame mirrored in the plane, with its X axis flipped so it stays right-handed.
    mirror.matrix.set(
      -e[0], e[4], e[8], e[12],
      e[1], -e[5], -e[9], 2 * level - e[13],
      -e[2], e[6], e[10], e[14],
      0, 0, 0, 1,
    );
    mirror.matrix.decompose(mirror.position, mirror.quaternion, mirror.scale);
    mirror.matrixWorld.copy(mirror.matrix);
    mirror.matrixWorldInverse.copy(mirror.matrixWorld).invert();
    mirror.near = camera.near;
    mirror.far = camera.far;
    mirror.fov = camera.fov;
    mirror.aspect = camera.aspect;

    const pm = mirror.projectionMatrix.copy(camera.projectionMatrix);
    const p = pm.elements;
    for (const i of [0, 4, 8, 12, 1, 5, 9, 13]) p[i] /= OVERSCAN;
    // World position to reflection texture coordinates. Uses the plain projection: the oblique
    // clip plane below only changes depth.
    uniforms.uTexMat.value.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1).multiply(pm).multiply(mirror.matrixWorldInverse);
    uniforms.uReflInfo.value.set(0.5 * size.h * Math.abs(p[5]), size.h);

    // Oblique near plane on the water (Lengyel): keep what is above the surface.
    const m = mirror.matrixWorld.elements;
    const cx = m[1], cy = m[5], cz = m[9]; // world up, in the mirror camera's axes
    const cw = m[13] - level + 0.003; // a few millimeters under the surface, against cracks at the waterline
    const qx = (Math.sign(cx) + p[8]) / p[0];
    const qy = (Math.sign(cy) + p[9]) / p[5];
    const qw = (1 + p[10]) / p[14];
    const s = 2 / (cx * qx + cy * qy - cz + cw * qw);
    p[2] = cx * s;
    p[6] = cy * s;
    p[10] = cz * s + 1;
    p[14] = cw * s;
    mirror.projectionMatrixInverse.copy(pm).invert();
    reduceFirst.uniforms.uProjXY.value.set(p[0], p[5], p[8], p[9]);
    reduceFirst.uniforms.uProjZ.value.set(p[2], p[6], p[10], p[14]);
  }

  const savedColor = new THREE.Color();

  // Draws the mirrored scene and its pyramid. Returns false when there is nothing to reflect.
  function render(scene, camera, level) {
    if (!target) return false;
    camera.updateMatrixWorld();
    const e = camera.matrixWorld.elements;
    if (e[13] <= level + 0.02) return false; // camera at or under the surface
    // No water in view when even the lowest corner of the frame looks above the horizon.
    const pe = camera.projectionMatrix.elements;
    const lowest = -Math.abs(e[1]) * ((1 + Math.abs(pe[8])) / pe[0]) - Math.abs(e[5]) * ((1 + Math.abs(pe[9])) / pe[5]) - e[9];
    if (camera.isPerspectiveCamera && lowest >= 0) return false;
    placeMirror(camera, level);

    const prevTarget = renderer.getRenderTarget();
    const prevFace = renderer.getActiveCubeFace();
    const prevMip = renderer.getActiveMipmapLevel();
    const prevXr = renderer.xr.enabled;
    const prevShadows = renderer.shadowMap.autoUpdate;
    const prevAutoClear = renderer.autoClear;
    renderer.getClearColor(savedColor);
    const prevAlpha = renderer.getClearAlpha();
    const prevPass = ctx.pass;

    renderer.xr.enabled = false;
    renderer.shadowMap.autoUpdate = false;
    renderer.autoClear = false;
    renderer.setClearColor(0x000000, 1);
    try {
      ctx.pass = 'reflection';
      renderer.setRenderTarget(target);
      renderer.clear(true, true, false);
      ctx.culler.run(mirror);
      renderer.render(scene, mirror);
      ctx.pass = prevPass;

      for (let i = 1; i <= LEVELS; i++) {
        const src = rects[i - 1];
        const dst = rects[i];
        const srcRT = i === 1 ? target : src.atlas ? atlasA : atlasB;
        const dstRT = dst.atlas ? atlasA : atlasB;
        const mat = i === 1 ? reduceFirst : reduce;
        mat.uniforms.tSrc.value = srcRT.texture;
        mat.uniforms.uSrc.value.copy(uniforms.uLvl.value[i - 1]);
        if (i === 1) {
          mat.uniforms.uSrc.value.set(1, 0, 0, 1);
          mat.uniforms.tDepth.value = target.depthTexture;
        }
        mat.uniforms.uTexel.value = 1 / srcRT.height;
        // Ripples also spread a reflection sideways, about a tenth as far as they stretch it at the
        // photo's low angle. Still water uses the first three steps only and those stay purely
        // vertical, so mirrored stems and flanks keep their sharp sides. From the fourth step on
        // (ruffled water) the two lookups sit a little apart, leaning the other way each step.
        mat.uniforms.uSide.value = i >= 4 ? ((i & 1 ? 1 : -1) * SIDE * 2 ** i) / size.w : 0;
        quad.material = mat;
        dstRT.viewport.set(0, dst.y, size.w, dst.h);
        dstRT.scissor.set(0, dst.y, size.w, dst.h);
        renderer.setRenderTarget(dstRT);
        renderer.render(quadScene, quadCam);
      }
    } finally {
      ctx.pass = prevPass;
      renderer.setRenderTarget(prevTarget, prevFace, prevMip);
      renderer.xr.enabled = prevXr;
      renderer.shadowMap.autoUpdate = prevShadows;
      renderer.autoClear = prevAutoClear;
      renderer.setClearColor(savedColor, prevAlpha);
    }
    return true;
  }

  function dispose() {
    disposeTargets();
    quadGeo.dispose();
    reduce.dispose();
    reduceFirst.dispose();
  }

  return { uniforms, mirror, setSize, render, dispose, levels: LEVELS, overscan: OVERSCAN, get target() { return target; }, get atlases() { return [atlasA, atlasB]; } };
}
