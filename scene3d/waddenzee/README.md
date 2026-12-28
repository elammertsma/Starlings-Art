# Waddenzee 3D scene

The Wadden Sea at low tide as a real-time 3D scene: the sunset sky with its volumetric clouds over a
tidal flat of wet sand, a creek, a pool and puddles that mirror the sky and the birds. Starlings
draws it in place of the Waddenzee photo on the Medium, High and Ultra quality settings (see "The
3D backdrop" in [`docs/commands.md`](../../docs/commands.md)).

It is built on the Kinderdijk scene and shares its parts by import, unchanged: the sky and clouds
(`assets/sky.js`), the shared light and haze, the settings and their panel, and the final image chain
with its gathering of small frames (`core/`). The sky here is that sky with other values on its own
settings, and nothing else: `ATMOSPHERE`, `SUN` and `SKY_LOOK` in `src/config.js` hold them.

| Path | What it is |
| --- | --- |
| `src/embed.js` | The entry point for a host page, with the same interface as Kinderdijk's. |
| `src/config.js` | Camera, sun, sky settings, and the three quality levels (`low`, `medium`, `high`). |
| `src/assets/flat.js` | The tidal flat: one level sheet of about ten thousand triangles and the far shore, with their settings (Terrain and Water tabs). |
| `src/assets/flat/shaders.js` | The flat's shader: every pixel is part mirror water and part sand. |
| `src/assets/flat/detail.js` | Five small repeating pictures of relief (swells, ripple marks, worm casts, wind ripples, grain), drawn when the scene is built. |
| `src/assets/flat/layout.png` | Where the flat is wet: a 384 x 144 map read off the photo. |
| `tools/layout_map.py` | Makes that map from the photo. |
| `../../assets/scene3d/waddenzee3d.js` | The built script. Generated: do not edit. |

## How the flat is drawn

There is no mirror pass. The flat mirrors almost only sky, and the sky can be asked directly what
it looks like in any direction: the clear sky from its formula, the clouds from the picture of them
the sky module already draws for the main view. The birds are mirrored from the host's own layer of
them, read in the mirrored direction. So the whole ground is one draw call with no second view of
the scene, which is most of why it costs less than Kinderdijk.

The layout map holds, for each place in the photo's own perspective (sideways over forward, eye
height over forward), how wet it is. That is read off the photo (`tools/layout_map.py`). Open water
is what is bright and smooth in the photo and large: the pool. Everything else is sand, and how wet
it is follows the photo's brightness there, taken almost as it is, so the pale wet bands of the
photo lie where the photo has them. Around the pool the sand is as wet as the water and dries out
over a band about as high in the picture as the pool, less where the photo shows a dark bank
beside the water. Sand never comes to the water's full shine away from that edge. A second value
says where the photo glitters; there the sand's grain shows more in its shine.

Water and sand are one surface with one measure, how wet it is. Over the map's edge value it is open
water: a mirror of the low sky, tilted a little by faint wind ripples, with the bed's own light
under it. Under it the sand mirrors a share of the sky, the square of its wetness. That share is
not spread evenly: wet sand is a film of water in its hollows with sand standing between them. So
the share is how high the film stands in the sand's small relief, and that much of the sand is film,
in the shapes of its hollows. At the water's edge only the tops stand out, which makes the shore
ragged, with islets; farther off the film breaks up into speckle; sand that is all but dry has none,
because a last few full hollows would be single bright specks. Sand without film is damp: a faint,
rough shine with the low sky's brightness and less of its color (the glow's yellow on mauve sand
would come out green), strongest on the floors of the hollows.

That small relief is trodden sand: hollows and scuffs, as on a beach after a day of walkers. The
camera stands 0.35 m over the sand, so a hollow is seen as a level streak, many times wider in the
picture than it is high ("Streakiness", ten times). The hollows come from a streak picture of
their own, laid out where a cell keeps that shape at any distance: across in meters on the
ground, away in shares of the distance. They come in four sizes, each half the one before. Close
by, footprint-sized hollows also shape the sand for the glow low ahead to model.

A size counts only where the level draws it most of a pixel high. Detail smaller than the pixels a
level really draws shows as loose pixels when the phone enlarges the picture, not as sand: the
low level draws about 185 pixels across a phone's screen each frame, the high level about 390. So
the sand is as fine as each level can show it smoothly: finer on a higher level, and finer close
by. Beyond where the largest size can be drawn, streaks a pixel high in the picture's own space
stand in. The edge of the film is as soft as a pixel is wide in that relief.

The map's cells are many pixels wide in the picture. It is read as the smooth curve through them
(four blended lookups), because read straight its cells show as blocks wherever something is cut
off at a level of it. Nothing is dealt out per pixel: single bright pixels read as specks on a
phone, where the low level draws at half size.

A few things are drawn and not left to the map, which is too coarse for them. The creek is a line
with wet sand beside it. Far off the water is long thin strips, and what they mirror is the haze on
the horizon, not the shapes of the clouds. Clods and worm casts are laid out as they are seen from
this low: a cell as wide as a clod and as long as the sand one hides, which is a share of its
distance, so each fills its cell as it fills the view and grows toward the eye. Ripple marks too
small for a pixel to tell apart are left out, because drawn anyway they beat against the pixel grid
and show as scales on wet sand. A veil of sea haze stands on the horizon in front of the far shore;
it writes no depth, so to the page it is open sky and the birds fly in front of it.

The camera stands 0.35 m over the sand. Its direction and lens are Kinderdijk's, because the clouds
of that sky are laid out in that camera's view; only its pitch differs, to put the horizon where the
Waddenzee photo has it.

## Quality levels

All three draw the picture at the same sizes and with the same cloud settings as the Kinderdijk
level of the same name (but for one: the high level works its clouds out every frame, where
Kinderdijk's does every second frame since 0.76.1). The flat adds, per level: how many directions of sky rough wet sand
mirrors (1, 3, 5), smoother reading of the clouds in still water (high), the size of the relief
pictures (256 or 512; the streaks' is 512 on every level), how sharp they stay at a flat angle
(anisotropic filtering of 2, 4, 8), and gusts on the pools (medium and high). The sand's detail is
sized by the pixels a level draws, so a higher level shows finer streaks. The grain under wet
sand's film scatters its mirror image less on the levels that mirror fewer directions (a quarter
with one, six tenths with three): fewer directions cannot blur the scatter, which then shows as a
pattern of scales where the high level has an even, soft shine.

The whole scene is 6 to 8 draw calls and about ten thousand triangles at every level. On a software
renderer at 800 x 450 a frame took about 84, 127 and 195 ms at low, medium and high, against about
111, 165 and 285 ms for Kinderdijk. That only compares the cost of filling pixels; it is not timed on a phone.

## Building

```
npm run build:scene3d      # builds both scenes; this one -> assets/scene3d/waddenzee3d.js
python3 scene3d/waddenzee/tools/layout_map.py waddenzee.webp scene3d/waddenzee/src/assets/flat/layout.png
```

The output is committed. After changing anything under `src/`, or anything this scene imports from
`scene3d/kinderdijk/src/`, rebuild and commit both.

## How it was made

In thirteen passes, each reviewed by a separate critic that saw only the photo and the render. The sky
values came from two searches over the sky's settings against the photo (mean color of each band of
sky, how much brightness varies within a band, how streaky it is) and hand tuning after each review.
The horizon glow and the clouds were then set by hand in the settings panel on a phone, by the
project's owner, and so were the sand's and the water's; `config.js` and `assets/flat.js` hold
those values.
