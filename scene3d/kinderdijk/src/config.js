// Shared numbers for the whole scene. This file is the code form of ART_BIBLE.md.
// Units: meters. Y is up. Water surface is y = 0. The canal and the dike run along -Z.
// Only the lead edits this file. Asset modules read it and never keep private copies.

export const FRAME = { width: 2752, height: 1536, aspect: 2752 / 1536 };

// Camera solved from the photo (focal length 1965 px at 2752 px width, i.e. 70 deg horizontal).
export const CAMERA = {
  position: [0, 2.6, 0],
  yawDeg: 26.28, // left of -Z (toward -X)
  pitchDeg: 13.73, // up
  fovY: 42.69,
  near: 0.25,
  far: 12000,
};

export function cameraForward(yawDeg = CAMERA.yawDeg, pitchDeg = CAMERA.pitchDeg) {
  const y = (yawDeg * Math.PI) / 180;
  const p = (pitchDeg * Math.PI) / 180;
  return [-Math.sin(y) * Math.cos(p), Math.sin(p), -Math.cos(y) * Math.cos(p)];
}

// Light. The sun is just below the horizon, behind the main mill. dir points toward the sun.
export const SUN = {
  azimuthDeg: 29.4, // left of -Z, same convention as the camera yaw
  elevationDeg: -2.5,
  color: [1.0, 0.42, 0.16], // linear, reddened by the long path through the air
  intensity: 1.0,
};

export function sunDirection(azimuthDeg = SUN.azimuthDeg, elevationDeg = SUN.elevationDeg) {
  const a = (azimuthDeg * Math.PI) / 180;
  const e = (elevationDeg * Math.PI) / 180;
  return [-Math.sin(a) * Math.cos(e), Math.sin(e), -Math.cos(a) * Math.cos(e)];
}

// One wind for everything. dir is the direction the air moves toward, in the XZ plane.
export const WIND = {
  dir: [-0.777, -0.63], // [x, z], unit length. The main mill faces into it.
  speed: 3.0, // m/s, gentle breeze
  gust: 0.45, // 0..1 strength of gusts on top of the base wind
  gustScale: 38.0, // meters between gust fronts
  gustSpeed: 0.55, // how fast gust fronts travel, as a fraction of wind speed
};

// Levels. All heights are above the water surface.
export const LEVELS = {
  water: 0,
  waterBed: -1.2,
  millYard: 0.45, // ground under the mills
  leftBank: 0.4,
  dikeTop: 1.0, // the camera stands on this, eye 1.6 m above it
  field: 0.4,
};

// Layout in plan view (X, Z), solved from the photo. The dike, path and canal run straight along -Z.
export const LAYOUT = {
  // Dike cross-section along X: reeds in the shallows, slope, flat crest with the path, slope, ditch.
  dike: { xReedsOuter: -9.0, xWater: -3.2, xCrestL: -1.2, xCrestR: 3.6, xDitch: 8.0 },
  path: { xCenter: 1.54, width: 1.42, trackWidth: 0.56 }, // one gravel track; trackWidth is the width of a wheel lane in it
  // Strip of water right of the dike, field beyond. xNear and xFar are its usual edges; course lists its true
  // edges as [z, near x, far x], measured in the photo. Where near is beyond far the ditch is silted up. It
  // narrows to a point some 150 m ahead, and a small pool lies farther on.
  ditchRight: { xNear: 8.0, xFar: 12.3, course: [[40, 7.2, 12.8], [-45, 7.2, 12.7], [-59, 7.2, 12.6], [-74, 7.4, 12.5], [-92, 7.7, 12.3], [-109, 7.8, 12.2], [-120, 7.7, 11.4], [-132, 7.7, 10.6], [-144, 7.9, 9.4], [-150, 8.9, 8.1], [-157, 8.0, 7.2], [-164, 7.0, 8.6], [-184, 7.0, 8.7], [-196, 8.0, 7.0]] },
  canal: { xLeft: -27.5, xRight: -3.2 }, // straight canal, mill side on the left
  // Shore of the mill land, as a polyline of [x, z] waterline points: along the canal from the far north, where
  // the land slowly closes the canal in, around the corner in front of the main mill, then west along the
  // basin. Measured in the photo wherever it is in view. Along the canal's far reach (z -100 to -260) it lies
  // 3 to 5 m west of the photo's line of bright water: the bank and its growth mirror as a dark band below the
  // waterline, and that band, not the waterline, is where the bright water begins for the eye.
  millShore: [
    [-11.5, -1500], [-11.5, -420], [-12, -340], [-14, -290], [-18.9, -254.5], [-23, -234], [-26.2, -213.5], [-27.7, -186], [-27.7, -159],
    [-30.5, -134], [-30, -111], [-26.6, -95.5], [-28.6, -88], [-28.2, -81], [-26.6, -74.5], [-27.6, -69], [-28.6, -62],
    [-28.3, -54], [-27.4, -47.5], [-26.7, -42.6], [-27.8, -39.8], [-32.4, -37.5], [-41.6, -32.8], [-47.8, -27.5], [-62, -19], [-90, -10], [-400, -8],
  ],
  basinSouthShoreZ: 34, // south bank of the basin, behind and left of the camera, outside the photo frame
  treeLineDist: 900,
};

