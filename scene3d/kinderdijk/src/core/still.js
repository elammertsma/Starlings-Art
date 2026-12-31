// The parts that never move, painted once.
//
// The land, the far trees, the props and the mills without their sails look the same in every frame
// for as long as the camera stands still and no setting changes. They are painted into a picture of their
// own, colors, how much of each pixel they cover, and depth; from then on one flat pass puts them back
// into every frame, at their own depth, so plants and sails in front of them and water behind the banks
// come out as before.
//
// Every pixel of that picture is the mean of TAKES drawings, each shifted by another part of a pixel, so
// its edges are as smooth as eight samples a pixel make them. (Until 0.92 it was one drawing on a somewhat finer
// grid. Gathering frames, core/temporal.js, cannot smooth what is stored: every frame picks from the same
// points, so the mills' bodies and struts had stairs along them while everything around them was smooth.)
// Where the parts cover a pixel in part, the flat pass draws it in that share of the frames, and what is
// behind shows in the others: the gathering makes the soft edge of it, against whatever moves there.
//
// It is painted in upright strips, one take of one strip a frame, so that no frame has to carry it all. The light
// of the sky is worked out anew now and then as the clouds drift, and the picture then painted again.
import * as THREE from 'three';
import { DITHER } from './shared.js';

const LARGEST = 2800; // widest it gets, in pixels: else the size of the full picture
const REST = 6; // frames the camera has to stand still first
const STRIPS = 3;
// Where each take is drawn, in pixels: spread over an area 1.4 pixels across, each eighth of its width and of its
// height once. That is about a pixel of the frames as they are drawn (drawScale), so the edges come out as soft
// as those of the sails and plants around them.
const TAKES = [[1, -3], [-1, 3], [5, 1], [-3, -5], [-5, 5], [-7, -1], [3, 7], [7, -7]].map(([x, y]) => [(x / 16) * 1.4, (y / 16) * 1.4]);
const STEPS = STRIPS * TAKES.length;
const LAYER = 3;

