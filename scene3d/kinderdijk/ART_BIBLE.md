# Kinderdijk sunset: art bible

Every builder reads this before touching a file and follows it. The lead owns it. If something here
is wrong or missing, tell the lead instead of working around it. The numbers live in
`src/config.js`; this document explains them. When the two differ, `src/config.js` wins.

## 1. Goal and hard rules

A realistic, animated 3D scene of a sunset over the Kinderdijk windmills in WebGL. From the default
camera a still frame should be as hard as possible to tell apart from the reference photo
`ref/reference.jpg` (2752 x 1536).

1. **Real 3D only.** Windmills, terrain and plants are 3D models with shaded materials. Clouds are
   volumetric and exist only in shaders: no cloud meshes, no billboards, no painted sky images.
   Water is a flat surface whose whole look comes from its shader.
2. **The photo is for looking at only.** Never load `ref/reference.jpg`, or any crop, projection,
   blur, palette image or trace of its pixels, in scene code, as a texture, as a backdrop or as input
   to image generation. Measuring it and typing numbers into code is fine. (The only place it is
   shown is the debug overlay in `src/main.js`, an HTML image on top of the canvas, off by default.)
3. **Real, gentle motion.** Clouds drift very slowly. Reeds and grass sway in one shared gusting
   wind. Each mill turns slowly at its own speed and phase. The water reflects the live scene.
4. **Reproducible.** All randomness is seeded (`ctx.rng('name')`). Nothing may depend on
   `Math.random()`, the wall clock or frame rate. The same time `t` must always give the same frame.
5. **No private light or grading.** Assets never add lights, tone mapping, fog, color grading or
   post effects. One sky lights everything; one final pass grades everything.
6. **The Gemini key stays offline.** `GEMINI_API_KEY` is read only by build scripts in `tools/`.
   Never print it, write it to a file or reference it from anything under `src/`.

## 2. Scale and space

- Units are meters. Y is up. Right-handed, as in three.js.
- **The water surface is y = 0.** Heights below are above the water.
- The canal, the dike and the path run straight along **-Z**. The camera stands on the dike near the
  origin and looks north-west across the canal toward the main mill.
- Levels (`LEVELS`): mill yard 0.45, left bank 0.4, dike top 1.0, field 0.4, water bed -1.2.
- Layout in plan (`LAYOUT`), x positions:
  - Canal water between x = -27.5 (mill side) and x = -3.2 (dike side).
  - Reeds stand in the shallows on the dike side from x = -9 to x = -3.2, and on the mill shore.
  - Dike: slope up from x = -3.2 (y 0.15) to the crest at x = -1.2 (y 1.0), flat crest to x = 3.6,
    slope down to the right ditch at x = 8.0.
  - Path on the crest: center x = 1.2, 2.2 m wide, two pale tracks 0.6 m wide with grass between.
    The camera is at x = 0, just left of the left track.
  - Right ditch: water from x = 8 to x = 17, then flat field to the horizon.
  - Mill land: west of the canal. Its shoreline is the polyline `LAYOUT.millShore`: straight along
    the canal at x = -27.5, bulging to a rounded corner at (-19.1, -35.4) in front of the main mill,
    then running west as the north shore of a wide basin. The foreground water in the photo is this
    basin plus the canal.
  - Basin south shore at z = +34, behind and left of the camera, outside the photo frame.
- Mills (`MILLS`): five identical thatched eight-sided ground-sailer mills in a row at x of about
  -61 to -86, z = -79, -221, -411, -596, -780, roughly 185 m apart. Sail radius 13.9 m, hub about
  14 m above the ground, body about 10.5 m across at the base and 5.5 m at the top.
- `millFrame(m)` in `src/config.js` gives each mill's base, hub position, yaw and shaft tilt. The
  windmill module must build on it so the sails land on the photo.

### The ground is one shared function

`ctx.groundHeight(x, z)` (from `src/core/ground.js`) returns the height above the water at any
point: positive on land, negative under water (the bed). It already contains the shorelines with
their natural wobble, the bank slopes, the shallow shelves where reeds stand, the dike profile, the
wheel ruts and gentle relief. **The terrain mesh follows it exactly, plants are rooted on it, the
water takes its depth from it.** Nobody builds a second version of the land.

- `ctx.groundKind(x, z)` returns `'water'`, `'dike'`, `'path'`, `'millLand'`, `'field'` or
  `'southShore'`. `ctx.ground.pathMask(x, z)` is 1 on the two bare tracks.
  `ctx.ground.millLandDistance(x, z)` is the signed distance inland from the mill shore.
- Bank height slider: the core defines `terrain.bankHeight` and the shared uniform `uGroundScale`
  (default 1). Everything standing on land multiplies its **positive** ground height by it in the
  vertex shader: terrain vertices, plant roots, and the windmill group (`y = ground * uGroundScale`).
  Heights at or below 0 are not scaled, so the waterline stays where it is.

## 3. Camera

Solved from the photo and verified: every landmark in `LANDMARKS` projects within 0.35% of the
frame width (`node tools/landmarks.mjs`), and the gray-box overlay lines up.

- Position (0, 2.6, 0): eye 1.6 m above the dike top.
- Yaw 26.28 degrees left of -Z, pitch 13.73 degrees up, no roll.
- Vertical field of view 42.69 degrees at aspect 2752:1536 (70 degrees horizontal, focal length
  1965 px at full resolution). Horizon at 81.3% of the frame height.
- The photo view only sees x from about -45 to +20 near the camera, but the scene must hold up when
  the camera moves a few meters or turns 30 degrees: no holes, no edges of the world in view.

Photo-to-world helpers: `node tools/landmarks.mjs --px X,Y[,planeHeight]` gives the world point a
photo pixel sees on a horizontal plane; `--world x,y,z` gives the pixel a world point lands on.

## 4. Light and color

### The situation

