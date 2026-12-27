// Shared numbers for the Waddenzee scene: the Wadden Sea at low tide, after sunset.
// Units: meters. Y is up. Standing water lies at y = 0, and the flat is level to within centimeters.
//
// The sky is the Kinderdijk scene's sky, code and all (../../kinderdijk/src/assets/sky.js): its clouds
// are laid out in the frame of the Kinderdijk photo's camera. So this scene's camera looks the same
// way, and what makes this sky the Waddenzee's is only what that sky's own settings hold (SKY_LOOK).

export const FRAME = { width: 2000, height: 1116, aspect: 2000 / 1116 };

// The photo's camera. Bearing and lens as Kinderdijk's (see above); the tilt puts the horizon where
// this photo has it, 0.817 of the way down. The photo was taken from low over the flat: its ripple
// marks and worm casts are only the size they are from a hand or two above the sand.
export const CAMERA = {
  position: [0, 0.35, 0],
  yawDeg: 26.28, // left of -Z (toward -X)
  pitchDeg: 13.92, // up
  fovY: 42.69,
  near: 0.05,
  far: 12000,
};

export function cameraForward(yawDeg = CAMERA.yawDeg, pitchDeg = CAMERA.pitchDeg) {
  const y = (yawDeg * Math.PI) / 180;
  const p = (pitchDeg * Math.PI) / 180;
  return [-Math.sin(y) * Math.cos(p), Math.sin(p), -Math.cos(y) * Math.cos(p)];
}

// The sun is just below the horizon, a little left of the middle of the view. dir points toward it.
export const SUN = {
  azimuthDeg: 27.15, // left of -Z, same convention as the camera yaw
  elevationDeg: -2.65,
  color: [0.68, 0.25, 0.22], // linear: coral, the last light under the cloud
  intensity: 1.0,
};

export function sunDirection(azimuthDeg = SUN.azimuthDeg, elevationDeg = SUN.elevationDeg) {
  const a = (azimuthDeg * Math.PI) / 180;
  const e = (elevationDeg * Math.PI) / 180;
  return [-Math.sin(a) * Math.cos(e), Math.sin(e), -Math.cos(a) * Math.cos(e)];
}

// One wind for the clouds and for the ripples on the pools. dir is where the air moves toward (x, z).
export const WIND = {
  dir: [-0.777, -0.63],
  speed: 3.0, // m/s, a light breeze
  gust: 0.45,
  gustScale: 38.0, // meters between gust fronts
  gustSpeed: 0.55,
};

// Clear-sky and haze colors, linear RGB before exposure: the sky's own settings, at this scene's values.
export const ATMOSPHERE = {
  zenith: [0.045, 0.04, 0.09],
  mid: [0.6, 0.25, 0.15],
  horizon: [0.5, 0.22, 0.08],
  glow: [1.2, 0.85, 0.4],
  glowStrength: 0.3,
  glowWidthDeg: 35,
  glowHeightDeg: 9,
  hazeDensity: 0.00012, // per meter at ground level, at the haze setting's 1
  haze: 1.0, // the haze setting
  hazeTint: [0.75, 0.62, 0.75], // the haze tint setting: dusk over the far flat
  hazeHeight: 40, // meters, scale height of the haze layer
};

// The cloud settings of the sky (the ids of its sliders, see assets/sky.js of the Kinderdijk scene),
// where this scene's value is not that sky's own start value.
// Found by a search over those settings for the sky that comes closest to the photo's in the color
// of each band from top to horizon, in how much brightness varies within a band, and in how streaky
// it is (the clouds' own places are the Kinderdijk sky's and cannot be moved).
export const SKY_LOOK = {
  'clouds.coverage': 0.78,
  'clouds.density': 1.3,
  'clouds.scale': 0.8,
  'clouds.softness': 0.2,
  'clouds.height': 2100,
  'clouds.thickness': 1500,
  'clouds.wisps': 1.2,
  'clouds.underside': 1.6,
  'clouds.bandCore': 1.5,
  'clouds.leftBank': 1,
};

// Light that does not come from the visible sunset sky: the cool twilight sky overhead and behind the camera.
export const LIGHT = {
  ambient: 1.45, // the sky light setting
  fill: 0.18,
  fillColor: [0.8, 0.9, 1.0],
};

export const POST = {
  exposure: 1.2,
  contrast: 1.08,
  saturation: 1.14,
  bloom: 0,
  bloomThreshold: 0.6,
  glare: 0.03, // share of all light scattered into a soft halo by the lens
  softness: 0.9, // lens blur radius, in pixels of a 2752 pixel wide picture
  smoothing: 0,
  vignette: 0.22,
  grain: 0.016,
  grainColor: 0.5,
};

// Quality levels. Starlings draws `low` on its Medium setting, `medium` on High and `high` on Ultra.
// The picture and the clouds are worked out exactly as the Kinderdijk scene's same level does it (its
// config.js explains each number), so the sky, which is most of this picture, costs what it costs
// there. What this scene adds per level is the flat:
//   taps     how many directions of sky a rough wet surface mirrors (1: a single, sharper image)
//   bicubic  the clouds are read smoothly in the middle of a pool's mirror image, as the sky itself reads them
//   aniso    how sharp the sand's detail stays at a flat angle (anisotropic filtering, at most)
//   detail   the size of the sand's stored pictures, pixels a side
//   fine     a second, finer layer of ripple marks and grains close by
//   wind     ruffled patches travel over the pools with the gusts
//   stand    worm casts and shells stand up from the sand: how many steps toward the eye a pixel
//            looks for one that hides it (0: they lie flat)
export const QUALITY = {
  low: { name: 'low', pixelRatio: 1.0, drawScale: 0.5, cloudScale: 0.2, cloudSteps: 28, cloudEvery: 4, cloudCell: 2, msaa: 2, msaaFull: 0, bloom: true, flat: { taps: 1, bicubic: false, aniso: 2, detail: 256, fine: false, wind: false, stand: 0 } },
  medium: { name: 'medium', pixelRatio: 1.0, drawScale: 0.6, cloudScale: 0.35, cloudSteps: 48, cloudEvery: 2, cloudCell: 4, msaa: 2, msaaFull: 2, bloom: true, flat: { taps: 3, bicubic: false, aniso: 4, detail: 512, fine: true, wind: true, stand: 2 } },
  high: { name: 'high', pixelRatio: 1.5, drawScale: 0.7, cloudScale: 0.5, cloudSteps: 72, cloudEvery: 1, cloudCell: 4, msaa: 2, msaaFull: 4, bloom: true, flat: { taps: 5, bicubic: true, aniso: 8, detail: 512, fine: true, wind: true, stand: 4 } },
};

export const SEED = 20261227;