export function createStill(ctx) {
  const { scene, renderer, LAYERS } = ctx;
  let meshes = null;
  let target = null; // the finished picture: light times coverage, coverage in alpha, and depth
  let taken = null; // one take of a strip
  let sum = null; // the takes of a strip so far
  let full = { w: 0, h: 0 }; // what the whole frame would measure; the picture holds its lower rows
  let rest = 0;
  let step = 0; // next take of a strip to draw; STEPS: all done
  let complete = false; // every strip has been painted since the last change
  let envSeen = -1;
  const cam = new THREE.PerspectiveCamera();
  const uniforms = {
    tColor: { value: null },
    tDepth: { value: null },
    uFine: { value: new THREE.Vector3() }, // the whole frame's size in this picture's pixels, and the rows it holds
    uShift: { value: null },
    uSmall: { value: null },
    uGather: ctx.uniforms.uGather,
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
uniform float uGather;
${DITHER}
void main() {
  vec2 at = (gl_FragCoord.xy - uShift) / uSmall * uFine.xy;
  ivec2 p = clamp(ivec2(floor(at)), ivec2(0), ivec2(uFine.xy) - 1);
  if (float(p.y) >= uFine.z) discard;
  vec4 c = texelFetch(tColor, p, 0);
  if (c.a <= kdDither()) discard; // the sky, or this frame's turn for what is behind an edge
  gl_FragDepth = texelFetch(tDepth, p, 0).r;
  gl_FragColor = vec4(c.rgb / c.a, 1.0);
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

  // Lays one picture into another, pixel for pixel: a take into the sum of its strip, or that sum into its place.
  const lay = new THREE.ShaderMaterial({
    name: 'still parts, painting',
    uniforms: { tColor: { value: null }, tDepth: { value: null }, uFrom: { value: 0 }, uShare: { value: 1 } },
    vertexShader: 'void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: /* glsl */ `
precision highp float;
uniform highp sampler2D tColor;
uniform highp sampler2D tDepth;
uniform float uFrom; // the column of the target the strip starts at
uniform float uShare;
void main() {
  ivec2 p = ivec2(gl_FragCoord.xy) - ivec2(int(uFrom), 0);
  gl_FragColor = texelFetch(tColor, p, 0) * uShare;
  gl_FragDepth = texelFetch(tDepth, p, 0).r;
}`,
    toneMapped: false,
    transparent: true,
    blending: THREE.CustomBlending,
    blendEquation: THREE.AddEquation,
    blendSrc: THREE.OneFactor,
    blendDst: THREE.OneFactor,
    // Every take adds its light, but only the nearest depth of them all may stay: that of what covers the pixel,
    // not of the sky beside it. A depth test would keep the light out too, so depth goes in a second draw.
    depthFunc: THREE.AlwaysDepth,
    depthWrite: false,
  });
  const nearest = lay.clone();
  nearest.name = 'still parts, depth';
  nearest.uniforms = lay.uniforms;
  nearest.colorWrite = false;
  nearest.depthFunc = THREE.LessDepth;
  nearest.depthWrite = true;
  const flat = new THREE.Mesh(quad.geometry, lay);
  flat.frustumCulled = false;
  const flatScene = new THREE.Scene();
  flatScene.add(flat);
  const flatCam = new THREE.Camera();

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

  const picture = (w, h) => new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, depthTexture: new THREE.DepthTexture(w, h), minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, generateMipmaps: false });

  function allocate(camera) {
    const k = Math.min(1, LARGEST / ctx.size.width);
    const w = Math.round(ctx.size.width * k);
    const h = Math.round(ctx.size.height * k);
    const rows = Math.min(h, Math.ceil((reach(camera) * h) / 32) * 32);
    if (!target || target.width !== w || target.height !== rows || full.h !== h) {
      release();
      target = picture(w, rows);
      target.scissorTest = true;
      const across = Math.ceil(w / STRIPS);
      taken = picture(across, rows);
      sum = picture(across, rows);
      full = { w, h };
      uniforms.tColor.value = target.texture;
      uniforms.tDepth.value = target.depthTexture;
      uniforms.uFine.value.set(w, h, rows);
    }
  }

  function release() {
    for (const t of [target, taken, sum]) {
      if (!t) continue;
      t.depthTexture.dispose();
      t.dispose();
    }
    target = taken = sum = null;
    complete = false;
  }

  function put(from, to, x, share) {
    lay.uniforms.tColor.value = from.texture;
    lay.uniforms.tDepth.value = from.depthTexture;
    lay.uniforms.uFrom.value = x;
    lay.uniforms.uShare.value = share;
    renderer.setRenderTarget(to);
    for (const m of [lay, nearest]) {
      flat.material = m;
      renderer.render(flatScene, flatCam);
    }
  }

  // One take of one strip; after a strip's last, the strip goes into the picture.
  function paint(camera, n) {
    const take = n % TAKES.length;
    const x0 = Math.floor(n / TAKES.length) * taken.width;
    cam.copy(camera, false);
    cam.layers.set(LAYER);
    cam.setViewOffset(full.w, full.h, x0 + TAKES[take][0], full.h - target.height + TAKES[take][1], taken.width, taken.height);
    cam.updateMatrixWorld(true);
    for (const mesh of meshes) mesh.layers.enable(LAYER);
    const was = renderer.autoClear;
    const alpha = renderer.getClearAlpha();
    renderer.autoClear = false;
    renderer.setClearAlpha(0); // nothing there: covered by none
    renderer.setRenderTarget(taken);
    renderer.clear(true, true, false);
    ctx.uniforms.uGather.value = 1 + (take + 0.5) / TAKES.length; // soft edges by dither here too
    renderer.render(scene, cam);
    ctx.uniforms.uGather.value = 0;
    if (take === 0) {
      renderer.setRenderTarget(sum);
      renderer.clear(true, true, false);
    }
    put(taken, sum, 0, 1 / TAKES.length);
    if (take === TAKES.length - 1) {
      target.scissor.set(x0, 0, Math.min(taken.width, target.width - x0), target.height);
      renderer.setRenderTarget(target);
      renderer.clear(true, true, false);
      put(sum, target, x0, 1);
    }
    renderer.setRenderTarget(null);
    renderer.setClearAlpha(alpha);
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
        step = 0;
        return null;
      }
      if (rest === REST) allocate(camera);
      if (step >= STEPS && envSeen !== ctx.envEpoch) step = 0;
      if (step < STEPS) {
        if (step === 0) envSeen = ctx.envEpoch;
        paint(camera, step++);
        if (step === STEPS) complete = true;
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