The sun has set. It sits 2.5 degrees **below** the horizon, behind and slightly left of the main
mill (`SUN`: azimuth 29.4 degrees left of -Z). There is **no direct sunlight on the ground**. The
ground scene is lit only by the sky: a very bright warm glow low in the north-west, red and orange
cloud overhead, dim violet from behind the camera. That is why the mills are near silhouettes that
still hold faint warm brown detail, and why there are no cast shadows, only soft contact darkening.

The clouds are different: they are high enough to still catch the sun from below, so their
undersides and sun-facing edges burn red and orange while their thick parts stay purple.

### Pipeline (owned by the core)

- Everything renders in linear light into a half-float target. No asset tone maps.
- Final pass (`src/core/post.js`): lens softness (0.9 px of the 2752 px photo), optional camera noise
  reduction (off), lens glare (3% of the light scattered into a soft halo) and bloom, exposure, lens
  vignette, filmic tone curve (half per channel, half on luminance so strong reds stay red), contrast,
  saturation, sRGB, grain (0.016, with color noise at half its strength, both measured in flat patches
  of the photo). Bloom strength is 0 by default: nothing in this scene is bright enough to bloom, and the
  slider is there for a hotter sun.
- Scene light comes from `scene.environment`, a filtered cube map the sky module renders from the
  sky itself. Standard materials pick it up automatically.
- Haze: distance fade toward the sky color near the horizon in the view direction. The core patches
  every built-in material (`ctx.refreshMaterials()` after all modules are created). Custom
  `ShaderMaterial`s on solid objects must call `kdApplyHaze` themselves (section 9).
  Density is low: the farthest mill at 780 m keeps about 90% of its own darkness.
- A directional sun light exists (`ctx.sunLight`) but its intensity is 0 unless the sun height
  slider lifts the sun above the horizon.

### Shared light uniforms (`ctx.uniforms`, GLSL chunk `<kd_shared_pars>`)

`uSunDir` (unit vector toward the sun), `uSunColor` (linear, includes intensity), `uAmbient`,
`uSkyZenith`, `uSkyMid`, `uSkyHorizon`, `uGlowColor`, `uGlowShape` (x: half width in radians, y: sine
of the height), `uHaze` (x: density per meter, y: layer height), `uHazeTint`, `uGroundScale`, plus `uTime` and wind.

`kdAtmosphere(dir)` in `<kd_atmosphere>` returns the clear-sky radiance for a world direction and
`kdHazeColor(dir)` the haze color. The sky builder owns both functions.

### What the photo's sky looks like

- One large sheet of mid-level cloud fills the upper right two thirds. Where it is thick, at the top
  and top right, it is dark indigo and purple, in the earth's shadow.
- Its sun-facing underside is a broad band of intense red and orange running diagonally from the
  upper left edge (y 0.15 to 0.3) down to the right edge (y 0.55 to 0.65). It is brightest, a fiery
  orange, around x 0.45 to 0.62, y 0.33 to 0.50.
- Below and left of the band the sky opens: pale pink, lilac and peach clear sky (x 0.15 to 0.45,
  y 0.45 to 0.62) with separate flat bars of cloud, salmon on the lit side and mauve gray beneath.
- Toward the horizon (y 0.65 to 0.80) thin horizontal streaks of orange and salmon cloud lie over a
  pale yellow sky. The glow is strongest at x 0.42 to 0.52, y 0.66 to 0.76, almost white-yellow.
- At the horizon itself a slightly darker pink-orange haze band, y 0.77 to 0.80.
- Texture: soft, fibrous, streaky edges, torn wisps, no hard cauliflower shapes. Streaks are
  stretched along one world direction, which makes them horizontal near the horizon and diagonal
  higher up, converging toward a point on the horizon to the right of the frame (about 26 degrees
  right of -Z in the world).

### Numeric color targets (final image, sRGB 0 to 255, sampled from the photo)

Sky, mean color of each cell. Rows are bands of y, columns are 12 equal bands of x, left to right.

| y band | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 0.00-0.08 | 49,31,53 | 60,37,60 | 65,42,66 | 74,47,73 | 82,58,89 | 78,57,87 | 71,54,85 | 68,57,92 | 67,58,93 | 59,52,82 | 46,43,70 | 37,38,66 |
| 0.08-0.16 | 75,28,45 | 74,35,54 | 87,49,74 | 99,54,80 | 111,64,92 | 104,69,100 | 77,51,77 | 66,48,74 | 77,61,94 | 68,58,89 | 54,47,71 | 59,43,66 |
| 0.16-0.24 | 93,34,48 | 110,39,50 | 106,44,60 | 127,52,68 | 142,62,80 | 130,71,97 | 95,52,76 | 84,47,68 | 77,53,79 | 65,50,75 | 64,53,79 | 75,53,78 |
| 0.24-0.32 | 95,49,65 | 147,57,64 | 185,57,55 | 176,52,51 | 187,60,59 | 181,60,65 | 126,51,67 | 121,56,75 | 99,58,83 | 78,50,74 | 76,55,79 | 92,70,98 |
| 0.32-0.40 | 138,80,96 | 156,97,112 | 198,121,128 | 209,93,88 | 214,75,57 | 230,79,54 | 213,67,49 | 156,58,66 | 117,54,71 | 93,50,70 | 93,56,77 | 87,51,72 |
| 0.40-0.48 | 191,79,79 | 201,96,93 | 213,112,108 | 229,149,144 | 229,119,103 | 239,117,82 | 238,104,57 | 220,81,50 | 174,60,57 | 158,61,67 | 140,79,95 | 115,67,86 |
| 0.48-0.56 | 156,95,100 | 190,126,128 | 213,147,144 | 227,169,165 | 221,171,167 | 240,177,169 | 230,126,109 | 231,112,84 | 234,101,70 | 211,80,67 | 179,72,71 | 160,63,66 |
| 0.56-0.64 | 215,132,117 | 213,126,109 | 208,123,106 | 197,114,102 | 213,134,117 | 241,179,151 | 236,167,140 | 233,164,143 | 225,153,136 | 225,140,118 | 204,104,89 | 200,81,68 |
| 0.64-0.70 | 229,158,132 | 234,166,140 | 240,185,156 | 208,160,132 | (mill) | 222,170,118 | 243,170,117 | 235,148,104 | 237,156,121 | 238,167,134 | 222,134,104 | 221,114,84 |
| 0.70-0.76 | 239,166,118 | 241,174,122 | 242,183,130 | 211,166,120 | (mill) | 247,214,158 | 246,212,157 | 220,176,121 | 240,186,126 | 240,164,103 | 238,145,91 | 231,132,81 |
| 0.76-0.80 | 187,116,91 | 202,125,90 | 214,134,87 | 183,122,80 | (mill) | 244,178,104 | 245,176,102 | 175,115,66 | 199,124,75 | 228,132,81 | 226,125,78 | 207,111,69 |

