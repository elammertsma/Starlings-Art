// The parts that never move, painted once.
//
// The land, the far trees, the props and the mills without their sails look the same in every frame
// for as long as the camera stands still and no setting changes. They are drawn once into a picture of their
// own, colors and depth, finer than the full picture; from then on one flat pass puts them back into
// every frame, at their own depth, so plants and sails in front of them and water behind the banks
// come out as before. Works together with gathered frames (core/temporal.js): each frame picks the
// points of the stored picture its shift asks for, and the gathering smooths the edges.
//
// The light of the sky is worked out anew now and then as the clouds drift: the picture is then repainted
// in upright strips, one a frame, so that no frame has to carry it all.
import * as THREE from 'three';

const FINER = 1.5; // times the full picture's size, by width
const LARGEST = 2800; // widest it gets, in pixels
const REST = 6; // frames the camera has to stand still first
const STRIPS = 6;
const LAYER = 3;

export function createStill(ctx) {
  const { scene, renderer, LAYERS } = ctx;
  let meshes = null;
  let target = null;
  let full = { w: 0, h: 0 }; // what the whole frame would measure; the picture holds its lower rows
  let rest = 0;
  let strip = 0; // next strip to paint; STRIPS: all done
  let complete = false; // every strip has been painted since the last change
  let envSeen = -1;
  const cam = new THREE.PerspectiveCamera();
  const uniforms = {
    tColor: { value: null },
    tDepth: { value: null },
    uFine: { value: new THREE.Vector3() }, // the whole frame's size in this picture's pixels, and the rows it holds
    uShift: { value: null },
    uSmall: { value: null },
  };
  const material = new THREE.ShaderMaterial({
    name: 'still parts',
    uniforms,
    vertexShader: /* glsl */ `
uniform vec3 uFine;
void main() {
  // The lower part of the frame, as high as the stored picture reaches and a pixel or two more.
  gl_Position = vec4(position.x, mix(-1.0, min(1.0, 2.0 * uFine.z / uFine.y - 0.99), position.y * 0.5 + 0.5), 0.0, 1.0);
}`,
    fragmentShader: /* glsl */ `
precision highp float;
uniform highp sampler2D tColor;
uniform highp sampler2D tDepth;
uniform vec3 uFine;
uniform vec2 uShift; // of this frame, in its own pixels
uniform vec2 uSmall; // size this frame is drawn at
void main() {
  vec2 at = (gl_FragCoord.xy - uShift) / uSmall * uFine.xy;
  ivec2 p = clamp(ivec2(floor(at)), ivec2(0), ivec2(uFine.xy) - 1);
  if (float(p.y) >= uFine.z) discard;
  float depth = texelFetch(tDepth, p, 0).r;
  if (depth >= 1.0) discard; // the sky
  gl_FragDepth = depth;
  gl_FragColor = vec4(texelFetch(tColor, p, 0).rgb, 1.0);
}`,
    toneMapped: false,
  });
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
  quad.name = 'still parts';
  quad.frustumCulled = false;
  quad.renderOrder = 10; // where the ground is drawn: after the plants, which hide much of it
  quad.layers.set(LAYERS.MAIN_ONLY);
  quad.visible = false;
  scene.add(quad);

  // The picture lives in the graphics card's memory only.
  renderer.domElement.addEventListener('webglcontextrestored', () => (rest = 0));

  function collect() {
    meshes = [];
    ctx.modules.terrain?.group?.traverse((o) => o.isMesh && meshes.push(o));
    const turning = new Set();
    for (const r of ctx.modules.windmills?.rotors || []) r.traverse((o) => turning.add(o));
    ctx.modules.windmills?.group?.traverse((o) => o.isMesh && !turning.has(o) && !o.material.transparent && meshes.push(o));
    for (const light of [ctx.sunLight, ctx.fillLight]) light.layers.enable(LAYER);
  }

  // The highest row any of the parts reaches: the mills' caps, and trees up to a tenth over the horizon.
  const v = new THREE.Vector3();
  function reach(camera) {
    let top = 0;
    camera.getWorldDirection(v);
    v.y = 0;
    v.normalize().multiplyScalar(5000).add(camera.position);
    v.y = 0;
    top = v.project(camera).y * 0.5 + 0.6;
    for (const m of ctx.CONFIG.MILLS) {
      v.set(m.x, m.ground * 1.8 + m.hub + 7, m.z);
      const front = v.clone().applyMatrix4(camera.matrixWorldInverse).z < 0;
      if (front) top = Math.max(top, v.project(camera).y * 0.5 + 0.5);
    }
    return Math.min(1, Math.max(0.05, top));
  }

  function allocate(camera) {
    const k = Math.min(FINER, LARGEST / ctx.size.width);
    const w = Math.round(ctx.size.width * k);
    const h = Math.round(ctx.size.height * k);
    const rows = Math.min(h, Math.ceil((reach(camera) * h) / 32) * 32);
    if (!target || target.width !== w || target.height !== rows || full.h !== h) {
      release();
      const depthTexture = new THREE.DepthTexture(w, rows);
      target = new THREE.WebGLRenderTarget(w, rows, { type: THREE.HalfFloatType, depthTexture, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, generateMipmaps: false });
      target.scissorTest = true;
      full = { w, h };
      uniforms.tColor.value = target.texture;
      uniforms.tDepth.value = depthTexture;
      uniforms.uFine.value.set(w, h, rows);
    }
  }

  function release() {
    if (target) {
      target.depthTexture.dispose();
      target.dispose();
    }
    target = null;
    complete = false;
  }

  function paint(camera, i) {
    cam.copy(camera, false);
    cam.layers.set(LAYER);
    cam.setViewOffset(full.w, full.h, 0, full.h - target.height, target.width, target.height);
    cam.updateMatrixWorld(true);
    const x0 = Math.floor((target.width * i) / STRIPS);
    const x1 = Math.floor((target.width * (i + 1)) / STRIPS);
    target.scissor.set(x0, 0, x1 - x0, target.height);
    for (const mesh of meshes) mesh.layers.enable(LAYER);
    const was = renderer.autoClear;
    renderer.autoClear = false;
    renderer.setRenderTarget(target);
    renderer.clear(true, true, false);
    ctx.uniforms.uGather.value = 1; // no soft edges by coverage here either
    renderer.render(scene, cam);
    ctx.uniforms.uGather.value = 0;
    renderer.setRenderTarget(null);
    renderer.autoClear = was;
  }

  return {
    // Call after the culler has chosen what the camera sees and before the main picture is drawn.
    // same: neither the camera nor a setting changed since the frame before. Returns a function that
    // puts everything back after the main picture.
    before(camera, temporal, same) {
      if (!temporal || !ctx.quality.still || ctx.isShot) {
        if (target) release();
        rest = 0;
        return null;
      }
      if (!meshes) collect();
      rest = same ? rest + 1 : 0;
      if (rest < REST) {
        complete = false;
        strip = 0;
        return null;
      }
      if (rest === REST) allocate(camera);
      if (strip >= STRIPS && envSeen !== ctx.envEpoch) strip = 0;
      if (strip < STRIPS) {
        if (strip === 0) envSeen = ctx.envEpoch;
        paint(camera, strip++);
        if (strip === STRIPS) complete = true;
      }
      if (!complete) return null;
      uniforms.uShift.value = temporal.uniforms.uShift.value;
      uniforms.uSmall.value = temporal.uniforms.uSmall.value;
      const hidden = meshes.filter((m) => m.visible);
      for (const m of hidden) m.visible = false;
      quad.visible = true;
      return () => {
        for (const m of hidden) m.visible = true;
        quad.visible = false;
      };
    },
    get active() {
      return complete;
    },
    get target() {
      return target;
    },
  };
}
