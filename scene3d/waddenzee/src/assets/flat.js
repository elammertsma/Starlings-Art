// The tidal flat: sand, pools, a creek and the far shore.
//
// One level sheet at the height of standing water, shaded per pixel (flat/shaders.js). What lies
// where comes from three things:
//   - the layout map (flat/layout.png): what the flat is like in every direction from the photo's
//     camera, read off the Waddenzee photo below its horizon (tools/layout_map.py): how wet it is
//     (how much of the sky the sand mirrors there, up to open water) and how much it glitters, so
//     the pool, the wet sand around it and the glitter lie where the photo has them. It is the map of a place, fixed in the world: a camera that is moved sees it from
//     elsewhere.
//   - five small repeating pictures of relief, drawn when the scene is built (flat/detail.js):
//     gentle swells whose hollows are puddles, ripple marks, worm casts and shells, and wind
//     ripples for the water.
//   The map's wetness decides everything: over its edge value it is open water, under it wet sand
//   whose shine fades with the wetness until the sand is matte.
// The far shore is a strip of land along the horizon, the one thing that stands above the flat.
import LAYOUT_PNG from './flat/layout.png';
import { bakeDetail } from './flat/detail.js';
import { FLAT_VERT, flatFrag, SHORE_VERT, SHORE_FRAG, VEIL_VERT, VEIL_FRAG } from './flat/shaders.js';