Other swatches (mean sRGB):

| What | Where (x, y fractions) | Color |
|---|---|---|
| Glow core | 0.43-0.50, 0.70-0.76 | 247,217,162 |
| Red band at its peak | 0.45-0.60, 0.30-0.40 | 207,67,54 |
| Top right indigo | 0.80-1.00, 0.00-0.10 | 45,42,69 |
| Open water, left | 0.02-0.25, 0.93-0.99 | 127,84,58 |
| Bright water under the glow | 0.47-0.52, 0.865-0.90 | 142,92,44 |
| Sky seen in the water beside the mill's reflection | 0.375-0.45, 0.93-0.99 | 214,139,93 |
| Main mill body | 0.335-0.37, 0.72-0.80 | 22,17,12 |
| Left bank shrubs | 0.10-0.30, 0.83-0.88 | 26,24,9 |
| Far bank grass and reeds | 0.42-0.55, 0.825-0.845 | 77,42,20 |
| Foreground reeds (mixed with gaps) | 0.66-0.78, 0.88-0.98 | 66,41,25 |
| Dike grass | 0.80-0.88, 0.90-0.99 | 19,27,6 |
| Path | 0.90-0.95, 0.93-0.97 | 43,35,27 |
| Right ditch water | 0.95-0.99, 0.86-0.875 | 91,56,27 |
| Far tree line, right | 0.88-0.98, 0.797-0.81 | 89,53,35 |

Read these as: the sky is three to ten times brighter than anything on the ground. The ground is
dark but never pure black, and every dark tone leans warm brown or olive, not gray.

## 5. Materials

- Physically based, `MeshStandardMaterial` unless a custom shader is truly needed. Metalness 0
  everywhere except small iron fittings.
- **Albedo holds no light.** No baked shadows, highlights, gradients or sky color in any albedo map
  or vertex color. Soft contact darkening may go in vertex colors or an AO term (at plant roots,
  under eaves, where walls meet ground), at most 50% darkening.
- Albedo ranges (linear reflectance, mean): tarred wood 0.04 to 0.07; old thatch 0.09 to 0.14;
  weathered bare wood 0.18 to 0.25; brick 0.14 to 0.20; damp soil 0.06 to 0.10; dirt path 0.24 to
  0.32; green grass and leaves 0.07 to 0.12; dry reed 0.28 to 0.40; white paint 0.70.
  Nothing below 0.03 or above 0.80.
- Roughness: thatch, soil, grass 0.9 to 1.0; wood 0.75 to 0.9; brick 0.85; wet mud at the waterline
  0.3 to 0.5; reed stems 0.6; leaves 0.5 to 0.65. The water is the only mirror.
- Texel density by distance from the camera: nearer than 30 m, 256 px per meter where a texture is
  used; 30 to 150 m, 64 px/m; beyond 150 m, 16 px/m or plain vertex color. Break up tiling with a
  second low-frequency variation; no visible repeats from the photo view.
- Thin plant parts are translucent: when the bright sky is behind a reed or leaf it glows from
  within, tan for dry reed, yellow-green for leaves (section 9 gives the shared method).

### Texture set (`textures/`, made by the texture builder with Gemini)

All 1024 x 1024 JPEG, seamless in both directions. For each name there are three files:
`<name>_albedo.jpg` (sRGB), `<name>_normal.jpg` (tangent space, OpenGL convention, +Y up) and
`<name>_rough.jpg` (roughness in every channel, linear).

| Name | What it shows | World size of one tile | Used on |
|---|---|---|---|
| `thatch` | old weathered reed thatch, strands running along V | 2 m | mill body and cap |
| `wood_tarred` | black-brown tarred timber boards, grain along V | 2 m | mill weatherboards, doors, cap gables |
| `wood_weathered` | gray-brown bare old oak beams, grain along V | 1.5 m | sail stocks, lattice, tail poles, benches |
| `brick` | dark red-brown Dutch brick with pale mortar, running bond | 2 m | mill plinths |
| `soil` | damp dark polder clay with small roots and debris | 3 m | banks at the waterline, under reeds |
| `path` | pale compacted sandy dirt with fine gravel | 3 m | the two tracks |
| `grass` | short mixed meadow grass seen from straight above | 4 m | dike, fields, mill yard |
| `reed` | dense dry common reed, stems and leaves running along V | 1.5 m | reed blades and far reed beds |
| `leaf` | dense small willow and alder leaves, flat | 1 m | shrub foliage |

Load with `ctx.loadTexture('thatch_albedo.jpg', { srgb: true })` and
`ctx.loadTexture('thatch_normal.jpg')`. They are generated while the other builders work. If a file
is not there yet when you test, build the geometry first and plug the map in once it lands.

## 6. Wind

One wind for plants, water ripples, cloud drift and sails. Never invent a second one.

- Direction `uWindDir` (x, z): the way the air moves, default (-0.777, -0.63), which is away from
  the camera and to the left. The main mill faces into it.