// The five mills. x, z is the center of the body at ground level. yawDeg is the direction the sails
// face (0 = facing +Z, positive toward +X). hub is the height of the sail cross above the ground.
// bladeDeg is the photo angle of blade 0 from straight up, counterclockwise seen from the front.
// rpm is the turning speed when the wind is at WIND.speed.
export const MILL_SHAFT_TILT_DEG = 13; // windshaft tilts up at the front, so the sail plane leans back
export const MILL_HUB_OFFSET = 3.6; // horizontal distance from the body axis to the sail cross
export const MILLS = [
  { id: 'mill1', x: -61.1, z: -79.0, ground: 0.35, hub: 13.89, radius: 13.9, yawDeg: 57, bladeDeg: -2, rpm: 3.1, detail: 'hero' },
  { id: 'mill2', x: -65.7, z: -221.1, ground: 0.1, hub: 13.85, radius: 14.2, yawDeg: 11, bladeDeg: 44.3, rpm: 2.6, detail: 'mid' },
  { id: 'mill3', x: -80.0, z: -411.3, ground: 0.45, hub: 13.76, radius: 13.9, yawDeg: 14.5, bladeDeg: 6.4, rpm: 3.4, detail: 'far' },
  { id: 'mill4', x: -83.1, z: -596.0, ground: 0.45, hub: 14.07, radius: 13.9, yawDeg: 35.7, bladeDeg: -30.1, rpm: 2.9, detail: 'far' },
  { id: 'mill5', x: -86.3, z: -779.9, ground: 0.45, hub: 14.6, radius: 13.9, yawDeg: 18, bladeDeg: 15, rpm: 3.2, detail: 'far' },
];

// Clear-sky and haze colors, linear RGB before exposure. Starting values, tuned by the sky builder.
export const ATMOSPHERE = {
  zenith: [0.04, 0.036, 0.08],
  mid: [0.64, 0.37, 0.39],
  horizon: [0.76, 0.26, 0.10],
  glow: [0.78, 0.52, 0.19],
  glowWidthDeg: 17,
  glowHeightDeg: 6,
  hazeDensity: 0.00012, // per meter at ground level, at the haze setting's 1: the haze the scene was built with
  haze: 3.96, // the haze setting; over 1 it also lies over the sky (see setHaze)
  hazeHeight: 40, // meters, scale height of the haze layer
};

// Light that does not come from the visible sunset sky. `fill` is the brightness (scene units) of the
// cool twilight sky overhead and behind the camera; the photo's ground is lit mostly by it.
export const LIGHT = {
  fill: 0.18,
  fillColor: [0.8, 0.9, 1.0],
};

