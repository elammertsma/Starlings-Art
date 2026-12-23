// Water: one flat surface at y = 0 whose whole look comes from its shader.
//
// - A planar reflection of the live scene (src/assets/water/reflection.js): sky, clouds, mills with
//   their turning sails, banks and reeds, drawn from the camera mirrored in the water plane.
// - At the photo moment the water is still, but not glass. A film of ripples too fine to draw
//   stretches reflections a little along the vertical, more the farther the mirrored thing
//   stands from the water that shows it, and unevenly from one column of the view, a few pixels
//   wide and leaning a little, to the next: most columns stay crisp, so a mirrored reed stays a
//   thin stroke, and the end of a bank's reflection runs out in fine strokes of uneven length.
//   A few low wavelets, in loose groups, tip the mirror a fraction of a degree: short soft
//   level breaks where the mirrored sky shifts its color, and a pixel or two of waver in a
//   reflection's slanted edge. A few narrow lanes of fine ripples lie across the wind. Ripple
//   strength above 1 brings a slow undulation and then lets the wind ruffle the surface.
// - Undulation and wind ripples are one filtered slope field (src/assets/water/ripples.js).
//   Slopes a pixel can resolve bend the reflection; the ones it cannot resolve smear it. Ripple
//   strength follows the shared wind, so gust fronts ruffle patches while others stay calm. Seen
//   at a low angle, ruffled water also reflects from a little higher in the sky than a flat
//   mirror would.
// - The mirror keeps a share of the light that was measured in the photo, falling off as the
//   view steepens. A few degrees below the horizon the peat-brown water stains it warm; the
//   far water, seen flatter still, mirrors its sky whole. A dark body with the bed showing in
//   the shallows (depth baked once from ctx.groundHeight, src/assets/water/groundBake.js).
// - Five corrections measured on the photo, each with its own slider (0 leaves the water as it
//   was): toward the sunset the far reach is stained gold and the water near the eye orange,
//   then red; the far reach off to the side holds a little less color; the level lines that
//   lane ripples and wavelets rule across a reflection are thinned out; and the mirror image
//   of a tall dark thing, a mill's body, goes nearly black.
import { bakeGround } from './water/groundBake.js';
import { createRippleTexture, rippleSpeed, RIPPLE_BAND } from './water/ripples.js';
import { createReflection } from './water/reflection.js';
import { SHADERS } from './water/shaders.js';

// Ripple layers, finest first. tile: meters covered by one repeat of the slope texture at ripple
// size 1 (wavelengths run from tile/44 to tile/7). amp: root-mean-square slope the layer adds in
// a steady breeze. swell: the slope of the slow undulation it adds once ripple strength passes 1.
// lane: the slope it has inside a lane of ruffled water. rot: its heading relative to the wind,
// radians. pace: its speed as a share of a free wave's.
// The two fine layers are hardly resolved from the bank: they soften and lift the mirror, and
// still water has them only in its lanes. The two long ones are a slow, low undulation that
// makes a reflection's edges waver; the photo's water shows none of it, so it only comes in
// above ripple strength 1. They cross at an angle, so the wavering has no single direction.
const RIPPLE_LAYERS = [
  { tile: 0.9, amp: 0.0055, swell: 0, lane: 0.0025, rot: -0.21, pace: 1, u0: 0.13, v0: 0.71 },
  { tile: 2.6, amp: 0.0055, swell: 0, lane: 0.0025, rot: 0.12, pace: 1, u0: 0.57, v0: 0.29 },
  { tile: 7.4, amp: 0.003, swell: 0.0008, lane: 0, rot: -0.3, pace: 0.5, u0: 0.83, v0: 0.44 },
  { tile: 23.0, amp: 0.0018, swell: 0.0009, lane: 0, rot: 0.35, pace: 0.35, u0: 0.31, v0: 0.92 },
];

// The view is cut into this many narrow columns per radian at ripple size 1 (about 3 pixels
// each in a 2752 pixel wide frame, some of them paired). Each stretches and frays reflections by
// its own amount; a part of that amount drifts, to a new value about every one over FRAY_RATE seconds.
const FRAY_COLUMNS = 680;
const FRAY_RATE = 0.22;