- Speed `uWindSpeed`, default 3 m/s, a gentle breeze. `uWindGust` = (gust amount, meters between
  gust fronts, front speed as a fraction of wind speed).
- GLSL chunk `<kd_wind>`: `float kdWindStrength(vec2 xz)` is about 1.0 at the default breeze and
  rises and falls as gust fronts pass. `vec3 kdWindBend(vec3 root, float h01, float flex, float
  phase)` returns the offset in meters for a point on a stem (h01 is 0 at the root and 1 at the
  tip, flex is the tip travel at strength 1, phase is a per-plant random 0 to 1).
- JS: `ctx.windStrengthAt(x, z)` runs the same math, for sail speed.
- Scale motion with it: reed tips travel about 0.25 m, grass 0.05 m at the
  default breeze. A bush bends with its height: the top of a 5 m one travels 0.25 m, and one half as tall
  a quarter of that (`foliage.bendTall`). Ripples travel downwind. Clouds drift downwind (speeds in section 7). Sails turn
  2.6 to 3.4 rpm.

## 7. Motion and time

- `t` is scene time in seconds. **t = 0 is the photo moment.** At t = 0 each mill's sails are at
  its `bladeDeg` and the clouds are in the photo layout. Motion is a pure function of `t`.
- Sails turn counterclockwise as seen from the front. The lattice trails the stock: on the top
  blade it is to the viewer's right.
- Frozen screenshots render at a fixed `t` with the render loop stopped, so nothing may advance on
  its own between frames.
- Clouds: only the cloud's own texture travels with the wind, the high sheet at 80 m/s and the loose
  cloud under it at 44 m/s (Sky tab: High cloud speed, Low cloud speed; both were a quarter of that
  at first). That is several times faster than real cloud, on purpose, so the travel shows. The
  coverage map and the light belong to places in the sky and do not travel. Cloud that drifts toward the horizon passes
  from the dark deck into the burning band, frays into scraps under it and ends as bright streaks
  over the glow, so the composition and its colors hold for as long as the scene runs. The shapes
  also change where they stand (Shape change): small ones within a minute or two, masses over about
  eight minutes. Before this, the whole map drifted with the wind and the dark deck slowly covered
  the picture.
- The band's upper edge. A fixed map with a sharp edge shows as a ruled line as soon as cloud
  travels through it: the photo's band ends within a few hundredths of the frame, and in motion
  that read as a diagonal line between the orange and the purple cloud. `clouds.bandFade` (Sky
  tab, 1.0 by default, up to 2.0) stretches everything that tells the band from the deck above it: the
  sun's reach under the sheet (`kdFade()` in `clouds.glsl.js`, level at the edge, steepest
  halfway, gone soon after, so the deck far above keeps its slate color), the sky's slate light
  and the change from fibrous masses to round billows. At 0 the edge is the one tuned on the
  photo, pixel for pixel. Any new edge in the coverage map needs the same care: wide, and
  without a long bright tail.
- Moving cloud must stay sharp in the live page. The live page marches a quarter of the cloud pixels
  per frame and blends them into the frames before, so each pixel is an average over about 40
  frames. That history is looked up where the cloud stood one frame ago (the sheet's travel since
  the last frame, at the height of its underside, on the round earth), with a sharp bicubic lookup
  held within its four nearest pixels. Without this the average draws every moving cloud out along
  the wind, more the slower the device. The low cloud is slower by about the same ratio as it is
  lower, so one lookup serves both decks. With the two speeds set far from that ratio (low about
  0.6 of high), the low cloud smears again. `tools/live_motion.mjs` steps the live page at a chosen
  frame rate and compares the last frame with the same moment held still.
- Above the photo's frame only the long masses may open the high sheet. A dip of a single billow
  used to punch a small round hole through the thin veil overhead: a dark dot that drifted with
  the cloud, plain in the upright phone view.

## 8. Budgets

Target: 60 fps at 1080p on a mid-range laptop GPU at `medium`, usable on a phone at `low`.
Quality tiers are in `QUALITY`; read `ctx.quality` and honor `setQuality(q)`.

| Item | low | medium | high |
|---|---|---|---|
| Cloud buffer scale | 0.25 | 0.4 | 0.5 |
| Cloud ray steps / light steps | 28 / 3 | 48 / 4 | 72 / 6 |
| Reflection buffer scale | 0.35 | 0.5 | 0.6 |
| Vegetation instance fraction | 0.35 | 0.7 | 1.0 |
| MSAA samples while frames are gathered | 2 | 2 | 2 |
| MSAA samples without gathering | 0 | 2 | 4 |
| Drawn width before gathering | 0.8 | 0.8 | 0.7 |
| Cloud pixels worked out in a frame, one in | 4 | 16 | 16 |
| Reeds: thinned from, clumps from (m) | 25, 45 | 35, 60 | 45, 80 |
| Grass: thinned from, clumps from (m) | 15, 35 | 25, 50 | 30, 60 |
| Bushes: pictures from (m) | 40 | 40 | 40 |
| Mirror image: share of those distances | 0.5 | 0.5 | 0.6 |

A level is a set of starting values for the panel's Quality tab. A module that has a control there
applies a change itself, shows the level's value with `ctx.showQuality(id, value)` in `setQuality`,
and does nothing in the control's handler while `ctx.leveling()` is true. `order` in the control's
definition sets its place in the tab (core 0 to 19, clouds 20, water 30, plants 40).

- Triangles in the main view at `high`: plants 700k, mills 250k, terrain 150k. The reflection draws
  the scene a second time, so keep things that cannot be seen in the water off it (section 9).
- Draw calls in the main view: 150 at most. Merge static geometry, instance plants.
- As built after Cycle 10, these targets are exceeded, mostly by the plants: 260 draw calls and
  1.46 million triangles at the frozen screenshot quality, 198 and 1.20 million at `medium`, 188 and
  0.91 million at `low`. The frame rate on a real GPU has not been measured (section 12).
