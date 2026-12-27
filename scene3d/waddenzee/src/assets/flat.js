// The tidal flat: sand, pools, a creek and the far shore.
//
// One level sheet at the height of standing water, shaded per pixel (flat/shaders.js). What lies
// where comes from three things:
//   - the layout map (flat/layout.png): how wet the flat is in every direction from the photo's
//     camera, read off the Waddenzee photo's own brightness below its horizon (tools/layout_map.py),
//     so the pool, the creek, the sandbanks and the far streaks of water lie where the photo has
//     them. It is the map of a place, fixed in the world: a camera that is moved sees it from
//     elsewhere.
//   - five small repeating pictures of relief, drawn when the scene is built (flat/detail.js):
//     gentle swells whose hollows are puddles, ripple marks, worm casts and shells, and wind
//     ripples for the water.
//   - the water level: whatever stands lower than it is under water.
// The far shore is a strip of land along the horizon, the one thing that stands above the flat.
import LAYOUT_PNG from './flat/layout.png';
import { bakeDetail } from './flat/detail.js';
import { FLAT_VERT, flatFrag, SHORE_VERT, SHORE_FRAG } from './flat/shaders.js';

const DEFAULTS = {
  level: 0.0, // m, against the map's own water's edge
  relief: 0.03, // m between the map's driest and wettest
  film: 0.1, // the map's wetness from which sand shines (at 0.54 the water stands level with it)
  filmRough: 0.1,
  filmTilt: 0.03,
  waterRough: 0.028,
  glitter: 0.6,
  glitterSize: 1.3, // pixels
  filmGloss: 0.65,
  flecks: 0.15,
  fleckHeight: 0.008, // m
  outside: 0.18, // wetness where the map does not reach
  farWet: 0.45, // how much of the map's wetness counts far off
  hummockSize: 3.2, // m, width of the hummock picture
  hummockHeight: 0.007, // m
  rippleSize: 1.5, // m, width of the ripple picture (18 marks)
  rippleHeight: 0.005, // m
  rippleFine: 0.004, // m, the finer layer
  rippleTurn: 32, // degrees
  castSize: 1.0, // m, width of the lumps picture
  castHeight: 0.028, // m
  castDark: 0.22,
  casts: 1,
  waveSize: 0.9, // m, width of the wave picture
  waveSteep: 0.16,
  drainedGloss: 0.12,
  drainedRough: 0.4,
  sand: [0.14, 0.165, 0.18],
  skyLight: 0.52,
  shoreHeight: 4.5, // m
  shoreColor: [0.05, 0.045, 0.06],
};