export const POST = {
  exposure: 1.0,
  contrast: 1.08,
  saturation: 1.1,
  // Nothing in this scene is bright enough to bloom at the old threshold of 1.6, so the old strength of
  // 0.08 added nothing. Strength 0 gives the same picture, and the lower threshold makes the slider work.
  bloom: 0,
  bloomThreshold: 0.6,
  glare: 0.03, // share of all light scattered into a soft halo by the lens
  softness: 0.9, // lens blur radius, in pixels of the 2752 pixel wide photo
  smoothing: 0, // reach of the camera's noise reduction (smears low-contrast detail, keeps edges), same unit
  vignette: 0.22,
  grain: 0.016,
  grainColor: 0.5, // color noise per channel, as a share of the grain (measured in the photo's flat sky)
};

// Quality tiers. Asset modules read ctx.quality and scale their own counts with these.
// `high` (Ultra) has the values Eric picked on a 3440 pixel wide monitor (2027-01-01); `medium` (High) is
// about halfway between `low` and `high` in what costs time.
export const QUALITY = {
// pixelRatio, full: the picture's size (pictureRatio in core/post.js).
// drawScale: the scene is drawn at this share of the picture's width and frames are gathered into the full
// picture (core/temporal.js); null draws it at full size. gather: for how long, against
// the usual 1 (more: smoother edges, slower to follow). msaa counts at the size it is drawn at;
// still: the land and the mills' bodies are painted once while the camera stands still (core/still.js).
// On at every level: drawn in every frame instead, they cost a phone 1.9 ms at `high`.
// msaaFull is what goes with drawing at full size (frozen frames, and the speed test's comparison).
// cloudEvery: the clouds are worked out in one frame of this many (the others keep the last result).
// At `high` too since 0.76.1: on a phone (Adreno 740, the speed test) every frame cost 3.1 ms of 30.6.
// cloudCell: of each square of so many cloud pixels, one is worked out at a time (the clouds are
// gathered over frames too, assets/sky.js).
// lod: plants by distance (assets/vegetation/lod.js). For reeds, grass and bushes: the distance in meters
// from which a plant is drawn simpler, and the distance from which it joins a clump picture. mirror: the
// share of those distances that counts in the mirror image. clump: plants in a clump. The frozen frames
// of the cycles (`shot`) draw every plant whole.
// plants: how much grass and how many bushes a level grows, as a share of the scene's full amount (the
// Foliage tab's two sliders; vegetation then thins every kind of plant alike). Bushes: 1.5 on every level.
  low: { name: 'low', pixelRatio: 1.0, full: 0, drawScale: 0.5, gather: 1, still: true, cloudScale: 0.2, cloudSteps: 28, cloudEvery: 4, cloudCell: 2, reflectionScale: 0.4, vegetation: 0.2, plants: { grass: 0, shrub: 1.5 }, msaa: 2, msaaFull: 0, bloom: true, lod: { on: true, reed: [5, 5], grass: [5, 5], shrub: [5, 5], mirror: 0.2, clump: 2 } },
  medium: { name: 'medium', pixelRatio: 1.0, full: 0.5, drawScale: 0.65, gather: 1.5, still: true, cloudScale: 0.5, cloudSteps: 48, cloudEvery: 2, cloudCell: 4, reflectionScale: 0.55, vegetation: 0.6, plants: { grass: 0.5, shrub: 1.5 }, msaa: 2, msaaFull: 2, bloom: true, lod: { on: true, reed: [25, 45], grass: [20, 35], shrub: [55, 80], mirror: 0.4, clump: 4 } },
  high: { name: 'high', pixelRatio: 1.5, full: 1, drawScale: 0.8, gather: 2, still: true, cloudScale: 0.8, cloudSteps: 72, cloudEvery: 2, cloudCell: 4, reflectionScale: 0.7, vegetation: 1.0, plants: { grass: 1, shrub: 1.5 }, msaa: 2, msaaFull: 4, bloom: true, lod: { on: true, reed: [45, 80], grass: [30, 60], shrub: [100, 150], mirror: 0.6, clump: 5 } },
  shot: { name: 'shot', pixelRatio: 1.0, full: 0, drawScale: null, gather: 1, still: false, cloudScale: 0.75, cloudSteps: 96, cloudEvery: 1, cloudCell: 2, reflectionScale: 1.0, vegetation: 1.0, plants: { grass: 1, shrub: 1 }, msaa: 4, msaaFull: 4, bloom: true, lod: { on: false, reed: [45, 80], grass: [30, 60], shrub: [40, 40], mirror: 0.6, clump: 5 } },
};

