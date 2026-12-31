# Kinderdijk 3D scene

The Kinderdijk sunset as a real-time 3D scene: sky and volumetric clouds, water with a mirror
image, land, five mills with turning cloth sails, reeds, grass and bushes in the wind. Starlings draws it
in place of the Kinderdijk photo on the Medium, High and Ultra quality settings (see "The 3D
backdrop" in [`docs/commands.md`](../../docs/commands.md)).

The scene was built as a project of its own, against the same photo Starlings uses, and its camera
was solved from that photo. What is kept here is the part Starlings needs:

| Path | What it is |
| --- | --- |
| `src/embed.js` | The entry point for a host page: builds the scene on a WebGL 2 context the host already draws with, and hands its picture back as a texture. Its header describes the interface. |
| `src/config.js` | Camera, sun, wind, and the three quality levels (`low`, `medium`, `high`). |
| `src/assets/` | One module per part of the scene: `sky`, `terrain`, `windmills`, `vegetation`, `water`. |
| `src/core/` | What the parts share: the final image chain (`post.js`), gathering small frames into a full picture (`temporal.js`), the stored picture of what never moves (`still.js`), the flock's mirror image (`flock.js`). |
| `ART_BIBLE.md` | The scene's design notes: palette, camera, how each part is made, and its performance work (sections 8 and 9). It also mentions the scene's own page, panel and test tools, which live in the scene's project and not here. |
| `../../assets/scene3d/kinderdijk/` | Its 27 textures (1024 px WebP). |
| `../../assets/scene3d/kinderdijk3d.js` | The built script. Generated: do not edit. |

## Building

The source is plain ES modules written against three.js r188 (the `three` dev dependency).
Starlings runs on the same release as a global (`assets/vendor/three.r188.js`, see
`npm run build:three`), and the Android app loads its page from `file://`, where ES modules do not
load. So the scene is packed into one classic script that defines a single global,
`KinderdijkScene`, with every `import ... from 'three'` pointed at the page's `THREE`
(`scene3d/three-global.js`). The script holds no three.js of its own and has to load after the
engine:

```
npm run build:scene3d      # scene3d/kinderdijk/src/embed.js -> assets/scene3d/kinderdijk3d.js
```

The web and Android builds run it too. The output is committed, and the build is deterministic, so
an unchanged source leaves the file as it is. After changing anything under `src/`, rebuild and
commit both.

## What differs from the scene's own page

- The view follows the host's photo: laid over the window with a centered cover fit.
- A frame comes in two halves, so the host can draw into the scene: `world()` draws the scene and
  gathers its frames, and stops before the glare and the final pass; `finish(texture)` runs those
  over the picture the host made of it. In between the host has the scene as light (`hdr`), its
  depth (`depth`), its sun, sky light and haze (`light`), its lens (`lens`), its grade (`grade`) and
  how far its camera has moved from the view as built (`cameraMoved`). `frame()` does both halves.
- The held picture's alpha is the share of each pixel where the view is open (sky or water),
  gathered from the scene's depth: the soft edge of whatever stands in front.
- Everything after gathering (glare, sharpening, tone, vignette, grain) works on the picture the host
  hands to `finish()`, with what the host drew in it. `veil()` hands the host the glare of the frame
  before, so the host can allow for it in what it draws in.
- The host can have the scene drawn softer (`view.soft`, 0.25 to 1): each frame is drawn that much
  smaller, and gathered into a picture of the same size as ever.
- The finished picture can be larger than the scene's own (`view.out`, the host's canvas): the
  final pass then runs at that size, over the scene's picture enlarged and the host's drawing as
  sharp as the host made it.
- No renderer of its own: it draws with the host's `THREE.WebGLRenderer` (`host.renderer`), on the
  host's three.js. Around each of its turns it sets what it needs and puts the host's settings back
  (`take()` and `give()` in `embed.js`), and what it hands the host (`hdr`, `depth`, `output`,
  `glare`) are that renderer's own textures.
- One scene graph with the host: `adopt(node)` makes the host's own node (a group holding what it
  draws and the cameras it draws it with) a child of the scene, so what the host draws has a place
  in the scene's world. The host gives the node its matrix, from `built.camera` (the world matrix
  of the camera the scene was built with) and `lens`, and keeps it invisible, so none of the
  scene's own cameras draws it; the host draws it itself. What the scene does to everything in
  its tree (its haze on every material, letting go of every geometry) leaves the host's node out.
- No frame pacer and no governor of its own: the host calls `world()` and `finish()` from its loop.
- One picture with the host: the host sizes its canvas by the scene's rule (`pictureScale`), hands
  over its own edge smoothing (`samples`) and caps the picture's size (`view.most`).
- The settings panel (`core/panel.js`, `core/panel.css`) is opened by the host (`panel()`), and
  leaves out what the host decides: the level, the picture's size and the edge smoothing. Its first
  tab, Birds, holds the host's own settings (`settings` in `create()`).
- The host's birds are mirrored in the water (`setFlock`), from the host's picture of them.
- `setting(id, value)` reads or sets one of the panel's settings from a script.
- Textures are WebP.
- The mills carry cloth sails (since Starlings 0.72.0). A blade's lattice and its sail are one
  flat rectangle with one image on it, drawn by `src/assets/windmills/sailcloth.js` when the scene
  is built and shared by all five mills: the laths and cross bars, and over them the cloth, from
  beside the stock to just inside the outer lath, with a hooked end near the axle. The image's
  four channels are the shade, where the cloth is, how much light the cloth lets through there
  (less behind a bar, a seam or the hem) and what is covered at all (the rectangle is open between
  the bars the cloth leaves bare). The stock and its leading board are still modeled. The cloth
  is lit from behind by the sky behind it, and a mill's own body, taken as a round tower with a
  rounded cap, cuts that light off where it stands behind a blade (`kdMillBehind` in
  `src/assets/windmills.js`): the scene has no shadow maps. "Light through the sails"
  (`mills.sailLight`) on the panel's windmills tab sets its strength, and "Sail brightness"
  (`mills.sailBrightness`) how bright the cloth's own surface is, apart from that light.
