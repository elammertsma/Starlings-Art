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
| `src/assets/flat/detail.js` | Five small repeating pictures of relief (swells, ripple marks, worm casts, wind ripples, glitter), drawn when the scene is built. |
| `src/assets/flat/layout.png` | Where the flat is wet: a 384 x 128 map read off the photo. |
| `tools/layout_map.py` | Makes that map from the photo. |
| `../../assets/scene3d/waddenzee3d.js` | The built script. Generated: do not edit. |

## How the flat is drawn

There is no mirror pass. The flat mirrors almost only sky, and the sky can be asked directly what
it looks like in any direction: the clear sky from its formula, the clouds from the picture of them
the sky module already draws for the main view. The birds are mirrored from the host's own layer of
them, read in the mirrored direction. So the whole ground is one draw call with no second view of
the scene, which is most of why it costs less than Kinderdijk.

The layout map says how wet each place is, in the photo's own perspective (sideways over forward,
eye height over forward), so the creek and the pool lie where the photo has them. Wetness is the
share of a pixel that is standing water. Between dry sand and pool that share is drawn as glitter:
blots a few pixels wide, each water or sand as a whole, that keep their size in the picture at any
distance and still lie fixed on the ground. Water mirrors the low sky, tilted a little by wind
ripples; sand is dark and only shines far off, where it is seen edge on. Worm casts are read from a
repeating picture, and the higher levels step toward the eye to find casts that stand in front of a
pixel, because a mound a finger high seen from this low hides a hand's width of sand behind it.

The camera stands 0.35 m over the sand. Its direction and lens are Kinderdijk's, because the clouds
of that sky are laid out in that camera's view; only its pitch differs, to put the horizon where the
Waddenzee photo has it.

## Quality levels

All three draw the picture at the same sizes and with the same cloud settings as the Kinderdijk
level of the same name. The flat adds, per level: how many directions of sky rough wet sand
mirrors (1, 3, 5), smoother reading of the clouds in still water (high), the size of the relief
pictures (256 or 512), how sharp they stay at a flat angle (anisotropic filtering of 2, 4, 8), a
finer layer of marks close by, gusts on the pools, and how many steps a pixel looks for a standing
worm cast (0, 2, 4).

The whole scene is 5 to 7 draw calls and about ten thousand triangles at every level. On a software
renderer at 800 x 450 a frame took 54, 86 and 180 ms at low, medium and high, against 92, 141 and
251 ms for Kinderdijk. That only compares the cost of filling pixels; it is not timed on a phone.

## Building

```
npm run build:scene3d      # builds both scenes; this one -> assets/scene3d/waddenzee3d.js
python3 scene3d/waddenzee/tools/layout_map.py waddenzee.webp scene3d/waddenzee/src/assets/flat/layout.png
```

The output is committed. After changing anything under `src/`, or anything this scene imports from
`scene3d/kinderdijk/src/`, rebuild and commit both.

## How it was made

In five passes, each reviewed by a separate critic that saw only the photo and the render. The sky
values came from two searches over the sky's settings against the photo (mean color of each band of
sky, how much brightness varies within a band, how streaky it is) and hand tuning after each review.
