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

The layout map holds two things for each place, in the photo's own perspective (sideways over
forward, eye height over forward): how wet it is and how much it glitters. Both are read off the
photo (`tools/layout_map.py`). Wet sand in the photo is a dim, even mirror with sparkles on it, and
averaged the sparkles make it as bright as a pool, which it is not. So the tool takes the photo
apart: the mirror is read from between the sparkles and set against the brightness of open water;
open water is what is bright and smooth; the sparkles are counted on their own. Wet sand's sheen is
read wide, so it has no outlines, and only open water keeps its shape.

Wetness is read as height over the water, and the small relief (swells, dimples, ripple marks,
clods) is added to it. Water and sand are one surface with one measure, how wet it is: under the
water level and at its edge it is soaked, a finger's width higher it is dry. Soaked, it is a mirror
of the low sky, tilted a little by faint wind ripples, with the bed's own light under it. As it
dries the mirror fades and turns cooler and greyer (a rough mirror draws on more of the sky), the
sand's own color comes up and its relief shows, lit by the sky and by the glow low ahead. So there
is no shoreline to draw: sand beside the water mirrors as the water does, damp sand farther off a
little, dry sand not at all.

A few things are drawn and not left to the map, which is too coarse for them. The creek is a line.
Glitter is dealt out per pixel, a dash a pixel high, where the map says the photo glitters. Far off
the water is long thin strips, and what they mirror is the haze on the horizon, not the shapes of
the clouds. Clods and worm casts are laid out as they are seen from this low: a cell as wide as a
clod and as long as the sand one hides, which is a share of its distance, so each fills its cell as
it fills the view and grows toward the eye. A veil of sea haze stands on the horizon in front of the
far shore; it writes no depth, so to the page it is open sky and the birds fly in front of it.

The camera stands 0.35 m over the sand. Its direction and lens are Kinderdijk's, because the clouds
of that sky are laid out in that camera's view; only its pitch differs, to put the horizon where the
Waddenzee photo has it.

## Quality levels

All three draw the picture at the same sizes and with the same cloud settings as the Kinderdijk
level of the same name. The flat adds, per level: how many directions of sky rough wet sand
mirrors (1, 3, 5), smoother reading of the clouds in still water (high), the size of the relief
pictures (256 or 512), how sharp they stay at a flat angle (anisotropic filtering of 2, 4, 8),
and gusts on the pools (medium and high). The sand's detail itself is the same at every level.

The whole scene is 6 to 8 draw calls and about ten thousand triangles at every level. On a software
renderer at 800 x 450 a frame took 79, 109 and 194 ms at low, medium and high, against 120, 186 and
337 ms for Kinderdijk. That only compares the cost of filling pixels; it is not timed on a phone.

## Building

```
npm run build:scene3d      # builds both scenes; this one -> assets/scene3d/waddenzee3d.js
python3 scene3d/waddenzee/tools/layout_map.py waddenzee.webp scene3d/waddenzee/src/assets/flat/layout.png
```

The output is committed. After changing anything under `src/`, or anything this scene imports from
`scene3d/kinderdijk/src/`, rebuild and commit both.

## How it was made

In eleven passes, each reviewed by a separate critic that saw only the photo and the render. The sky
values came from two searches over the sky's settings against the photo (mean color of each band of
sky, how much brightness varies within a band, how streaky it is) and hand tuning after each review.
