// Five Kinderdijk ground-sailer mills, modeled in code. Mill 1 is the hero, mill 2 has medium detail,
// mills 3 to 5 keep outline, tail and lattice. Every mill is three moving parts: body, cap with tail, sails.
import { Builder } from './windmills/builder.js';
import { makeShape, buildBody, buildPlinth, buildCurb, buildFittings, buildPosts, buildClutter, buildCap, buildTail, buildCapFittings, buildSails } from './windmills/parts.js';

const DEG = Math.PI / 180;

// Per-mill differences, measured in the photo. k: body width, turn: wall orientation (deg), cap: see
// makeShape, sail: see buildSails, veil: how much sky the fine lattice of a far sail takes away,
// haze: share of the scene's haze the mill gets (in the photo the far bodies stay darker than the air suggests),
// air: cool light scattered in front of the body on top of that, which turns the last bodies slate; the caps get
// little of it. bleed: warm sky light that spills around thin far sails. clutter: side of the lean-to at its foot.
const VARIANT = {
  mill1: {
    k: 1.0, turn: 0, haze: 1, cap: { droop: 0.032, drop: 0.08, h: 1.02 }, tail: {},
    sail: { lead: [-0.8, -0.36], slim: [1, 1, 0.85, 1], board: [0.2, 0.4], edge: [2.1, 2.65], twist: [32, 13] },
  },
  mill2: {
    k: 0.96, turn: 12, haze: 1.5, bleed: 0.004, clutter: 1, veil: 0.1, cap: { dome: 0.1, w: 1.12, h: 0.97 }, tail: { spruit: 7.1, short: 3.6, foot: -8.6, wheel: true },
    sail: { lead: [-0.66, -0.48], board: [0.24, 0.42], edge: [2.2, 2.45], twist: [22, 4] },
  },
  mill3: {
    k: 1.02, turn: 30, haze: 0.8, air: 0.017, bleed: 0.008, clutter: -1, cap: { dome: 0.15, w: 1.1, h: 0.88, drop: 0.25 }, tail: { spruit: 7.1, short: 4.3, foot: -8.0 }, veil: 0.19,
    sail: { lead: [-0.5, -0.5], board: [0.34, 0.4], edge: [2.4, 2.6], twist: [16, 2] },
  },
  mill4: {
    k: 1.05, turn: 5, haze: 0.35, air: 0.029, bleed: 0.014, clutter: 1, cap: { dome: 1, flat: 3.6, w: 1.0, h: 1.03, drop: 0.2 }, tail: { spruit: 5.6, short: 4.1, foot: -8.4 }, veil: 0.26,
    sail: { lead: [-0.34, -0.32], board: [0.27, 0.3], edge: [2.2, 2.6], twist: [14, -4] },
  },
  mill5: {
    k: 1.08, turn: 20, haze: 0.28, air: 0.034, bleed: 0.02, clutter: -1, cap: { dome: 1, flat: 5, w: 1.12, h: 0.8, drop: 0.2 }, tail: { spruit: 4.8, short: 3.2, foot: -8.0 }, veil: 0.24,
    sail: { lead: [-0.39, -0.38], board: [0.31, 0.33], edge: [1.8, 2.2], twist: [16, 0] },
  },
};

// Mean albedo (linear) used where a mill has no texture maps.
const THATCH = [0.195, 0.135, 0.107];
const CAP_THATCH = [0.115, 0.078, 0.055]; // the main mill's cap is older and darker than its body
const BRICK = [0.2, 0.12, 0.085];
const CURB = [0.76, 0.4, 0.12];
// Color of the light that far mills gain from the air in front of them, and from the sky around thin parts.
const AIR = [0.15, 0.75, 1];
const BLEED = [1, 0.2, 0.05];
// How far the middle of a horizontal sail hangs below the line from hub to tip, m.
const SAG = 0.13;