export const SEED = 20261222;

// Where things land in the photo, in full-resolution pixels (2752 x 1536).
// tools/landmarks.mjs projects the world points with the camera above and reports the error.
export const LANDMARKS = [
  { name: 'mill1 hub', world: 'hub:mill1', px: [1004, 1000] },
  { name: 'mill1 top tip', world: 'tip:mill1:0', px: [1006, 738] },
  { name: 'mill1 left tip', world: 'tip:mill1:1', px: [712, 973] },
  { name: 'mill1 right tip', world: 'tip:mill1:3', px: [1262, 1026] },
  { name: 'mill1 base', world: 'base:mill1', px: [970, 1290] },
  { name: 'mill2 hub', world: 'hub:mill2', px: [1717, 1146] },
  { name: 'mill2 upper left tip', world: 'tip:mill2:0', px: [1632, 1061] },
  { name: 'mill2 lower right tip', world: 'tip:mill2:2', px: [1803, 1232] },
  { name: 'mill3 hub', world: 'hub:mill3', px: [1924, 1186] },
  { name: 'mill3 top tip', world: 'tip:mill3:0', px: [1912, 1119] },
  { name: 'mill4 hub', world: 'hub:mill4', px: [2045, 1203] },
  { name: 'mill5 hub', world: 'hub:mill5', px: [2109, 1213] },
  { name: 'horizon', world: [-4000, 0, -8000], px: [null, 1249] },
  { name: 'path vanishing point', world: [1.2, 1.0, -9000], px: [2375, 1250] },
  { name: 'path left edge', world: [0.75, 1.0, -25.28], px: [2470, 1400] },
  { name: 'path right edge', world: [2.4, 1.0, -26.1], px: [2640, 1400] },
  { name: 'mill shore, left frame edge', world: [-47.84, 0, -27.48], px: [0, 1368] },
  { name: 'mill shore, below mill', world: [-32.43, 0, -37.74], px: [850, 1362] },
  { name: 'mill shore corner', world: [-23.39, 0, -40.85], px: [1250, 1365] },
  { name: 'canal left bank', world: [-27.5, 0, -100], px: [1767, 1302] },
  { name: 'canal left bank far', world: [-27.5, 0, -131.5], px: [1900, 1290] },
  { name: 'right ditch near edge', world: [8.0, 0, -133.6], px: [2537, 1295] },
  { name: 'right ditch far edge', world: [11.97, 0, -88.41], px: [2752, 1322] },
];

// The frame every mill is built in. The windmill module and the landmark check both use this.
// Put a group at `hub`, set rotation order 'YXZ', rotation.y = yaw, rotation.x = -tilt, then the sail
// cross lies in the local XY plane, blade 0 points along local +Y, and rotation.z > 0 turns the sails
// counterclockwise as seen from the front (local +Z).
export function millFrame(m) {
  const yaw = (m.yawDeg * Math.PI) / 180;
  const tilt = (MILL_SHAFT_TILT_DEG * Math.PI) / 180;
  const fwd = [Math.sin(yaw), 0, Math.cos(yaw)];
  return {
    yaw,
    tilt,
    fwd,
    base: [m.x, m.ground, m.z],
    hub: [m.x + fwd[0] * MILL_HUB_OFFSET, m.ground + m.hub, m.z + fwd[2] * MILL_HUB_OFFSET],
  };
}