export async function create(ctx) {
  const { THREE, scene, renderer, uniforms: shared, params, CONFIG } = ctx;
  const DEG = Math.PI / 180;
  const sky = scene.getObjectByName('sky');
  const skyU = sky ? sky.material.uniforms : null;

  // --- The layout map -----------------------------------------------------------
  const layout = new THREE.Texture();
  layout.colorSpace = THREE.NoColorSpace;
  layout.minFilter = layout.magFilter = THREE.LinearFilter;
  layout.generateMipmaps = false;
  layout.wrapS = layout.wrapT = THREE.ClampToEdgeWrapping;
  layout.flipY = false; // row 0 is the horizon, and the shader's v is 0 there
  ctx.pending.push(new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      layout.image = img;
      layout.needsUpdate = true;
      resolve();
    };
    img.onerror = () => {
      console.warn('Waddenzee scene: the layout map did not load');
      resolve();
    };
    img.src = LAYOUT_PNG;
  }));

  // --- The relief pictures --------------------------------------------------------
  let detail = null;
  let detailKey = '';
  const maxAniso = renderer.capabilities.getMaxAnisotropy();
  function bake() {
    const q = ctx.quality.flat;
    const key = `${q.detail}|${Math.min(q.aniso, maxAniso)}`;
    if (key === detailKey) return;
    detailKey = key;
    if (detail) detail.dispose();
    detail = bakeDetail(ctx, q.detail, Math.min(q.aniso, maxAniso));
    u.tHummock.value = detail.hummock.texture;
    u.tRipple.value = detail.ripple.texture;
    u.tLumps.value = detail.lumps.texture;
    u.tWave.value = detail.wave.texture;
    u.tGrain.value = detail.grain.texture;
  }

  // --- The sheet ------------------------------------------------------------------
  const cam = CONFIG.CAMERA;
  const yaw = cam.yawDeg * DEG;
  const u = {
    ...shared,
    tLayout: { value: layout },
    tHummock: { value: null },
    tRipple: { value: null },
    tLumps: { value: null },
    tWave: { value: null },
    tGrain: { value: null },
    // The sky module's own uniform objects: its picture of the clouds, and the view it was made for.
    tClouds: skyU ? skyU.tClouds : { value: null },
    uCloudTex: skyU ? skyU.uCloudTex : { value: new THREE.Vector3(8, 8, 0) },
    uMainVP: skyU ? skyU.uMainVP : { value: new THREE.Matrix4() },
    tFlock: { value: null },
    uFlockVP: { value: new THREE.Matrix4() },
    uFlock: { value: new THREE.Vector2(0, 1) },
    uCam0: { value: new THREE.Vector3(...cam.position) },
    uAxes: { value: new THREE.Vector4(-Math.sin(yaw), -Math.cos(yaw), Math.cos(yaw), -Math.sin(yaw)) },
    uHummock: { value: new THREE.Vector4() },
    uRipple: { value: new THREE.Vector4() },
    uLumps: { value: new THREE.Vector4() },
    uWater: { value: new THREE.Vector4() },
    uWave: { value: new THREE.Vector4() },
    uSand: { value: new THREE.Color() },
    uFleck: { value: new THREE.Vector2() },
    uFilm: { value: new THREE.Vector4() },
    uSpark: { value: new THREE.Vector2() },
    uFar: { value: 1 },
    uSkyLight: { value: new THREE.Color() },
    uShoreHeight: { value: DEFAULTS.shoreHeight },
    uShoreColor: { value: new THREE.Color(...DEFAULTS.shoreColor) },
  };

  const materials = new Map();
  function materialFor(q) {
    const key = `${q.taps}|${q.bicubic}|${q.fine}|${q.wind}|${q.stand}`;
    let m = materials.get(key);
    if (!m) {
      m = new THREE.ShaderMaterial({ name: `waddenzee flat ${key}`, uniforms: u, vertexShader: FLAT_VERT, fragmentShader: flatFrag(q), toneMapped: false });
      materials.set(key, m);
    }
    return m;
  }

  // A disc around the camera's place out to the far plane, in rings that widen with distance. It is
  // level, so its shape does not need the triangles; the precision of what is worked out per pixel
  // does: across one huge triangle a place a stride from the camera comes out meters wrong.
  const RINGS = 64;
  const SECTORS = 72;
  const r0 = 0.15;
  const grow = Math.pow((cam.far * 0.985) / r0, 1 / (RINGS - 1));
  const pos = new Float32Array((RINGS * SECTORS + 1) * 3);
  const idx = [];
  pos.set([cam.position[0], 0, cam.position[2]], 0);
  for (let r = 0; r < RINGS; r++) {
    const rad = r0 * Math.pow(grow, r);
    for (let k = 0; k < SECTORS; k++) {
      const a = (k / SECTORS) * Math.PI * 2;
      pos.set([cam.position[0] + Math.sin(a) * rad, 0, cam.position[2] + Math.cos(a) * rad], (1 + r * SECTORS + k) * 3);
      const k1 = (k + 1) % SECTORS;
      if (r === 0) idx.push(0, 1 + k, 1 + k1);
      else {
        const a0 = 1 + (r - 1) * SECTORS;
        const b0 = 1 + r * SECTORS;
        idx.push(a0 + k, b0 + k, b0 + k1, a0 + k, b0 + k1, a0 + k1);
      }
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geometry.setIndex(idx);
  const mesh = new THREE.Mesh(geometry, materialFor(ctx.quality.flat));
  mesh.name = 'flat';
  mesh.frustumCulled = false;
  scene.add(mesh);

  // --- The far shore ----------------------------------------------------------------
  // A wall of land some kilometers off, right around: low dunes and a dike, a few meters high, whose
  // top rises and falls a little. From here it is a dark line a pixel or two thick.
  const rng = ctx.rng('waddenzee shore');
  const SEG = 360;
  const shorePos = new Float32Array((SEG + 1) * 2 * 3);
  const shoreIdx = [];
  const bumps = Array.from({ length: 7 }, (_, k) => ({ f: 3 + k * 5 + Math.floor(rng() * 4), a: 0.5 / (k + 1.5), p: rng() * 6.283 }));
  for (let i = 0; i <= SEG; i++) {
    const a = (i / SEG) * Math.PI * 2;
    let top = 0.7;
    for (const b of bumps) top += b.a * Math.sin(a * b.f + b.p);
    const d = 2400 + 240 * Math.sin(a * 2 + 1.1);
    const x = cam.position[0] + Math.sin(a) * d;
    const z = cam.position[2] + Math.cos(a) * d;
    shorePos.set([x, 0, z, x, Math.max(0.25, top), z], i * 6);
    if (i < SEG) shoreIdx.push(i * 2, i * 2 + 2, i * 2 + 1, i * 2 + 1, i * 2 + 2, i * 2 + 3);
  }
  const shoreGeo = new THREE.BufferGeometry();
  shoreGeo.setAttribute('position', new THREE.BufferAttribute(shorePos, 3));
  shoreGeo.setIndex(shoreIdx);
  const shoreMat = new THREE.ShaderMaterial({ name: 'waddenzee shore', uniforms: u, vertexShader: SHORE_VERT, fragmentShader: SHORE_FRAG, side: THREE.DoubleSide, toneMapped: false });
  const shore = new THREE.Mesh(shoreGeo, shoreMat);
  shore.name = 'far shore';
  shore.frustumCulled = false;
  scene.add(shore);

  // --- Settings -----------------------------------------------------------------------
  const T = (def) => params.define({ tab: 'Terrain', ...def });
  const W = (def) => params.define({ tab: 'Water', ...def });
  const D = DEFAULTS;
  const g = (id) => params.get(id);
  const sync = () => {
    u.uHummock.value.set(g('flat.hummockSize'), g('flat.hummockHeight'), 0, 0);
    u.uRipple.value.set(g('flat.rippleSize'), g('flat.rippleHeight'), g('flat.rippleFine'), g('flat.rippleTurn') * DEG);
    u.uLumps.value.set(g('flat.castSize'), g('flat.castHeight'), g('flat.castDark'), g('flat.casts'));
    u.uWater.value.set(g('water.level'), g('flat.relief'), g('water.film'), g('flat.outside'));
    u.uWave.value.set(g('water.waveSize'), g('water.waveSteep'), g('flat.drainedGloss'), g('flat.drainedRough'));
    u.uSand.value.setRGB(...g('flat.sand'));
    u.uFleck.value.set(g('flat.flecks'), g('flat.fleckHeight'));
    u.uFar.value = g('flat.farWet');
    u.uSpark.value.set(g('water.glitter'), g('water.glitterSize'));
    u.uFilm.value.set(g('water.filmRough'), g('water.filmGloss'), g('water.filmTilt'), g('water.rough'));
    u.uShoreHeight.value = g('flat.shoreHeight');
    u.uShoreColor.value.setRGB(...g('flat.shoreColor'));
  };
  T({ id: 'flat.sand', group: 'Sand', label: 'Sand color (dry)', type: 'color', value: [...D.sand], onChange: sync });
  T({ id: 'flat.skyLight', group: 'Sand', label: 'Sky light on the sand', min: 0, max: 4, step: 0.01, value: D.skyLight });
  T({ id: 'flat.drainedGloss', group: 'Sand', label: 'Sheen of drained sand', min: 0, max: 1, step: 0.01, value: D.drainedGloss, onChange: sync });
  T({ id: 'flat.drainedRough', group: 'Sand', label: 'Roughness of drained sand', min: 0.01, max: 0.5, step: 0.005, value: D.drainedRough, onChange: sync });
  T({ id: 'flat.relief', group: 'Lay of the land', label: 'Relief (banks to pools)', unit: 'm', min: 0.01, max: 0.2, step: 0.002, value: D.relief, onChange: sync });
  T({ id: 'flat.farWet', group: 'Lay of the land', label: 'Wetness far off', min: 0, max: 1, step: 0.01, value: D.farWet, onChange: sync });
  T({ id: 'flat.outside', group: 'Lay of the land', label: 'Wetness beyond the photo', min: 0, max: 1, step: 0.01, value: D.outside, onChange: sync });
  T({ id: 'flat.hummockHeight', group: 'Lay of the land', label: 'Swells and puddles: height', unit: 'm', min: 0, max: 0.08, step: 0.001, value: D.hummockHeight, onChange: sync });
  T({ id: 'flat.hummockSize', group: 'Lay of the land', label: 'Swells and puddles: size', unit: 'm', min: 0.8, max: 12, step: 0.1, value: D.hummockSize, onChange: sync });
  T({ id: 'flat.rippleHeight', group: 'Ripple marks', label: 'Height', unit: 'm', min: 0, max: 0.04, step: 0.0005, value: D.rippleHeight, onChange: sync });
  T({ id: 'flat.rippleSize', group: 'Ripple marks', label: 'Size (18 marks)', unit: 'm', min: 0.5, max: 4, step: 0.02, value: D.rippleSize, onChange: sync });
  T({ id: 'flat.rippleFine', group: 'Ripple marks', label: 'Fine layer height', unit: 'm', min: 0, max: 0.015, step: 0.0005, value: D.rippleFine, onChange: sync });
  T({ id: 'flat.rippleTurn', group: 'Ripple marks', label: 'Turned by', unit: 'deg', min: -90, max: 90, step: 1, value: D.rippleTurn, onChange: sync });
  T({ id: 'flat.casts', group: 'Worm casts and shells', label: 'Amount', min: 0, max: 1, step: 0.01, value: D.casts, onChange: sync });
  T({ id: 'flat.castHeight', group: 'Worm casts and shells', label: 'Height', unit: 'm', min: 0, max: 0.08, step: 0.001, value: D.castHeight, onChange: sync });
  T({ id: 'flat.castSize', group: 'Worm casts and shells', label: 'Size', unit: 'm', min: 0.4, max: 4, step: 0.02, value: D.castSize, onChange: sync });
  T({ id: 'flat.flecks', group: 'Worm casts and shells', label: 'Flecks far off', min: 0, max: 1, step: 0.01, value: D.flecks, onChange: sync });
  T({ id: 'flat.fleckHeight', group: 'Worm casts and shells', label: 'Flecks: height', unit: 'm', min: 0, max: 0.06, step: 0.001, value: D.fleckHeight, onChange: sync });
  T({ id: 'flat.castDark', group: 'Worm casts and shells', label: 'Darkness (1 = as the sand)', min: 0.1, max: 1, step: 0.01, value: D.castDark, onChange: sync });
  T({ id: 'flat.shoreHeight', group: 'Far shore', label: 'Height', unit: 'm', min: 0, max: 40, step: 0.5, value: D.shoreHeight, onChange: sync });
  T({ id: 'flat.shoreColor', group: 'Far shore', label: 'Color', type: 'color', value: [...D.shoreColor], onChange: sync });
  W({ id: 'water.level', group: 'Tide', label: 'Water level', unit: 'm', min: -0.05, max: 0.08, step: 0.001, value: D.level, onChange: sync });
  W({ id: 'water.film', group: 'Tide', label: 'Sand shines from wetness', min: 0, max: 0.6, step: 0.01, value: D.film, onChange: sync });
  W({ id: 'water.filmTilt', group: 'Tide', label: 'Thin water lies uneven', min: 0, max: 0.4, step: 0.005, value: D.filmTilt, onChange: sync });
  W({ id: 'water.glitter', group: 'Tide', label: 'Glitter of half-drained sand', min: 0, max: 1, step: 0.01, value: D.glitter, onChange: sync });
  W({ id: 'water.glitterSize', group: 'Tide', label: 'Glitter: size', unit: 'px', min: 1, max: 8, step: 0.1, value: D.glitterSize, onChange: sync });
  W({ id: 'water.rough', group: 'Wind ripples', label: 'Wrinkles too small to see', min: 0, max: 0.3, step: 0.005, value: D.waterRough, onChange: sync });
  W({ id: 'water.filmRough', group: 'Tide', label: 'Roughness of wet sand', min: 0.01, max: 0.5, step: 0.005, value: D.filmRough, onChange: sync });
  W({ id: 'water.filmGloss', group: 'Tide', label: 'Mirror of wet sand', min: 0, max: 1, step: 0.01, value: D.filmGloss, onChange: sync });
  W({ id: 'water.waveSteep', group: 'Wind ripples', label: 'Steepness', min: 0, max: 0.4, step: 0.005, value: D.waveSteep, onChange: sync });
  W({ id: 'water.waveSize', group: 'Wind ripples', label: 'Size', unit: 'm', min: 0.2, max: 4, step: 0.02, value: D.waveSize, onChange: sync });
  sync();
  bake();

  return {
    setFlock(texture) {
      u.tFlock.value = texture || null;
      u.uFlock.value.x = texture ? 1 : 0;
    },
    update() {
      // The light of the whole sky on the flat, from the sky's own colors: mostly the lit cloud
      // deck overhead and the bright sky low down, and a little of the cool fill from behind.
      const z = shared.uSkyZenith.value;
      const m = shared.uSkyMid.value;
      const o = shared.uSkyHorizon.value;
      const f = shared.uFillLight.value;
      const k = shared.uAmbient.value * g('flat.skyLight');
      u.uSkyLight.value.setRGB((f.r + z.r + 0.3 * m.r + 0.2 * o.r) * k, (f.g + z.g + 0.3 * m.g + 0.2 * o.g) * k, (f.b + z.b + 0.3 * m.b + 0.2 * o.b) * k);
    },
    prerender() {
      const camera = ctx.camera;
      u.uFlockVP.value.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
      u.uFlock.value.y = g('light.exposure');
    },
    setQuality() {
      mesh.material = materialFor(ctx.quality.flat);
      bake();
    },
    dispose() {
      scene.remove(mesh, shore);
      geometry.dispose();
      shoreGeo.dispose();
      shoreMat.dispose();
      for (const m of materials.values()) m.dispose();
      if (detail) detail.dispose();
      layout.dispose();
    },
  };
}