export async function create(ctx) {
  const { THREE, scene, CONFIG, params, uniforms } = ctx;
  const group = new THREE.Group();
  group.name = 'windmills';
  const noise = ctx.ground.noise2;
  const mills = [];
  const maps = loadMaps(ctx);
  const cam = CONFIG.CAMERA.position;

  for (const m of CONFIG.MILLS) {
    const f = CONFIG.millFrame(m);
    const rnd = ctx.rng(`windmill-${m.id}`);
    const va = VARIANT[m.id] ?? VARIANT.mill3;
    const hero = m.detail === 'hero';
    const mid = m.detail === 'mid';
    const s = makeShape(m, va.k, va.cap);

    const uDetail = { value: 1 };
    const uHaze = { value: new THREE.Vector2() };
    const mats = {};
    const uSag = { value: new THREE.Vector3(0, 0, m.radius) };
    const light = {
      body: AIR.map((c) => c * (va.air ?? 0)),
      cap: AIR.map((c, i) => 0.2 * c * (va.air ?? 0) + 0.3 * BLEED[i] * (va.bleed ?? 0)),
      yard: [0, 0, 0],
      sails: BLEED.map((c) => c * (va.bleed ?? 0)),
    };
    const material = (part, kind) =>
      (mats[`${part}-${kind}`] ??= makeMaterial(ctx, part, kind, hero ? maps[kind] : null, { uDetail, uHaze, uSag, uAir: { value: new THREE.Vector3(...light[part]) } }, va.veil));

    // Collects builders by [part][material]. Lower-detail mills fold all but the veil into one plain material.
    const parts = { body: {}, yard: {}, cap: {}, sails: {} };
    const get = (part, kind) => {
      const key = hero || kind === 'veil' ? kind : 'plain';
      return (parts[part][key] ??= new Builder(rnd));
    };
    const use = (part, kind, color, tile) => {
      const b = get(part, kind);
      b.detail = 0;
      b.shade = null;
      b.tile = tile ?? 1.5;
      b.color = color;
      return b;
    };

    // Unit vectors toward the photo camera and to its right, for things placed by eye from the photo.
    const n = new THREE.Vector3(cam[0] - m.x, 0, cam[2] - m.z).normalize();
    const r = new THREE.Vector3(n.z, 0, -n.x);
    const lean = hero ? -0.18 : 0; // the photo's body sits a hand to the left of the sail axis
    const tipLean = hero ? -0.2 : 0;
    const off = [r.x * lean, r.z * lean];
    const tip = [r.x * tipLean, r.z * tipLean];

    // Body.
    const size = hero ? { cols: 14, rows: 44, relief: 1 } : mid ? { cols: 6, rows: 18, relief: 0.8 } : { cols: 3, rows: 10, relief: 0.4 };
    buildBody(use('body', 'thatch', THATCH, 2), s, noise, { ...size, off, tip });
    buildPlinth(use('body', 'brick', BRICK, 2), s, { off, cols: hero ? 4 : 2 });
    buildCurb(use('body', 'paint', CURB), s, { off: [off[0] + tip[0], off[1] + tip[1]], front: (m.yawDeg - va.turn) * DEG });
    const yard = { n, r };
    const groundAt = (x, z) => ctx.groundHeight(m.x + x, m.z + z) - m.ground;
    if (hero) {
      const paint = get('body', 'paint');
      const wood = get('body', 'wood_weathered');
      buildFittings(paint, get('body', 'wood_tarred'), wood, s, off, yard);
      buildPosts(paint, wood, s, yard, groundAt);
    } else buildClutter(use('yard', 'wood_weathered'), yard, groundAt, va.clutter);

    // Cap with tail.
    const capOpt = hero ? { slices: 44, across: 44, relief: 1 } : mid ? { slices: 22, across: 22, relief: 0.7 } : { slices: 12, across: 14, relief: 0.3 };
    const dx = lean + tipLean;
    buildCap(use('cap', 'thatch', hero ? CAP_THATCH : THATCH, 2), get('cap', 'wood_tarred'), get('cap', 'paint'), s, noise, { ...capOpt, dx, hero });
    buildTail(get('cap', 'wood_weathered'), get('cap', 'wood_tarred'), s, { dx: lean, layout: va.tail, hero, sides: hero ? 8 : mid ? 6 : 4, fat: hero ? 1.15 : mid ? 1 : 1.15 });
    if (hero || mid) buildCapFittings(get('cap', 'paint'), s, dx);

    // Sails: one rotating object per mill.
    const sail = hero ? { bars: 32, bar: 0.064, lath: 0.07, segs: 10 } : mid ? { bars: 34, bar: 0.05, lath: 0.07, segs: 5 } : { bars: 0, lath: 0.05, segs: 3 };
    buildSails(get('sails', 'wood_weathered'), hero || mid ? get('sails', 'paint') : null, va.veil ? get('sails', 'veil') : null, m.radius, { ...sail, ...va.sail, hero, mid, rnd });

    const root = new THREE.Group();
    root.name = m.id;
    const body = new THREE.Group();
    body.rotation.y = va.turn * DEG;
    const cap = new THREE.Group();
    const head = new THREE.Group();
    head.position.set(0, m.hub, CONFIG.MILL_HUB_OFFSET);
    head.rotation.x = -f.tilt;
    const sails = new THREE.Group();
    head.add(sails);
    cap.add(head);
    root.add(body, cap);
    group.add(root);

    let triangles = 0;
    let calls = 0;
    for (const [part, holder] of [['body', body], ['yard', root], ['cap', cap], ['sails', sails]])
      for (const kind in parts[part]) {
        const b = parts[part][kind];
        if (!b.pos.length) continue;
        if (hero && maps[kind]) b.col = b.col.map((c, i) => c / MAP_MEAN[kind][i % 3]);
        const mesh = new THREE.Mesh(b.geometry(), material(part, kind));
        mesh.name = `${m.id}-${part}-${kind}`;
        holder.add(mesh);
        triangles += b.triangles;
        calls++;
      }
    mills.push({ m, f, root, cap, sails, mats, uDetail, uHaze, uSag, haze: va.haze, triangles, calls, set: { speed: 1, angle: 0, turn: 0, bright: 1, detail: 1 }, spin: 0 });
  }
  scene.add(group);

  // --- Debug parameters. The sliders act on the selected mill, or on all. --------
  let loadingSliders = false;
  const target = () => {
    const pick = params.get('mills.select');
    return pick === 'All' ? mills : [mills[Number(pick.slice(5)) - 1]];
  };
  const bind = (key, fn) => (v) => {
    if (loadingSliders) return;
    for (const k of target()) {
      k.set[key] = v;
      fn?.(k, v);
    }
  };
  const define = (id, label, key, opt, fn) => params.define({ id: `mills.${id}`, tab: 'Windmills', label, ...opt, onChange: bind(key, fn) });
  params.define({
    id: 'mills.select',
    tab: 'Windmills',
    label: 'Mill',
    type: 'select',
    value: 'All',
    options: ['All', ...mills.map((_, i) => `Mill ${i + 1}`)],
    onChange() {
      // Show the chosen mill's own values without changing any mill.
      const s = target()[0].set;
      loadingSliders = true;
      for (const [id, key] of [['bladeSpeed', 'speed'], ['bladeAngle', 'angle'], ['capDirection', 'turn'], ['brightness', 'bright'], ['detail', 'detail']])
        if (params.has(`mills.${id}`)) params.set(`mills.${id}`, s[key]);
      loadingSliders = false;
    },
  });
  define('bladeSpeed', 'Blade speed', 'speed', { min: 0, max: 5, step: 0.01, value: 1 });
  define('bladeAngle', 'Blade angle', 'angle', { min: -90, max: 90, step: 1, value: 0, unit: 'deg' });
  define('capDirection', 'Cap direction', 'turn', { min: -180, max: 180, step: 1, value: 0, unit: 'deg' });
  define('brightness', 'Brightness', 'bright', { min: 0.2, max: 4, step: 0.01, value: 1 }, (k, v) => {
    for (const kind in k.mats) k.mats[kind].color.setScalar(v * BASE_TONE);
  });
  define('detail', 'Detail', 'detail', { min: 0, max: 1, step: 0.01, value: 1 }, (k, v) => {
    k.uDetail.value = v;
    for (const kind in k.mats) if (k.mats[kind].normalMap) k.mats[kind].normalScale.setScalar(v);
  });

  return {
    group,
    rotors: mills.map((k) => k.sails), // turning about their own z axis
    stats: mills.map(({ m, triangles, calls }) => ({ id: m.id, triangles, calls })),
    update(dt, t) {
      const wind = uniforms.uWindSpeed.value / CONFIG.WIND.speed;
      const ground = uniforms.uGroundScale.value;
      for (const k of mills) {
        k.uHaze.value.set(uniforms.uHaze.value.x * k.haze, uniforms.uHaze.value.y);
        const rate = ((k.m.rpm * 2 * Math.PI) / 60) * k.set.speed * wind;
        k.spin = ctx.isShot ? rate * t : (k.spin + rate * dt) % (2 * Math.PI);
        k.sails.rotation.z = (k.m.bladeDeg + k.set.angle) * DEG + k.spin;
        const sag = (4 * SAG) / k.m.radius ** 2;
        k.uSag.value.x = -Math.sin(k.sails.rotation.z) * sag;
        k.uSag.value.y = -Math.cos(k.sails.rotation.z) * sag;
        k.cap.rotation.y = k.f.yaw + k.set.turn * DEG;
        k.root.position.set(k.m.x, k.m.ground * ground, k.m.z);
      }
    },
    dispose() {
      scene.remove(group);
      group.traverse((o) => o.geometry?.dispose());
      for (const k of mills) for (const kind in k.mats) k.mats[kind].dispose();
      for (const kind in maps) for (const t of Object.values(maps[kind])) t.dispose();
    },
  };
}