- Textures: 1024 px at most, the nine sets above. Mills 3 to 5 use plain colors or a 256 px mip.
- Levels of detail: mill 1 is the hero with every part modeled. Mill 2 is medium. Mills 3 to 5 keep
  the silhouette and sails but drop small parts. Since Starlings 0.72.0 a blade's lattice and
  cloth sail are one textured rectangle on every mill (see the README). Plants thin out and simplify with distance.

### Frame time (added after delivery, when the page ran slowly on a phone)

Measured only in the software renderer (no GPU on the build machine), at phone size and `low`:
the ground took 48% of the frame, the water 31% (the mirror image a third of that), the mills
10%, the plants 9%, the glare 6% and the clouds 2%. `tools/perf.mjs` prints this table. A real
GPU ranks them differently (it is fast at pixels the software renderer is slow at, and the other
way round for triangles), so the Tools tab has a speed test that does the same on the device at
hand. Rules that came out of it:

- Draw order. The ground has the costliest shader and lies behind nearly everything, so it is
  drawn after the plants, mills and props (`renderOrder = 10`) and shaded only where it shows.
  The sky is drawn last of the solid things, on the far plane with the depth test on. A new
  opaque asset with a heavy shader that ends up mostly hidden belongs late in the order too.
- A shader part with a weight (a mask, a distance fade, a slider at zero) sits inside
  `if (weight > 0.0)`. Texture lookups inside a branch use `textureGrad` with derivatives taken
  outside it (`kdSampleIn` in the ground shader); screen derivatives (`fwidth`) are taken
  outside as well. Every branch must give exactly the old result where its weight was zero: the
  picture may not change. The software renderer runs both sides of a branch, so this gain is
  not visible in `tools/perf.mjs`.
- While the camera stands still the mirror image and the glare are redrawn on alternate frames
  (`ctx.skipMirror`, `keepBloom`). Both change slowly and both are blurred. Any camera move, a
  resize or a changed slider draws both again at once.
- `src/core/governor.js` shrinks the drawing size, down to 65% at most (70% of the drawn size while
  frames are gathered), when the frame rate stays under the one to hold (60 by default; Quality
  tab), and grows it back when there is room. It
  judges each step: when a smaller picture did not help it undoes the step and rests. Frozen
  screenshots never use it. `tools/governor_test.mjs` runs it against simulated devices.
- Result in the software renderer: the frame takes about 0.6 of the time it did at full size
  (1290 to 1400 ms before, 720 to 815 ms after, phone portrait) and frozen frames differ from
  the ones before in a few dozen pixels. On a real GPU nothing has been measured.

A second round followed, three steps that leave the picture as it is (frozen frames differ from the
ones before by 1 level of 255 at most):

- Pieces outside the view are skipped (`src/core/chunks.js`). The scene was laid out for the
  photo's frame, 70 degrees wide, and an upright phone sees about 40 degrees of it. Plants and
  land are cut into a few pieces by direction as seen from the photo's camera position
  (`ctx.eye`): at 23, 30 and 100 degrees to either side of the view direction. Each piece gets a
  block that encloses it (a wedge-shaped box, since three's own bounding spheres fit such pieces
  badly), and `ctx.culler.run(camera)` shows or hides the pieces before each render of the scene,
  the mirror image included. When every piece of a mesh is in view the uncut mesh is drawn
  instead, in one call, so a wide screen pays nothing for the pieces. Plants: go through
  `addMesh()` in `src/assets/vegetation.js`, which cuts by `splitBySight()` and keeps the density
  sliders exact. Land: `add()` in `src/assets/terrain.js`. Anything handed to the culler is
  switched on and off with `mesh.userData.on`, never with `mesh.visible`, which the culler owns.
- The mirror image skips what can never show in it (`src/core/mirrorNeed.js`). A point at height
  h is seen in the water where the line from the eye to its mirror image crosses the water plane.
  When that spot is land for every eye position in a small room around the default camera, the
  thing is left out of the mirror render (layer `MAIN_ONLY`): most of the far tree line and the
  ground behind the banks. Outside that room, and with the bank height or tree height sliders
  off their defaults, `ctx.mirrorNeed.lean` turns false and everything is mirrored again.
- The ground's shader reads what was made once at load (`src/assets/terrain/groundPrepared.js`):
  the normal and the roughness of each surface from one packed texture, each surface's mean color
  as a number, and four slow patterns of the turf from a texture that covers the land around the
  viewer. That is 12 texture lookups for a pixel in place of 21, plus one. The packed copy is
  made on the GPU texel for texel and gives the same numbers; the patterns are drawn by the same
  shader text the ground uses beyond that texture (`FIELDS_GLSL`), so a change to one is a change
  to both. Each part falls back to the plain way when its check fails. A new slow pattern (a
  meter or more across, depending only on the place) belongs in `kdFieldsAt()`; anything finer
  than half a meter stays in the shader.