const DEFAULTS = {
  reflection: 1, // share of the light the mirror keeps at the horizon
  rippleSize: 1,
  rippleSpeed: 1,
  distortion: 1, // still water at the photo moment; above it comes an undulation, from about 2 the wind ruffles it
  roughness: 0.16, // a film of ripples too fine to draw, which softens the mirrored sky and far things a little and leaves a bank's reeds their stems
  brightness: 2.5, // 1 is plain water; with 2.5 the share is still 0.8 to 0.9 along the bottom of the photo
  tint: [0.034, 0.0215, 0.017], // what deep peat water sends back of the light falling on it
  depthDarkening: 1,
  patches: 1,
  lanes: 1,
  wavelets: 1.5,
  streaks: 1,
  // The Cycle 10 corrections. Each is 0 for the water as it was before and 1 for the new look.
  farGold: 1,
  nearRed: 0.5,
  farPale: 1,
  lineThin: 0, // thinning the ripple lines made the water read as glass at whole-frame size
  millMirror: 0, // also crushed the bank's mirror image to black, so off
};

// A flat grid in world xz, fine around the scene and coarse toward the horizon. Small cells near
// the camera keep interpolated positions exact enough for centimeter ripples.
function buildSheet(THREE) {
  const xs = [-7000, -2500, -900, -400, -220, -130, -80, -50, -30, -15, 0, 15, 30, 60, 120, 400, 2500, 7000];
  const zs = [-7000, -2500, -1200, -700, -450, -300, -200, -140, -100, -70, -45, -25, -10, 0, 15, 40, 100, 400, 2500, 7000];
  const pos = new Float32Array(xs.length * zs.length * 3);
  let k = 0;
  for (const z of zs) for (const x of xs) pos.set([x, 0, z], 3 * k++);
  const idx = [];
  for (let j = 0; j < zs.length - 1; j++) {
    for (let i = 0; i < xs.length - 1; i++) {
      const a = j * xs.length + i;
      const b = a + xs.length;
      idx.push(a, b, a + 1, a + 1, b, b + 1);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setIndex(idx);
  geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 10000);
  return geo;
}

export async function create(ctx) {
  const { THREE, scene, params, uniforms: shared, LAYERS } = ctx;
  const LEVEL = ctx.CONFIG.LEVELS.water;

  const ground = await bakeGround(ctx);
  const ripples = createRippleTexture(ctx);
  const reflection = createReflection(ctx);

  const groundUniforms = {
    tGroundNear: { value: ground.near.texture },
    tGroundFar: { value: ground.far.texture },
    uGroundNear: { value: ground.near.map },
    uGroundFar: { value: ground.far.map },
    uGroundColor: { value: new THREE.Color(0.045, 0.036, 0.024) }, // wet mud
  };
  const u = {
    ...shared,
    ...groundUniforms,
    ...reflection.uniforms,
    tRipple: { value: ripples.texture },
    uLayerMat: { value: RIPPLE_LAYERS.map(() => new THREE.Vector4()) },
    uLayerOff: { value: RIPPLE_LAYERS.map(() => new THREE.Vector2()) },
    uLayerAxis: { value: RIPPLE_LAYERS.map(() => new THREE.Vector4()) },
    uLayerAmp: { value: RIPPLE_LAYERS.map((l) => l.amp) },
    uLayerSwell: { value: RIPPLE_LAYERS.map((l) => l.swell) },
    uLayerLane: { value: RIPPLE_LAYERS.map((l) => l.lane) },
    uReflection: { value: DEFAULTS.reflection },
    uDistortion: { value: DEFAULTS.distortion },
    uRoughness: { value: DEFAULTS.roughness },
    uBrightness: { value: DEFAULTS.brightness },
    uDepthDarkening: { value: DEFAULTS.depthDarkening },
    uPatches: { value: DEFAULTS.patches },
    uLanes: { value: DEFAULTS.lanes },
    uWavelets: { value: DEFAULTS.wavelets },
    uStreaks: { value: DEFAULTS.streaks },
    uFarGold: { value: DEFAULTS.farGold },
    uNearRed: { value: DEFAULTS.nearRed },
    uFarPale: { value: DEFAULTS.farPale },
    uLineThin: { value: DEFAULTS.lineThin },
    uMillMirror: { value: DEFAULTS.millMirror },
    uMainProj: { value: new THREE.Vector2(1, 1) },
    uTint: { value: new THREE.Color(...DEFAULTS.tint) },
    uPatchMap: { value: new THREE.Vector3(0, 0, 1) },
    uSoften: { value: new THREE.Vector2(2.5, 5) }, // ripple detail softens from 2.5 m on, by at most 5 mip levels
    uFray: { value: new THREE.Vector2(FRAY_COLUMNS, 0) }, // columns per radian of view, and their clock
    uDebug: { value: +(ctx.options?.wdebug || 0) }, // ?wdebug=1..6 shows one term of the shader on its own
  };

  const sheet = buildSheet(THREE);
  const material = new THREE.ShaderMaterial({
    name: 'water',
    uniforms: u,
    vertexShader: SHADERS.VERT,
    fragmentShader: SHADERS.WATER_FRAG,
    transparent: true, // only the last centimeters at a bank let the ground show through
    premultipliedAlpha: true,
    depthWrite: true,
    toneMapped: false,
  });
  const mesh = new THREE.Mesh(sheet, material);
  mesh.name = 'water';
  mesh.position.y = LEVEL;
  mesh.frustumCulled = false;
  mesh.renderOrder = -500; // before any other see-through thing, which then blends over the water
  mesh.layers.set(LAYERS.MAIN_ONLY); // the mirror camera must not see the surface it is drawn for

  const landMaterial = new THREE.ShaderMaterial({
    name: 'water land mask',
    uniforms: { ...shared, ...groundUniforms },
    vertexShader: SHADERS.VERT,
    fragmentShader: SHADERS.LAND_FRAG,
    side: THREE.DoubleSide,
    toneMapped: false,
  });
  const land = new THREE.Mesh(sheet, landMaterial);
  land.name = 'water land mask';
  land.position.y = LEVEL + 0.02;
  land.frustumCulled = false;
  land.layers.set(LAYERS.REFLECTION_ONLY);

  const bedMaterial = new THREE.ShaderMaterial({
    name: 'water bed',
    uniforms: { ...shared, uGroundColor: groundUniforms.uGroundColor },
    vertexShader: SHADERS.VERT,
    fragmentShader: SHADERS.BED_FRAG,
    toneMapped: false,
  });
  const bed = new THREE.Mesh(sheet, bedMaterial);
  bed.name = 'water bed';
  bed.position.y = LEVEL - 0.12;
  bed.frustumCulled = false;
  bed.renderOrder = 11; // after the ground (10): shaded only where no ground lies in front of it
  bed.layers.set(LAYERS.MAIN_ONLY);

  scene.add(bed, mesh, land);

  // --- Debug parameters -------------------------------------------------------------
  const P = (id, label, more) => params.define({ id: `water.${id}`, tab: 'Water', label, ...more });
  P('reflection', 'Reflection', { group: 'Surface', min: 0, max: 1.5, step: 0.01, value: DEFAULTS.reflection, onChange: (v) => (u.uReflection.value = v) });
  P('brightness', 'Mirror brightness', { group: 'Surface', min: 0.5, max: 8, step: 0.05, value: DEFAULTS.brightness, onChange: (v) => (u.uBrightness.value = v) });
  P('roughness', 'Roughness', { group: 'Surface', min: 0, max: 1, step: 0.01, value: DEFAULTS.roughness, onChange: (v) => (u.uRoughness.value = v) });
  P('distortion', 'Ripple strength', { group: 'Ripples', min: 0, max: 4, step: 0.01, value: DEFAULTS.distortion, onChange: (v) => (u.uDistortion.value = v) });
  P('rippleSize', 'Ripple size', { group: 'Ripples', min: 0.2, max: 4, step: 0.01, value: DEFAULTS.rippleSize });
  P('rippleSpeed', 'Ripple speed', { group: 'Ripples', min: 0, max: 4, step: 0.01, value: DEFAULTS.rippleSpeed });
  P('patches', 'Calm patches', { group: 'Ripples', min: 0, max: 1, step: 0.01, value: DEFAULTS.patches, onChange: (v) => (u.uPatches.value = v) });
  P('lanes', 'Ripple lanes', { group: 'Ripples', min: 0, max: 4, step: 0.01, value: DEFAULTS.lanes, onChange: (v) => (u.uLanes.value = v) });
  P('wavelets', 'Faint wavelets', { group: 'Ripples', min: 0, max: 4, step: 0.01, value: DEFAULTS.wavelets, onChange: (v) => (u.uWavelets.value = v) });
  P('streaks', 'Reflection streaks', { group: 'Ripples', min: 0, max: 3, step: 0.01, value: DEFAULTS.streaks, onChange: (v) => (u.uStreaks.value = v) });
  P('lineThin', 'Ripple line thinning', { group: 'Ripples', min: 0, max: 1, step: 0.01, value: DEFAULTS.lineThin, onChange: (v) => (u.uLineThin.value = v) });
  P('farGold', 'Far water gold under the glow', { group: 'Color', min: 0, max: 2, step: 0.01, value: DEFAULTS.farGold, onChange: (v) => (u.uFarGold.value = v) });
  P('nearRed', 'Near water red at the bottom edge', { group: 'Color', min: 0, max: 2, step: 0.01, value: DEFAULTS.nearRed, onChange: (v) => (u.uNearRed.value = v) });
  P('farPale', 'Far right water paleness', { group: 'Color', min: 0, max: 3, step: 0.01, value: DEFAULTS.farPale, onChange: (v) => (u.uFarPale.value = v) });
  P('millMirror', 'Mill mirror image darkness', { group: 'Color', min: 0, max: 1, step: 0.01, value: DEFAULTS.millMirror, onChange: (v) => (u.uMillMirror.value = v) });
  P('tint', 'Water color', { group: 'Depth', type: 'color', value: [...DEFAULTS.tint], scale: 0.25, onChange: (v) => u.uTint.value.setRGB(v[0], v[1], v[2]) });
  P('depthDarkening', 'Depth darkening', { group: 'Depth', min: 0, max: 3, step: 0.01, value: DEFAULTS.depthDarkening, onChange: (v) => (u.uDepthDarkening.value = v) });

  // --- Per-frame state: everything below is a pure function of t and the sliders ------
  const frac = (x) => x - Math.floor(x);
  const meanWave = Math.sqrt(RIPPLE_BAND.kMin * RIPPLE_BAND.kMax); // waves per tile at the middle of the band
  function placeRipples(t) {
    const wd = shared.uWindDir.value;
    const heading = Math.atan2(wd.y, wd.x);
    const size = params.get('water.rippleSize');
    // Ripples run at their own natural speed, a little faster in a stronger wind.
    const pace = params.get('water.rippleSpeed') * (0.4 + 0.6 * Math.min(shared.uWindSpeed.value / 3, 3));
    RIPPLE_LAYERS.forEach((l, i) => {
      const a = heading + l.rot;
      const c = Math.cos(a);
      const s = Math.sin(a);
      const tile = l.tile * size;
      u.uLayerAxis.value[i].set(c, s, -s, c);
      u.uLayerMat.value[i].set(c / tile, s / tile, -s / tile, c / tile);
      // The pattern travels downwind: wrap the offset here, where there are digits to spare.
      const speed = rippleSpeed(tile / meanWave) * pace * l.pace;
      u.uLayerOff.value[i].set(frac(l.u0 - (speed * t) / tile), l.v0);
    });
    // Calm and ruffled patches drift slowly downwind and grow with the ripples.
    const drift = t * shared.uWindSpeed.value * 0.1;
    u.uPatchMap.value.set(wd.x * drift, wd.y * drift, Math.max(0.5, Math.sqrt(size)));
    // The columns that fray reflections widen with the ripples and drift at their pace.
    u.uFray.value.set(FRAY_COLUMNS / Math.sqrt(size), t * FRAY_RATE * pace);
  }

  function sizeTargets() {
    const q = ctx.quality;
    // The mirror image is small, so smoothing its edges is cheap even where the main view goes without.
    reflection.setSize(ctx.size.width * q.reflectionScale, ctx.size.height * q.reflectionScale, Math.min(4, Math.max(2, q.msaa)));
  }
  sizeTargets();
  params.define({ id: 'quality.reflectionScale', tab: 'Quality', order: 30, group: 'Water', label: 'Mirror image size', min: 0.2, max: 1, step: 0.05, value: ctx.quality.reflectionScale, onChange: (v) => ctx.leveling() || ((ctx.quality.reflectionScale = v), sizeTargets(), (mirrored = false)) });
  placeRipples(0);
  let mirrored = false; // the mirror image has been drawn at its present size

  return {
    mesh,
    reflection,
    framesToConverge: 1,
    update(dt, t) {
      placeRipples(t);
    },
    prerender() {
      const pe = ctx.camera.projectionMatrix.elements;
      u.uMainProj.value.set(pe[0], pe[5]);
      // While the camera stands still the mirror image is drawn on every other frame (main.js says
      // which): what it shows moves slowly and the surface smears it anyway. The last one stays in
      // use, with the mirror camera it was drawn for.
      if (ctx.skipMirror && mirrored) return;
      mesh.visible = false;
      bed.visible = false;
      try {
        mirrored = reflection.render(scene, ctx.camera, LEVEL);
      } finally {
        mesh.visible = true;
        bed.visible = true;
      }
    },
    resize() {
      sizeTargets();
      mirrored = false;
    },
    setQuality() {
      ctx.showQuality('quality.reflectionScale', ctx.quality.reflectionScale);
      sizeTargets();
      mirrored = false;
    },
    dispose() {
      scene.remove(bed, mesh, land);
      sheet.dispose();
      material.dispose();
      landMaterial.dispose();
      bedMaterial.dispose();
      reflection.dispose();
      ripples.dispose();
      ground.dispose();
    },
  };
}