// Texture sets from textures/, hero mill only.
const TEXTURED = ['thatch', 'brick', 'wood_tarred', 'wood_weathered'];
// Mean linear albedo of each map: part colors are absolute, so textured parts are tinted relative to this.
const MAP_MEAN = { thatch: [0.133, 0.103, 0.077], brick: [0.236, 0.135, 0.1], wood_tarred: [0.065, 0.053, 0.041], wood_weathered: [0.241, 0.207, 0.173] };
function loadMaps(ctx) {
  const maps = {};
  for (const name of TEXTURED)
    maps[name] = {
      map: ctx.loadTexture(`${name}_albedo.webp`, { srgb: true }),
      normalMap: ctx.loadTexture(`${name}_normal.webp`),
      roughnessMap: ctx.loadTexture(`${name}_rough.webp`),
    };
  return maps;
}

// Overall darkening of every mill surface so that, under the overhead sky fill, the bodies sit at
// the photo's tone (dark warm brown, a little above black). The Brightness slider multiplies it.
const BASE_TONE = 0.5;
function makeMaterial(ctx, part, kind, maps, own, veil) {
  const rough = { thatch: 0.95, brick: 0.85, wood_tarred: 0.82, wood_weathered: 0.85, paint: 0.6, plain: 0.92, veil: 0.92 }[kind];
  const mat = new ctx.THREE.MeshStandardMaterial({ vertexColors: true, roughness: maps ? 1 : rough, metalness: 0, ...(maps ?? {}) });
  // The cap is a shell: draw its inside too, so no sliver of sky shows between thatch and gable.
  if (kind === 'thatch' || kind === 'plain' || kind === 'veil') mat.side = ctx.THREE.DoubleSide;
  if (kind === 'veil') {
    mat.transparent = true;
    mat.opacity = veil;
    mat.depthWrite = false;
  }
  mat.color.setScalar(BASE_TONE);
  mat.name = `mill-${kind}`;
  const brick = kind === 'brick';
  const glows = (kind === 'thatch' || kind === 'plain' || brick) && part !== 'sails';
  mat.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, own);
    ctx.addSharedUniforms(shader);
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nattribute float aDetail;\nuniform float uDetail;\nuniform vec3 uSag;\nvarying float vOpen;')
      // Parts above the detail level collapse to a point and draw nothing.
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        vOpen = step(0.0, aDetail);
        ${part === 'sails' ? '// A blade lying across bends down; uSag.xy is the downward pull in the frame of the turning sails, z the sail length.\nvec2 along = abs(position.xy);\nif (along.x > along.y) transformed.y += uSag.y * along.x * (uSag.z - along.x); else transformed.x += uSag.x * along.y * (uSag.z - along.y);' : ''}
        if ((aDetail < 0.0 ? -1.0 - aDetail : aDetail) > uDetail) transformed = vec3(0.0);`);
    const lit = [];
    // Tarred and dirty wood swallows the sheen of the sky too, not only its diffuse light.
    if (kind.startsWith('wood')) lit.push('outgoingLight *= mix(0.3, 1.0, clamp(vColor.g * 1.6, 0.0, 1.0));');
    // Loose reed ends stand off the thatch and let some of the sky behind it through: a warm flank on the sides
    // that turn toward the sunset, strongest at the very outline. The brick foot takes the same grazing light.
    if (glows)
      lit.push(`float toGlow = smoothstep(-0.75, 0.35, dot((vec4(normal, 0.0) * viewMatrix).xyz, normalize(vec3(uSunDir.x, 0.0, uSunDir.z) + 0.35 * vec3(-uSunDir.z, 0.0, uSunDir.x))));
        float rim = 1.0 - abs(dot(normalize(vNormal), away));
        outgoingLight += sky * vec3(1.0, 0.42, 0.2) * diffuseColor.rgb * toGlow * vOpen * ${brick ? '0.3' : '1.0'} * (0.2 * toGlow + 4.5 * pow(rim, 3.0));`);
    lit.push('outgoingLight += uAir * dot(sky, vec3(0.3333));');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\n#include <kd_shared_pars>\n#include <kd_atmosphere>\nuniform vec3 uAir;\nvarying float vOpen;')
      .replace(
        '#include <opaque_fragment>',
        `{
          vec3 away = -normalize(vViewPosition);
          vec3 dir = (vec4(away, 0.0) * viewMatrix).xyz;
          vec3 sky = kdAtmosphere(normalize(vec3(dir.x, max(dir.y, 0.03), dir.z)));
          ${lit.join('\n')}
        }
        #include <opaque_fragment>${part === 'sails' && kind !== 'veil' ? '\nif (uGather > 0.5) gl_FragColor.a = 3.0; // a turning sail (core/temporal.js)' : ''}`
      );
  };
  mat.customProgramCacheKey = () => `mill-${part === 'sails'}-${glows}-${brick}-${kind.startsWith('wood')}-${kind === 'veil'}`;
  return mat;
}