- Tried and dropped, because frozen frames changed visibly: a mirror image at a quarter of the
  size (5.7% of pixels off by more than 3 levels), fewer plants or leaves in the mirror image
  (single pixels off by more than 100 levels where a stem went missing), and baking the whole
  ground surface into one texture (at 11 cm a texel it blurs the ground near the camera; finer
  does not fit a phone's memory).
- Result in the software renderer, phone portrait at `low`: 552 thousand triangles a frame with
  the mirror image (908 thousand before), 806 thousand on a wide screen (about 5% fewer); the
  ground alone takes 30% less time (640 ms to 450 ms with nothing else drawn), the whole frame
  about 5% less, since the plants now hide most of the ground. The Tools tab's speed test has a
  step that draws the ground the plain way, so a device shows what the prepared textures are
  worth there. On a real GPU nothing has been measured.

Then came the first numbers from a real phone: plants take half of the frame at `medium` and a
third at `high`, and their time follows the number of triangles, not the size of the picture. The
clouds cost five times as much at `high` as at `medium`. The third round:

- Plants by distance (`src/assets/vegetation/lod.js`, `buildLevels()` in
  `src/assets/vegetation.js`). `addMesh()` only notes a kind of plant; what is drawn follows from
  the distance to the photo's camera position. Near: the whole plant. Farther: every second plant
  with its parts twice as wide, so the cover stays the same. Farthest: four to thirty neighbors
  are grouped into a clump and drawn as one flat picture of four triangles that turns to the
  camera, leans with the ground and bends in the wind. The border between levels wanders by a
  sixth from plant to plant, so it never shows as a line. All clumps are drawn in one call.
- The clump pictures (128 pixels square, about 90 of them, in two layered textures) are made at
  load by drawing clumps of the scene's own plants as they stand, seen from the photo's camera
  position. One texture holds color and coverage, the other how open to the sky and how thin each
  spot is, so light, tones, haze and light shining through are worked out live, as for the plants.
  Three things a new kind of plant relies on: thin parts are made as wide as the screen would
  make them at that distance, so a picture is only right for clumps at a similar distance (each
  clump takes the picture made nearest to its own distance, and the pictures are made again when
  the size of a pixel changes much); what the ground hides is cut away; and the slope of the
  ground is taken out of the picture and put back where the clump stands.
- Kept clear of clumps: the line of sight to the white bench, the gravel track and the ditch.
- The mirror image switches at a share of the distances. It is blurred and stretched anyway.
- `shot` frames (the cycles' screenshots) draw every plant whole, so they are unchanged.
- At `high` the clouds were worked out on every second frame. The fourth round replaced that; the
  control is still in the Quality tab.
- The plant shader works out the wind's strength once per vertex, not twice (same picture).
- Triangles at 576 x 1061, camera moving: plants in the main picture 260k, 418k and 554k at `low`,
  `medium` and `high` before, 52k, 128k and 202k after; in the mirror image 178k, 255k and 322k
  before, 9k, 18k and 41k after. What that is worth on a phone, its speed test shows ("every plant
  whole", "without edge smoothing").

The fourth round, four tricks that games use:

- Temporal upscaling (`src/core/temporal.js`). The picture is drawn at 70 to 80% of its width, shifted
  by a part of a pixel each frame (16 shifts), and gathered into a full-size picture. What was gathered
  is looked up where the thing was one frame ago: camera moves by geometry, sails and plants by
  their own motion (below). It is then held within the colors around the pixel in this frame and the
  one before, so nothing ghosts. The last pass sharpens a little, and least where dark meets bright, or outlines turn back into stairs. Frozen frames never gather.
- Clouds in a 4 x 4 checkerboard at `medium` and `high`: a sixteenth of the pixels in a frame, the rest
  from the history that follows the cloud's travel.
- Still parts painted once (`src/core/still.js`). After six frames at rest the land, the far trees and
  the mill bodies are painted into a color and a depth texture as large as the picture, in three strips of
  eight takes each, one take a frame, every take shifted by a part of a pixel: smooth edges, with the
  covered share of each pixel in alpha. One quad then draws them, depth included, and dithers that share
  over the frames (`DITHER` in `src/core/shared.js`; leaves and far trees do the same). Any camera move or changed
  control draws them live again; a rebuilt environment light (`ctx.envEpoch`) paints them anew.
- An even frame rate (`src/core/pacer.js`). Frames are drawn at every n-th moment of the display only:
  60 on a 60 or 120 Hz display, 45 on a 90 Hz one. The pacer hears the display's beat over 14 empty
  moments at the start, and again when moments come sooner than that beat allows. When a rate is not
  held, the governor first draws smaller, then goes to the next slower even rate (40 or 30). A frame
  that waits for its moment does not show spare time, so the governor finds room by trying: one step up
  after 6 seconds, judged after one, and a wait twice as long after each failure, 4 minutes at most.
  The speed test draws at every moment.
- Triangles a frame, camera still: 370k to 233k at `medium` and 467k to 330k at `high`. On a
  phone at `high` (864 x 1591) the first three took the frame from 24.4 ms to 13.5 ms (41 to 74 frames
  a second): upscaling is worth 6.5 ms there, the still parts 1.9 ms.

## 9. Code contract

Plain ES modules, three.js r188 from `vendor/`, no build step, no other libraries, no CDN, no
network access at run time. `import * as THREE from 'three'` works, but prefer `ctx.THREE`.

Each asset is one module, `src/assets/<name>.js` (helpers go in `src/assets/<name>/`):

```js
export async function create(ctx) {
  // build objects, add them to ctx.scene, define debug parameters
  return {
    update(dt, t) {},        // called every frame; t is scene time in seconds
    prerender(ctx) {},       // optional: off-screen passes before the main render
    resize(width, height) {},// optional: drawing buffer size changed
    setQuality(quality) {},  // optional: quality tier changed at run time
    framesToConverge: 1,     // optional: frames a frozen screenshot must render before it is final
    dispose() {},            // remove everything this module added
  };
}
```

`ctx` gives you:

- `THREE`, `renderer`, `scene`, `camera`, `CONFIG` (everything exported by `src/config.js`).
- `params`: the debug parameter registry (below). `uniforms`: the shared uniform objects. Spread
  them into a `ShaderMaterial` by reference: `uniforms: { ...ctx.uniforms, uMine: { value: 1 } }`.
- `quality`: the current tier object. `isShot`: true in frozen screenshot mode.
- `time`, `frame`, `accumFrame` (frames since the last `ctx.invalidate()`), `accumEpoch`.
- `size`: `{ width, height }` of the drawing buffer.
- `rng(name)`: a seeded random stream with `next()`, `.range(a, b)`, `.int(a, b)`, `.gauss()`,
  `.pick(array)`. Call it as `const rnd = ctx.rng('reeds'); rnd(); rnd.range(0, 1)`.
- `loadTexture(file, { srgb, repeat, anisotropy })`.
- `applyHaze(material)`, `addSharedUniforms(shader)`, `windStrengthAt(x, z)`.
- `groundHeight(x, z)`, `groundKind(x, z)`, `ground.*`: the shared land shape (section 2).
- `LAYERS`: `BOTH` (0, the default), `MAIN_ONLY` (1), `REFLECTION_ONLY` (2). The water reflection
  renders layers 0 and 2. Put things that can never show in the water (path details, far field
  props, anything the dike hides) on `MAIN_ONLY` with `object.layers.set(ctx.LAYERS.MAIN_ONLY)`.
- `pass`: `'main'`, `'reflection'` or `'environment'`, the render in progress.
- `modules`: the other module instances, by name, once created. Order: sky, terrain, windmills,
  vegetation, water.
- `envDirty`: set true to ask the sky to rebuild the environment light.
- `culler`, `eye`: pieces of meshes that are skipped when out of view (section 8, second round).
  `culler.add(mesh, block)`, `culler.addSet(whole, parts)`; `eye` is `{ x, z, facing }` of the
  photo's camera. A mesh the culler knows is switched with `mesh.userData.on = false`.
- `mirrorNeed`: `point(x, y, z)` is true when a point at that place can show in the mirror image;
  `lean` is true while things that cannot may be left out of it.

- `lookEpoch`: raise it (`ctx.lookEpoch++`) when the picture changes other than through a control, so
  that the still parts are painted anew. `envEpoch`: raised by the sky when the environment light is rebuilt.

While frames are gathered (`uGather` is 1) the alpha of the main picture carries motion, not
coverage. An opaque thing that stands still writes 1. A plant writes 1 plus its sideways motion in
pixels / 16. A sail writes 3 and is turned about its hub (`rotors` of the mills module). So a new
material with soft edges cuts them at a fixed threshold while `uGather` is on and writes alpha 1.
Layer 3 is taken by the still parts.

Shader chunks, safe to include more than once: `#include <kd_shared_pars>`, `<kd_wind>`,
`<kd_atmosphere>`, `<kd_haze>`.

- Built-in materials get haze automatically. To add wind or translucency to one, use
  `onBeforeCompile` and call `ctx.addSharedUniforms(shader)` inside it; the core chains the haze
  patch after yours. Do not touch three's fog chunks or set `scene.fog`.
- A custom `ShaderMaterial` on a solid object passes its view-space position to the fragment shader
  and ends with `col = kdApplyHaze(col, vViewPos, viewMatrix);`. Output linear color, no tone
  mapping, no sRGB conversion.
- Translucency for plants, the shared method: light coming through a thin blade toward the camera
  is the sky behind it. In the fragment shader, with `V` the world direction from the camera to
  the fragment: `vec3 through = kdAtmosphere(normalize(vec3(V.x, max(V.y, 0.03), V.z)));` then add
  `through * tint * amount * thinness` to the outgoing light, where tint is the blade's albedo
  pushed toward yellow.

Debug parameters:

```js
ctx.params.define({ id: 'water.rippleSize', tab: 'Water', label: 'Ripple size', min: 0.2, max: 4, step: 0.01, value: 1,
                    group: 'Ripples', onChange: (v) => { material.uniforms.uRippleSize.value = v; } });
ctx.params.get('water.rippleSize');
```

- `type` is `'range'` (default), `'color'` (value is linear `[r, g, b]`), `'select'` (with
  `options`), `'toggle'`, `'button'` or `'readout'`. Tabs: Sky, Lighting, Water, Terrain, Foliage,
  Windmills, Camera, Quality, Tools. Labels are short, plain words. No developer names in labels.
- Every parameter must visibly change the picture across its whole range, at once, without a
  reload. Defaults must reproduce the photo look. The default value must sit inside the range with
  room on both sides.
- Required parameters. The id prefix is yours; do not define ids outside your own prefix.

| Tab | Owner | Required ids |
|---|---|---|
| Sky | sky | `clouds.coverage`, `clouds.density`, `clouds.scale`, `clouds.detail`, `clouds.softness`, `clouds.height`, `clouds.thickness`, `clouds.drift`, `clouds.steps` |
| Lighting | sky | `clouds.underside` (cloud underside light) |
| Water | water | `water.reflection`, `water.rippleSize`, `water.rippleSpeed`, `water.distortion`, `water.roughness`, `water.tint`, `water.depthDarkening` |
| Terrain | terrain | `terrain.pathVisibility`, `terrain.groundColor`, `terrain.textureScale`, `terrain.wetness`, `terrain.treeLine` |
| Foliage | vegetation | `foliage.reedDensity`, `foliage.grassDensity`, `foliage.shrubDensity`, `foliage.height`, `foliage.colorVariation`, `foliage.translucency`, `foliage.bend`, `foliage.bendTall` |
| Windmills | windmills | `mills.select` (All, Mill 1 to Mill 5), `mills.bladeSpeed`, `mills.bladeAngle`, `mills.capDirection`, `mills.brightness`, `mills.detail`, `mills.sailBrightness`, `mills.sailLight` |

The core already defines the sky colors, glow, haze, sun, ambient light, final image, wind, bank
height, camera and tools parameters (`defineCoreParams` in `src/main.js`).

## 10. Testing your asset

Headless Chrome with software rendering; there is no GPU, so heavy shaders take seconds per frame.
Render single frozen frames only.

```bash
# Your module alone under the frozen gray-box sky (fast, stable lighting):
node tools/shot.mjs --out shots/<you>/test.png --query "only=sky,<name>&graybox=sky"
# With frozen gray-box versions of other modules around it:
node tools/shot.mjs --out shots/<you>/ctx.png --query "graybox=sky,terrain,water,vegetation"
# A close-up camera: x,y,z,yawDeg,pitchDeg,fovDeg
node tools/shot.mjs --out shots/<you>/close.png --cam -40,6,-50,35,8,30 --query "only=sky,windmills&graybox=sky"
# Two times, to check motion:  --t 0,4
# Compare with the photo (side by side, 50% overlay, crops, color differences):
node tools/compare.mjs shots/<you>/ctx.png shots/<you>/cmp
```

- Default size is 1376 x 768 (half the photo). `--w 2752 --h 1536` for full size.
- `clouds=0` in the query skips the volumetric clouds; the sky module must honor it.
- `p.<id>=<value>` in the query sets any debug parameter.
- `graybox=<names>` loads the lead's frozen gray-box version from `src/assets/graybox/` instead of
  the live file, so a half-finished module of another builder cannot break your test.
- The tool prints page errors and exits with code 1 on a failure. Shader compile errors show up
  there. Fix every error and warning your module causes.
- Look at your own renders with the image viewer before you report. Check them against the photo
  crop for your area with `tools/compare.mjs`, or cut your own with `tools/grid_crop.mjs`.

## 11. Who owns which files

| Builder | Files |
|---|---|
| Lead | `ART_BIBLE.md`, `index.html`, `src/main.js`, `src/config.js`, `src/core/*` (including `ground.js`), `src/assets/graybox/*`, `tools/shot.mjs`, `tools/compare.mjs`, `tools/landmarks.mjs`, `tools/serve.mjs` |
| Sky, clouds and light | `src/assets/sky.js`, `src/assets/sky/*`, `src/shaders/atmosphere.glsl.js` |
| Water | `src/assets/water.js`, `src/assets/water/*` |
| Windmills | `src/assets/windmills.js`, `src/assets/windmills/*` |
| Terrain | `src/assets/terrain.js`, `src/assets/terrain/*` |
| Vegetation | `src/assets/vegetation.js`, `src/assets/vegetation/*` |
| Textures | `textures/*`, `tools/gen_textures.mjs`, `textures/PROMPTS.md` |

Write only your own files. Put test renders in `shots/<your name>/`. If you need a change in a file
you do not own, say so in your report; do not make it yourself.

## 12. State after the ten cycles

### The final look

The default view is the Cycle 10 frame (`cycles/10/`). Scores per cycle, the critiques and what each
cycle kept or undid are in `cycles/NN/changes.md`; `cycles/contact_sheet.jpg` shows all eleven frames
beside the photo.

### Alternative looks (switches that are off by default)

Cycle 10 built every change behind its own switch. The ones that lost their blind checks stayed in
the panel, off, so they can be tried again:

| Tab | Control | What it does | Why it is off |
|---|---|---|---|
| Sky | `clouds.deckCalm`, `clouds.bandCore`, `clouds.leftBank`, `clouds.rightSoft`, `clouds.rightMottle` | Calmer upper deck, hot core in the red band, softer left bank, softer and mottled right end | Judges saw airbrushed haze and a band washed toward salmon |
| Water | `water.lineThin`, `water.millMirror` | Thinner ripple lines, darker mill mirror | The water read as flat and glassy at whole-frame size |
| Foliage | `foliage.leftReedMass`, `foliage.bedPlumes`, `foliage.grassClumps` | Soft reed mass on the left bank, plumes on the bed, grass clumps | Blurred and blotchy at whole-frame size |
| Terrain | `terrain.trackPatches`, `terrain.trackRagged`, `terrain.bankLip` | Grass patches and ragged edges on the track, lighter far bank lip | Hard-edged blobs; a bright green strip on the far bank |

On by default from Cycle 10: `water.farGold` 1, `water.farPale` 1, `water.nearRed` 0.5,
`terrain.ditchRim` 1, `light.grainColor` 0.5.

### What the blind checks taught

- One judge is noise. Three fresh judges per area, shown the old frame, the new frame and the photo in
  hidden order, decide what stays.
- Mean colors already match the photo almost everywhere. What gives the render away is the kind of
  detail, not its average.
- At whole-frame size any softening loses, even when a measured statistic moves toward the photo.
  A change has to add true fine structure without smearing what is there.

### Tools added for the cycles and the final checks

| Tool | Use |
|---|---|
| `tools/cycle.mjs NN` | Full-size capture, comparison set, motion check and the critics' folder for a cycle |
| `tools/critic_prompt.mjs`, `tools/critique_print.mjs` | The fixed critic prompt and a readable print of the saved critiques |
| `tools/blind_pairs.mjs`, `tools/blind_decode.mjs` | Blind area checks of an old frame against a new one |
| `tools/bands.mjs`, `tools/satgrid.mjs`, `tools/waterhue.mjs`, `tools/aniso.mjs`, `tools/grainstat.mjs`, `tools/peak.mjs`, `tools/tones.mjs` | Measurements of the photo against a frame: detail per size, color per cell, water hue, combing, grain, highlights, tones |
| `tools/slider_test.mjs` | Moves every panel control to both ends and measures the change in the frame |
| `tools/live_test.mjs` | Drives the live page: panel, tabs, reset and copy, pause, quality, overlay, camera sway and look-around, resize |
| `tools/contact_sheet.mjs` | The photo and Cycles 0 to 10 on one sheet |
| `tools/make_publish.mjs` | Builds `publish/`, the copy that runs as a hosted page: three.js from a CDN, no reference photo, no tools |

### Known limits

- No GPU was available. Every frame was drawn by a software renderer, so the frame rate on real
  hardware is unmeasured.
- The clouds are marched for the main view only. Water that mirrors sky above the top of the picture
  (camera tilted down) borrows the clouds near the top edge, folded back over it, and fades to plain
  sky beyond.
- The grass at the camera's feet is a soft cover tuned for the photo's view. Seen from steeply above
  it reads as a smooth carpet.
- The reference photo is used by the tools and by the optional overlay only. No pixel of it is in any
  texture, shader or generated image.