const DEFAULTS = {
  level: 0.04, // how much the grain under wet sand's film scatters its mirror image (slope)
  reach: 0.2, // how strongly the sand's grain breaks up the shine of wet sand (0: an even shine)
  filmRough: 0.012,
  filmGloss: 0.75,
  wetDark: 0.2, // soaked sand against dry
  lightRelief: 0.59,
  mottle: 0.06,
  grain: 0,
  shells: 0.0,
  dimples: 0.002, // m
  flecks: 0.12,
  outside: 0.18, // wetness where the map does not reach
  farWet: 0.5, // far off: wetter than the map says
  farPools: 0.46, // far off: broken up into pools and bars
  hummockSize: 0.8, // m, width of the hummock picture
  hummockHeight: 0, // m
  rippleSize: 4, // m, width of the ripple picture (18 marks)
  rippleHeight: 0, // m
  rippleFine: 0, // m, the finer layer
  rippleTurn: 32, // degrees
  treadSize: 0.12, // m, width of a footprint-sized hollow
  tread: 0.01, // m, its depth
  streak: 13, // how many times wider than high a hollow of the sand is seen from this low
  puddles: 0.25, // how sharply wet sand breaks up into film in its hollows and sand between them
  castSize: 1.1, // m, nine clods side by side
  castHeight: 0.03, // m
  castDark: 0.28,
  casts: 1,
  waveSize: 1.28, // m, width of the wave picture
  waveSteep: 0.035,
  sand: [0.175, 0.14, 0.132],
  skyLight: 0.43,
  shoreHeight: 5, // m
  tint: [0.86, 0.78, 0.9],
  bed: [0.05, 0.043000000000000003, 0.043000000000000003],
  dampGloss: 0.41,
  dampRough: 0.04,
  veil: 0.5,
  veilHeight: 200, // m, at the far shore's distance
  veilColor: [0.18, 0.125, 0.155],
  shoreColor: [0.06, 0.045, 0.06],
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
    u.tStreak.value = detail.streak.texture;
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
    tStreak: { value: null },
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
    uFar: { value: new THREE.Vector2() },
    uMottle: { value: new THREE.Vector4() },
    uTread: { value: new THREE.Vector4() },
    uGlowDir: { value: new THREE.Vector3(0, 1, 0) },
    uBed: { value: new THREE.Color() },
    uVeil: { value: new THREE.Vector2() },
    uVeilFar: { value: 2300 },
    uVeilColor: { value: new THREE.Color() },
    uTint: { value: new THREE.Color() },
    uDamp: { value: new THREE.Vector2() },
    uSkyLight: { value: new THREE.Color() },
    uShoreHeight: { value: DEFAULTS.shoreHeight },
    uShoreColor: { value: new THREE.Color(...DEFAULTS.shoreColor) },
  };

  const materials = new Map();
  function materialFor(q) {
    const key = `${q.taps}|${q.bicubic}|${q.wind}`;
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

  // --- The sea haze --------------------------------------------------------------------
  // A ring of veil just in front of the far shore, drawn over the sky and the shore. It writes no
  // depth: to the host it is open sky, and the birds fly in front of it.
  const VSEG = 96;
  const veilPos = new Float32Array((VSEG + 1) * 2 * 3);
  const veilIdx = [];
  for (let i = 0; i <= VSEG; i++) {
    const a = (i / VSEG) * Math.PI * 2;
    const x = cam.position[0] + Math.sin(a) * u.uVeilFar.value;
    const z = cam.position[2] + Math.cos(a) * u.uVeilFar.value;
    veilPos.set([x, 0, z, x, 1, z], i * 6);
    if (i < VSEG) veilIdx.push(i * 2, i * 2 + 2, i * 2 + 1, i * 2 + 1, i * 2 + 2, i * 2 + 3);
  }
  const veilGeo = new THREE.BufferGeometry();
  veilGeo.setAttribute('position', new THREE.BufferAttribute(veilPos, 3));
  veilGeo.setIndex(veilIdx);
  const veilMat = new THREE.ShaderMaterial({ name: 'waddenzee sea haze', uniforms: u, vertexShader: VEIL_VERT, fragmentShader: VEIL_FRAG, side: THREE.DoubleSide, transparent: true, depthWrite: false, toneMapped: false });
  const veilMesh = new THREE.Mesh(veilGeo, veilMat);
  veilMesh.name = 'sea haze';
  veilMesh.frustumCulled = false;
  veilMesh.renderOrder = 5;
  scene.add(veilMesh);

  // --- Settings -----------------------------------------------------------------------
  const T = (def) => params.define({ tab: 'Terrain', ...def });
  const W = (def) => params.define({ tab: 'Water', ...def });
  const D = DEFAULTS;
  const g = (id) => params.get(id);
  const sync = () => {
    u.uHummock.value.set(g('flat.hummockSize'), g('flat.hummockHeight'), 0, 0);
    u.uRipple.value.set(g('flat.rippleSize'), g('flat.rippleHeight'), g('flat.rippleFine'), g('flat.rippleTurn') * DEG);
    u.uLumps.value.set(g('flat.castSize'), g('flat.castHeight'), g('flat.castDark'), g('flat.casts'));
    u.uWater.value.set(g('water.level'), 0, g('water.reach'), g('flat.outside'));
    u.uWave.value.set(g('water.waveSize'), g('water.waveSteep'), g('flat.lightRelief'), g('flat.wetDark'));
    u.uSand.value.setRGB(...g('flat.sand'));
    u.uFleck.value.x = g('flat.flecks');
    u.uTread.value.set(g('flat.treadSize'), g('flat.tread'), g('flat.puddles'), g('flat.streak'));
    u.uFar.value.set(g('flat.farWet'), g('flat.farPools'));
    u.uMottle.value.set(g('flat.mottle'), g('flat.grain'), g('flat.shells'), 0);
    u.uFilm.value.set(g('water.filmRough'), g('water.filmGloss'), g('flat.dimples'), 0);
    u.uBed.value.setRGB(...g('water.bed'));
    u.uTint.value.setRGB(...g('water.tint'));
    u.uDamp.value.set(g('flat.dampGloss'), g('flat.dampRough'));
    u.uVeil.value.set(g('flat.veil'), g('flat.veilHeight') / u.uVeilFar.value);
    u.uVeilColor.value.setRGB(...g('flat.veilColor'));
    u.uShoreHeight.value = g('flat.shoreHeight');
    u.uShoreColor.value.setRGB(...g('flat.shoreColor'));
  };
  T({ id: 'flat.sand', group: 'Sand', label: 'Sand color (dry)', type: 'color', value: [...D.sand], onChange: sync });
  T({ id: 'flat.skyLight', group: 'Sand', label: 'Sky light on the sand', min: 0, max: 4, step: 0.01, value: D.skyLight });
  T({ id: 'flat.wetDark', group: 'Sand', label: 'Soaked sand against dry (1 = as light)', min: 0.2, max: 1, step: 0.01, value: D.wetDark, onChange: sync });
  T({ id: 'flat.lightRelief', group: 'Sand', label: 'Low light models the relief', min: 0, max: 1, step: 0.01, value: D.lightRelief, onChange: sync });
  T({ id: 'flat.dampGloss', group: 'Sand', label: 'Shine of damp sand', min: 0, max: 0.6, step: 0.01, value: D.dampGloss, onChange: sync });
  T({ id: 'flat.dampRough', group: 'Sand', label: 'Roughness of damp sand', min: 0.02, max: 0.35, step: 0.005, value: D.dampRough, onChange: sync });
  T({ id: 'flat.mottle', group: 'Sand', label: 'Patches of lighter and darker sand', min: 0, max: 1.5, step: 0.01, value: D.mottle, onChange: sync });
  T({ id: 'flat.grain', group: 'Sand', label: 'Grain', min: 0, max: 1.5, step: 0.01, value: D.grain, onChange: sync });
  T({ id: 'flat.shells', group: 'Sand', label: 'Bits of shell', min: 0, max: 1, step: 0.01, value: D.shells, onChange: sync });
  T({ id: 'flat.farWet', group: 'Lay of the land', label: 'Far off: wetter than the photo', min: -0.5, max: 0.5, step: 0.01, value: D.farWet, onChange: sync });
  T({ id: 'flat.farPools', group: 'Lay of the land', label: 'Far off: pools and bars', min: 0, max: 1, step: 0.01, value: D.farPools, onChange: sync });
  T({ id: 'flat.dimples', group: 'Lay of the land', label: 'Dimples a hand wide: height', unit: 'm', min: 0, max: 0.02, step: 0.0005, value: D.dimples, onChange: sync });
  T({ id: 'flat.outside', group: 'Lay of the land', label: 'Wetness beyond the photo', min: 0, max: 1, step: 0.01, value: D.outside, onChange: sync });
  T({ id: 'flat.hummockHeight', group: 'Lay of the land', label: 'Swells and puddles: height', unit: 'm', min: 0, max: 0.08, step: 0.001, value: D.hummockHeight, onChange: sync });
  T({ id: 'flat.hummockSize', group: 'Lay of the land', label: 'Swells and puddles: size', unit: 'm', min: 0.8, max: 12, step: 0.1, value: D.hummockSize, onChange: sync });
  T({ id: 'flat.tread', group: 'Trodden sand', label: 'Footprints and scuffs: depth', unit: 'm', min: 0, max: 0.06, step: 0.001, value: D.tread, onChange: sync });
  T({ id: 'flat.treadSize', group: 'Trodden sand', label: 'Footprints: width', unit: 'm', min: 0.05, max: 0.4, step: 0.005, value: D.treadSize, onChange: sync });
  T({ id: 'flat.puddles', group: 'Trodden sand', label: 'Wet sand: film in the hollows, sand between (0 = an even sheen)', min: 0, max: 1, step: 0.01, value: D.puddles, onChange: sync });
  T({ id: 'flat.streak', group: 'Trodden sand', label: 'Streakiness: how many times wider than high a hollow is seen', min: 2, max: 30, step: 0.5, value: D.streak, onChange: sync });
  T({ id: 'flat.rippleHeight', group: 'Ripple marks', label: 'Height', unit: 'm', min: 0, max: 0.04, step: 0.0005, value: D.rippleHeight, onChange: sync });
  T({ id: 'flat.rippleSize', group: 'Ripple marks', label: 'Size (18 marks)', unit: 'm', min: 0.5, max: 4, step: 0.02, value: D.rippleSize, onChange: sync });
  T({ id: 'flat.rippleFine', group: 'Ripple marks', label: 'Fine layer height', unit: 'm', min: 0, max: 0.015, step: 0.0005, value: D.rippleFine, onChange: sync });
  T({ id: 'flat.rippleTurn', group: 'Ripple marks', label: 'Turned by', unit: 'deg', min: -90, max: 90, step: 1, value: D.rippleTurn, onChange: sync });
  T({ id: 'flat.casts', group: 'Worm casts and shells', label: 'Amount', min: 0, max: 1, step: 0.01, value: D.casts, onChange: sync });
  T({ id: 'flat.castHeight', group: 'Worm casts and shells', label: 'Height', unit: 'm', min: 0, max: 0.08, step: 0.001, value: D.castHeight, onChange: sync });
  T({ id: 'flat.castSize', group: 'Worm casts and shells', label: 'Size (nine clods side by side)', unit: 'm', min: 0.3, max: 4, step: 0.02, value: D.castSize, onChange: sync });
  T({ id: 'flat.flecks', group: 'Worm casts and shells', label: 'Flecks far off', min: 0, max: 1, step: 0.01, value: D.flecks, onChange: sync });
  T({ id: 'flat.castDark', group: 'Worm casts and shells', label: 'Darkness (1 = as the sand)', min: 0.1, max: 1, step: 0.01, value: D.castDark, onChange: sync });
  T({ id: 'flat.shoreHeight', group: 'Far shore', label: 'Height', unit: 'm', min: 0, max: 40, step: 0.5, value: D.shoreHeight, onChange: sync });
  T({ id: 'flat.shoreColor', group: 'Far shore', label: 'Color', type: 'color', value: [...D.shoreColor], onChange: sync });
  T({ id: 'flat.veil', group: 'Sea haze on the horizon', label: 'Thickness', min: 0, max: 1, step: 0.01, value: D.veil, onChange: sync });
  T({ id: 'flat.veilHeight', group: 'Sea haze on the horizon', label: 'Height', unit: 'm', min: 10, max: 400, step: 5, value: D.veilHeight, onChange: sync });
  T({ id: 'flat.veilColor', group: 'Sea haze on the horizon', label: 'Color', type: 'color', value: [...D.veilColor], onChange: sync });
  W({ id: 'water.tint', group: 'Tide', label: 'Tint of the mirror image', type: 'color', value: [...D.tint], onChange: sync });
  W({ id: 'water.bed', group: 'Tide', label: 'Light out of shallow water', type: 'color', value: [...D.bed], onChange: sync });
  W({ id: 'water.level', group: 'Tide', label: 'Wet sand: how much its grain scatters the mirror image', min: 0, max: 0.4, step: 0.005, value: D.level, onChange: sync });
  W({ id: 'water.reach', group: 'Tide', label: 'Wet sand: grain in its shine (0 = an even shine)', min: 0, max: 1.5, step: 0.05, value: D.reach, onChange: sync });
  W({ id: 'water.filmGloss', group: 'Tide', label: 'Mirror of soaked sand (1 = as the water)', min: 0, max: 1, step: 0.01, value: D.filmGloss, onChange: sync });
  W({ id: 'water.filmRough', group: 'Tide', label: 'Roughness of water and soaked sand', min: 0.002, max: 0.3, step: 0.005, value: D.filmRough, onChange: sync });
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
      // One drawn pixel, as a slope of the line of sight: the sand's detail is sized by it, so that
      // none is smaller than the pixels a level really draws (a level that draws small and enlarges
      // has larger ones, and coarser sand).
      const drawn = Math.max(2, ctx.size.height * (ctx.quality.drawScale ?? 1));
      u.uFleck.value.y = 2 / (ctx.camera.projectionMatrix.elements[5] * drawn);
      // The light of the whole sky on the flat, from the sky's own colors: mostly the lit cloud
      // deck overhead and the bright sky low down, and a little of the cool fill from behind.
      const z = shared.uSkyZenith.value;
      const m = shared.uSkyMid.value;
      const o = shared.uSkyHorizon.value;
      const f = shared.uFillLight.value;
      const k = shared.uAmbient.value * g('flat.skyLight');
      // The bright sky stands low over the horizon where the sun went down.
      const sun = shared.uSunDir.value;
      const flatLen = Math.hypot(sun.x, sun.z) || 1;
      u.uGlowDir.value.set((sun.x / flatLen) * 0.9903, 0.1392, (sun.z / flatLen) * 0.9903);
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
      scene.remove(mesh, shore, veilMesh);
      veilGeo.dispose();
      veilMat.dispose();
      geometry.dispose();
      shoreGeo.dispose();
      shoreMat.dispose();
      for (const m of materials.values()) m.dispose();
      if (detail) detail.dispose();
      layout.dispose();
    },
  };
}
