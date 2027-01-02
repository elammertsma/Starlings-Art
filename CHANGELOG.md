# Changelog

All notable changes to Starlings are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project
adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html). A version is the label in
`.VERSION`, shown on `?debug`'s BUILD row. Each lands on `dev` first and reaches the live site when
`dev` is promoted to `main`. The log starts at 0.51.0; earlier changes are in the git history.

## [Unreleased]

## [0.99.0] - 2027-01-02

### Changed

- New flight settings on both scenes and every quality level. Birds line up with others farther off and fly more side by
  side, climb and sink less, and are held together more firmly. The pull back into the frame is a fifth of what it was
  and builds up later. No bird breaks away by itself any more.

## [0.98.0] - 2027-01-02

### Added

- The debug panel has sliders for the distance and the softness of the push that keeps birds off Kinderdijk's front two
  windmills (Birds tab), and a checkbox that draws the barriers the push starts from (Wireframes tab).

### Changed

- Each of the front two windmills now has a barrier around it, a domed cone in the shape of the mill's body and 1.5 times
  as large. It pushes birds away as they come near, as the edge of the flight box does. The sails are no longer solid by
  themselves, so now and then a bird passes between the blades.

### Fixed

- Groups of birds no longer get stuck on the side of the near windmill or slide down it, which happened most on an
  upright phone.

## [0.97.0] - 2027-01-02

### Changed

- Twice as many birds by default again, 24,000 on a large monitor, and the number now follows the screen's width more
  than its area: a phone has about 3,000 upright and 5,800 on its side (it was 1,900 and 2,600). Every device
  calibrates once more.
- The flock stays on the screen. The space it flies in now follows the screen's width: on a wide screen as wide as the
  screen at the far end and 10% wider at the near end, on an upright phone 20% and 40% wider. There about a quarter of
  the birds are out of sight at a time; it was more than half.
- New flight settings on both scenes and every quality level: now and then a bird breaks away and others follow it, turns
  depend fully on speed, news crosses the flock a little slower, and the flock gathers nearer.

## [0.96.0] - 2027-01-01

### Changed

- The flock a screen gets by itself has twice as many birds: 12,000 on a large monitor, and in proportion on smaller
  screens. Every device calibrates once more, and may pick a lower quality level to fly them smoothly.
- Birds copy 60% of their neighbors' slight turns instead of 40%, on both scenes and every quality level.

## [0.95.0] - 2027-01-01

### Added

- The Birds tab has a slider for how softly the pull back into the frame builds up, and one for how strongly the flock
  is held together.

### Changed

- The flock is spaced more evenly and has sharper edges. Each bird remembers its nearest neighbors from one step to the next
  and looks for nearer ones around itself and around one of them, every step. It now has about 90% of its real
  nearest ones (it was 45 to 65%), and looks at fewer birds for it.
- The flock stays together instead of flying as several small ones. A bird goes by its six nearest (it was seven) and by
  one farther off in the flock, and where it flies at an edge it is pulled toward that one.
- New flight settings on both scenes and every quality level: dual force strength 0.5 (was 1), push at
  contact 20 (10), pull ramp 1 (95), alignment reach 60 (45), steering together 10 (8), steering power 0.05 (0.07),
  gentle turns 0.4 (0.8), and both turbulence sliders at 0 (0.01 and 0.001).
- The flock turns back from the edges of its space together instead of splattering against them. The push starts at the
  same distance and is as strong at the edge, but builds up more gently in between. The birds use more of their
  space for it, so more of them leave the screen for a while, most of all on an upright phone.

## [0.94.1] - 2027-01-01

### Added

- A measuring tool in `tools/flock-metrics`: `density.mjs` (how close together the birds fly at a given count, and
  how many of its nearest neighbors a bird sees).

### Fixed

- Large flocks no longer clump. A bird looks for its nearest neighbors among the birds next to it in a sorted list, and
  the sorting fell behind, the further the larger the flock: at 100,000 birds a bird saw 1 to 3% of its real nearest
  ones, and did not keep its distance from the rest. The list is now always fully sorted, a part of it each frame.
  Birds fly about 1.8 wingspans apart in a flock of 6,000 (it was 0.7 to 1.5) and 1.1 to 1.4 at 100,000 (it was 0.4).
- The flock no longer bursts apart every few seconds. That was the list being put in order all at once, whenever the
  number of birds had changed, by the frame rate control too: every bird found out in the same moment how close the others were.
- A few more birds fly than are shown, so that a growing flock has the next ones ready. They are now 5% of any flock.
  It was never fewer than 128, so in a flock of 250 a third of the birds were unseen and the rest looked spread out.

## [0.94.0] - 2027-01-01

### Added

- The debug panel's Quality tab has the settings of the picture itself, on every quality level and over the photo too:
  picture size up to super sampling, anti-aliasing (MSAA), drawing smaller, and a blur that now also works over a 3D
  scene. Below them are the birds' motion blur (stretch and trail), the softness of their outlines, their finest shape
  and their shadows. Picking another quality level sets them all back.
  ([#153](https://github.com/elammertsma/Starlings-Art/pull/153))
- In the 3D scenes that tab also has anti-aliasing over frames (TAA) and sharpening, which were fixed until now.

### Changed

- The debug panel keeps its place while a setting is changed that builds the picture anew.
- The 3D scenes are drawn finer on Ultra: at 80% of the picture's width instead of 70, the clouds at 80% instead of 50,
  and gathered over twice as many frames for smoother edges. Kinderdijk's reflections are at 70% instead of 60, and its
  bushes keep all their leaves up to 100 m away and turn into flat pictures from 150 m (both were 40).
- High is halfway between Medium and Ultra in each of these: 65%, clouds 50%, one and a half times as many frames,
  reflections 55%, bushes 55 and 80 m.
- In a window wider than 2560, Ultra draws the picture at the window's full size, and High halfway there. Both stopped
  at 2560 wide.
- Birds push each other away five times as hard at contact, on both scenes and every quality level. The closest bird is
  typically 0.67 m away instead of 0.59, and about 15% of birds have another within one wingspan instead of 21%. The
  spacing where push turns to pull is 2.7 wingspans instead of 3.5.
- Climbing slows a bird more and descending less, on both scenes and every quality level.
- The flock has more room: its box is twice as high at the back, 30% higher at the front, wider at the back, a little
  higher up and tilted up toward the back. The birds fly nearer and farther before they are drawn back.
- Kinderdijk's land and mill bodies are painted once and reused on Ultra again, as on the other levels.
- Devices choose their quality level anew on the next visit, because High and Ultra are heavier.

## [0.93.0] - 2026-12-31

### Added

- Sliders in the debug panel: "Gentle turns" on the Birds tab (how much of its neighbors' slight turns a bird
  copies) and "Bushes: bending with height" on Kinderdijk's Foliage tab.
- A group "Distracted birds" on the Birds tab, for the birds that break away from the flock: how many at a time (now
  up to 10), for how long, how hard they keep to their own heading, how fast they dash, and how strongly, how far,
  which way and how soon the birds around follow.
- Birds would rather fly beside each other than above or below. It is part of lining up: a bird tilts its course
  toward the height of its neighbors, less so the closer they are to level. The slider "Fly side by side" on the
  Birds tab sets how strongly, and 0 turns it off.
- Two measuring tools in `tools/flock-metrics`: `turns.mjs` (how tightly the birds turn, how often they fly
  straight, how close together and how well lined up) and `reaction.mjs` (how soon birds answer a neighbor that
  breaks away, and how fast that spreads).

### Changed

- New flight settings, on both scenes and every quality level. The flock is denser and flatter: the closest
  bird is typically 0.59 m away instead of 0.66, and the middle one of the seven nearest 0.90 m (2.3 wingspans) instead
  of about 1.0.
- Birds turn in slightly wider curves, with a radius of typically 10 m instead of 9; the sharpest tenth stays under 5 m. They
  copy 80% of their neighbors' slight turns and all of their sharp ones, and the steering power is 0.07 instead of 0.05.
- No birds break away from the flock by themselves any more, and the moving target no longer pulls at it. Both are
  still on the Birds tab.
- A bird answers one that breaks away sooner, and rolls into a turn faster.
- On Ultra, Kinderdijk's land and mill bodies are drawn in every frame instead of painted once and reused.
- The sliders for alignment reach and dual force strength go twice as far, to 80 wingspans and 6.
- Kinderdijk's bushes bend with their height: the top of a 5 m bush moves 25 cm in the wind instead of 8, and one
  half as tall a quarter of that.
- Kinderdijk has more, fuller bushes: 1.5 times the full amount on every level that shows the 3D scene (it was 0.2
  on Medium, 0.6 on High and 1 on Ultra). The slider now goes to 3 instead of 1.6.

## [0.92.0] - 2026-12-31

### Changed

- Every effect on the picture now works on birds and scene together. In the 3D scenes the birds are supersampled as
  the scene is, gathered over several frames, each followed by its own motion so that fast ones do not smear. The
  glare, the sharpening and the color grade then run once over the finished picture. Over a photo, the small blur the
  birds had is now over the whole picture.
- One setting per quality level sizes birds and backdrop alike (`bgBlur`), and one sets their edge smoothing
  (`aaSamples`). The birds' own size setting (`renderScale`) is gone.

### Fixed

- In the 3D Kinderdijk scene, the mills' bodies and struts, the bench, far trees, bushes and reeds had jagged edges on
  every quality, Ultra included. What never moves is painted once and reused, and that picture had no edge smoothing;
  each of its pixels is now the mean of eight. Leaves and stalks were cut off hard at half cover, and now fade out. The
  sharpening goes easier on strong contrasts, where it turned smooth outlines back into stairs.
- After switching quality with a 3D scene on, the scene kept the edge smoothing of the quality it was opened on.
- Turning off "Draw small, gather frames" in the debug panel no longer ends the 3D scene.

## [0.91.0] - 2026-12-31

### Changed

- The flock a screen starts with is half as large: 6,000 birds on an ultrawide monitor, where it was 12,000, and in
  the same proportion on smaller screens. Each device times itself once more on its next visit, since it may fly the
  smaller flock on a higher quality level.
- Birds are as large and fly the same whatever the bird count. A small flock used to have larger, faster birds that
  held closer together, and a large flock smaller, slower ones. Every flock now has the size, reach, speed, turns,
  turbulence and shade that the screen's own starting flock had.

## [0.88.0] - 2026-12-31

### Changed

- The close-up of a tapped bird is now a second, zoomed-in camera in the main camera's own place, so it shows what is
  really behind the bird: the 3D scene's sky, mills, land and water through a long lens, with the birds in the same
  space. It used to be a close camera beside the bird over an enlarged, blurred piece of the finished picture, whose
  scale and perspective did not match the birds'. Over a photo, on Low, the same lens sees that much of the photo.
- The close-up has a depth of field: sharp at the bird, softer the farther something is in front of or behind it.
  Birds and parts of the scene that stand between the camera and the bird are left out.
  On Low too, where the photo has no depth: its dark shapes, which hide the birds, make way for the sky around them.
- The white marker on a tapped bird is hidden while the bird is behind a mill, as the bird is. It showed through.

### Fixed

- The close-up costs far less frame rate. The page no longer waits for the graphics chip once a frame to learn where
  the bird is, and the whole flock is drawn once more for it instead of three times.

## [0.87.0] - 2026-12-31

### Added

- Forty settings for the birds' looks on the debug panel's Colors tab, on every quality and in every scene. The top
  of the body, the belly, and the tops and undersides of the wings and of the tail each have their own: color,
  shine and how small it is, and reflection, also at the edges. Wings and tail have how much sun shines through
  them, body and belly their green and purple sheen.

### Fixed

- The undersides of the wings and tail have their own, paler color at every size, and the sun lights them and shines
  through them. At their usual size birds have wings of a single skin, whose underside was painted like the top and
  never saw the sun.

### Changed

- The birds' looks, tuned with these settings, in both scenes: darker wing tops, undersides of wings and tail that
  shine more and mirror a little of the water and land, and a stronger sheen on the belly.
- The birds over the Waddenzee are in the same light as at Kinderdijk. They had a light of their own, a little
  redder.
- On High and Ultra the trail behind a bird has the colors of its parts instead of the body's alone.

## [0.86.0] - 2026-12-31

### Added

- Press and hold the bird icon to open the debug panel, and again to close it. No `?debug` in the address is
  needed; that still puts a button top left, for a wallpaper, which has no bird icon.

### Changed

- One debug panel in place of three. The panel with the tabs has taken in the other two: the rows of readouts,
  with Profile and Speed test, are its Info tab, and the scene tuning sliders are its Colors, Photo and Wireframes
  tabs. The light on the birds is set by color instead of by red, green and blue.
- The panel works on every quality, Low included, so the Birds sliders do too. A tab shows only while it has
  something to set. Copy settings copies all of them, with the build, scene and quality.

## [0.84.0] - 2026-12-30

### Changed

- In a short, wide window, such as a phone held sideways, the flock flies about a fifth closer and has half as many
  birds again. Birds are drawn in proportion to the window's height, so there they were often barely visible. It is
  the same on every quality and in every scene. Upright phones and computer screens are unchanged, and so is what
  the calibration measures: if the frame rate drops, birds are taken away again as ever.

## [0.83.0] - 2026-12-30

### Changed

- The birds and the scene share one even space, seen through one camera on every quality, Low included, and in
  every scene. The birds were drawn with a lens
  of their own, twice as wide, and stretched 2.56 times in depth to fit a 3D scene, so a bird flying toward or
  away from you passed the mills that much too fast. The flock now has the photos' own lens and tilt. It looks
  flatter, since it is seen from 14 degrees below instead of 34. The flight itself is unchanged.
- The birds fade in the distance by the scene's own haze, as the mills do. Their old one was about 30 times as
  thick, so they are now darker and more solid.
- The birds are lit, and shade each other, from where the scene's sun is, over the photos too. In the 3D scenes
  their feathers reflect the scene's moving sky instead of the photo's.
- The water in the 3D scenes mirrors each bird where a mirror would show it, half as sharp and every other frame.
- Birds fly around Kinderdijk's two nearest mills and their sails instead of through them.
- The birds have a much deeper box to fly in, from close by to twice as far off as before, and gather in the nearer
  third of it instead of in the middle, so they come closer.
- The flock's flight, on every quality level, tuned further: birds line up with neighbors from further away
  (alignment reach 40 wingspans, was 20), every neighbor a bird follows counts alike instead of the closest most,
  a bird with few neighbors steers more gently (full strength at 5, was 3), and the dual force pushes less at
  contact (1, was 10) and pulls in more gradually (ramp 30, was 20).
- Kinderdijk's water mirrors the scene more sharply on Medium (0.4 of the picture's size, was 0.2) and High (0.5,
  was 0.4).
- Kinderdijk has more haze, over the sky too, in a lower layer: half hidden at 1.5 km, was 5.8 km.

### Added

- "Haze: half hidden at" on the 3D settings' Sky tab (`?debug`) now sets the haze for everything: sky, clouds,
  mills, plants, land, water and birds, in both scenes.
- Flight box sliders on the Birds tab: near and far width, near and far height, depth, distance, elevation and
  tilt, where along the depth the birds gather and how far around it they fly freely, with a switch that shows
  the box.
- The wireframes of the tuning panel show over the 3D scenes too. The photo's water plane is grayed out there: the
  3D scenes have their own water.
- Switches on the Birds tab to compare with before: the lens, the haze, the mirror image and the mills.

## [0.82.2] - 2026-12-30

### Fixed

- The info panel's introduction named the Waddenzee twice in one sentence.

## [0.82.1] - 2026-12-29

### Changed

- The flock's flight, on every quality level, tuned further: a shorter alignment reach (20 wingspans, was 30), a
  stronger dual force (1.5, was 1), and the strength of the three together at 10 (was 10.1).

## [0.82.0] - 2026-12-29

### Added

- A Birds tab in the 3D scene's settings panel (`?debug`), before Sky, with the flight's main variables on
  sliders: reach and strength of alignment, cohesion and separation, the dual force (strength, spacing, push at
  contact, pull ramp), and the settings for neighbors, flight, up and down, turbulence and what leads the flock.
  They change the flying flock, stay as set when the scene or the quality is switched, and are part of Copy
  settings and Reset. With no slider moved the flight costs what it did before.

### Changed

- The flock's flight, on every quality level, tuned with the new tab: birds line up with neighbors from further
  away (alignment reach 30 wingspans, was 14), the dual force aims for a closer spacing (2.2 wingspans, was
  3.5), and birds steer harder by their neighbors (strength of the three together 10.1, was 5).

## [0.81.2] - 2026-12-28

### Fixed

- The frame rate no longer drops while the settings, the info panel or `?debug`'s buttons and panels are on
  screen. Each of them blurred the picture behind it, and as that picture is a new one every frame, the browser
  blurred it again every frame, in extra passes for every element. The blur is gone.
- `?debug`'s readouts no longer hold a frame up every second. The FLOCK row reads the flock back from the GPU,
  and the page used to wait for it; the numbers now come in when they are ready. Rows that have not changed are no
  longer written again.

### Changed

- Everything that lies over the picture has one look: the dark shade and thin border of the info panel, now on the
  settings, the privacy dialog, the loading bar, and `?debug`'s buttons and panels, the 3D scene's included.

## [0.81.1] - 2026-12-28

### Fixed

- The calibration no longer keeps a phone that runs High on Low. It built the scene and flew the whole flock
  before it measured, but gave them a fixed 0.3 seconds to get going, so it could time a new scene's slow first
  frames. It now waits until the frame time has settled, times frames the way the speed test does, without the
  screen's pace in them, and measures a level that comes out too slow a second time before it steps down. Every
  device whose level was picked by the calibration is measured again once.

### Added

- `?debug` has a CALIBRATION row, which Copy takes along: each level it timed, how long it settled, every
  timing, and what kept it from going higher. It is kept with the result, so later loads show it too.

## [0.81.0] - 2026-12-28

### Changed

- Loading a scene no longer stutters into view. Everything is made ready behind the loading bar, down to
  the first frames, and only then does the scene fade in, over 1.2 seconds. The fade used to begin on a 3D
  scene's first frame, by far its longest (1.4 s in a test on a software renderer, against 0.05 s for the
  later ones), so it was over before it could be seen. Sails and clouds start where the photo has them.
- Switching scenes shows the loading bar again. The old scene flies on while the new one's files download, then
  comes to rest and stays up as a still picture while the new one is built, and the new scene crossfades in as the
  flock picks up speed again. The new scene used to be built while the flock flew, which made it stutter, with the
  new scene's photo up in between. A quality switch is made the same way, with the bar where it has a
  3D scene to build.
- The calibration climbs from Low with each level's scene loaded and running, stops at the first level that
  does not hold 50 fps with the pretty flock, and fades in the level below it. The scene's time stood still while
  it was timed, which left out its clouds. Phones can now reach Ultra this way, and on a phone High and Ultra
  have to hold 50 fps under 1.6 times the work, because a phone runs them that much slower once it is warm. Every
  device whose level was picked by the calibration is measured again once.
- The Kinderdijk scene's textures go to the GPU one to a frame instead of all in its first.
- The other quality levels' flight shaders are compiled ahead ten seconds after the flock goes live, not three.

## [0.80.0] - 2026-12-28

### Added

- https://starlingsart.com/about is a page of its own for search engines and readers: what a murmuration
  is, why starlings do it, how they stay together, when to see one, how the simulation works, and the
  sources. It used to return the simulation, named the front page as the original, and so could not be
  found by itself. It is in the sitemap, and has its own title, description, share picture and article data.
- The info panel has a second tab, "How it works", with the long text that had a dialog of its own. On a
  computer the panel stays open while that tab is read, until it is closed or Escape is pressed.
- The 28 papers behind the simulation and the text, with links, in the panel and on the About page: flocking
  first, then flight, sight, and murmurations in the wild.

### Changed

- https://starlingsart.com/privacy is a page of its own too. The website no longer carries the policy inside
  the simulation, where it was nearly 40% of the text a search engine read. The app still shows it in a dialog.

### Fixed

- The site said "up to a quarter of a million birds" in a heading and "hundreds of thousands" in its hidden
  introduction. The most it flies has been 100,000 since the limit was lowered.

## [0.79.0] - 2026-12-28

### Changed

- In the 3D scenes (Medium, High and Ultra) the birds are true to size beside the windmills and the
  rest of the scene: each flies at the distance where a bird as large as it is on the screen has a real
  starling's wingspan, 0.40 m. They were placed about eight times too far away, which made them birds of
  over 3 m, and kept every one behind Kinderdijk's first two mills. The flock now flies on both sides of the
  near mill and in front of the others. A larger flock, whose birds are drawn smaller, flies farther off.
  Where the birds are on the screen, how large they look there and how they fly is unchanged. Low keeps
  the photo, where birds pass behind everything dark.

## [0.78.1] - 2026-12-28

### Fixed

- The About page, the matching answer for search engines and the README said every scene is one image. They now
  describe the 3D scene on Medium, High and Ultra beside the single image on Low, and no longer say the birds
  are reflected on Low, where they are not.

## [0.78.0] - 2026-12-28

### Changed

- The birds have more room at the back than at the front, over every scene and on every quality level.
  The box they are held in reaches 30% further back and widens to 1.2 times its front width there. Its
  front wall, height and tilt are as they were. The camera sees more the further away it looks, so more of
  the flock stays on screen. Measured with 1,500 birds over three random starts of two minutes, birds
  off screen went from 23% to 15% on average on a phone held upright, and those well past the edge from
  6% to 3%; on a 1920x1080 screen, from 2.2% to 1.4%. The flock flies about 15% further away, so it
  looks a little smaller.
- The camera draws birds up to 1,600 units away instead of 1,000, so none are cut off behind the new back wall.

### Added

- `tools/flock-metrics/room.mjs` measures how much of the flock is off screen, past which edge, and where in
  its box it flies. `?debug`'s "box" wireframe draws the new shape.

## [0.77.1] - 2026-12-28

### Changed

- Ultra works the Waddenzee scene's clouds out every second frame, as it does Kinderdijk's since 0.76.1.
  On a software renderer that takes a frame from about 195 to 176 ms; it has not been timed on a phone.

## [0.77.0] - 2026-12-27

### Added

- The Waddenzee has a 3D scene, drawn in place of its photo on Medium, High and Ultra, as Kinderdijk's
  is: the sunset sky with moving clouds over a tidal flat with a pool, a creek, wet sand with a sheen
  and dry sand with clods and worm casts. Low keeps the photo. Standing water is a mirror of the low
  sky with faint wind ripples, and of the birds that fly low over it. Open water is only where
  the photo has it, the pool and the creek. The rest is wet sand that mirrors as much of the sky as
  the photo's sand does there: as the water does beside the water, so no shoreline shows, fading
  to nothing where it is dry, in the pale bands the photo has. Wet sand is film in the hollows of
  trodden sand with sand standing between, so it is broken up as the photo's is and the pool's
  shore is ragged. Seen from 0.35 m over the sand a hollow is a level streak, ten times wider in
  the picture than high ("Streakiness" on the Terrain tab), and no streak is smaller than the
  pixels a level really draws, so nothing shows as loose pixels when a phone enlarges the picture. A sea haze stands on the horizon
  over a thin strip of far shore. The sky is the Kinderdijk scene's own, with other values on its
  settings and the two new ones below. The flat is one sheet of about ten thousand triangles drawn in
  one call, with no mirror pass: it asks the sky directly what it looks like in the mirrored
  direction. Each level draws at the same picture size and cloud settings as Kinderdijk's level of
  that name, and draws far less: 6 to 8 draw calls and 10 thousand triangles at every level, against
  95 to 149 calls and 106 to 396 thousand triangles. On a software renderer a frame takes about 0.76, 0.77
  and 0.68 of the time of Kinderdijk's at its three levels; it has not been timed on a phone. Its
  source is `scene3d/waddenzee/`, built by `npm run build:scene3d` beside Kinderdijk's into
  `assets/scene3d/waddenzee3d.js` (236 KB, 110 KB zipped, no textures to download). `?debug` opens
  its settings panel as it does Kinderdijk's.
- A red limit in the 3D scene's final pass ("Red limit" on the Lighting tab): the most that red may
  stand out over green and blue. Reds above it are pressed toward it by raising green, and blue half
  as far, so scarlet turns to coral without darkening. The Waddenzee scene sets it to 0.68, read off
  its photo; the Kinderdijk scene leaves it off and its picture is unchanged.
- Two sky settings in the 3D scenes, on the Sky tab: "Wispiness" (0 keeps banks of cloud, 1 draws
  them out into long thin streaks) and "Fewer clouds toward the horizon". The Waddenzee scene sets
  them to 0.64 and 0.1; the Kinderdijk scene leaves both at 0 and its picture is unchanged.

### Changed

- In the 3D scenes' settings panel (`?debug`), a color opens straight on three sliders, hue,
  saturation and brightness, standing at the color as it is, under its row. Before, it opened the
  browser's own color picker, which on a phone starts on a grid of swatches. Opening the sliders
  changes nothing until one is moved.

## [0.76.1] - 2026-12-28

### Changed

- Ultra works the Kinderdijk scene's clouds out every second frame, as High already does (Medium:
  every fourth). The frames in between keep the last result, and the next one covers the time since.
  On a phone (Adreno 740) the speed test put the clouds at 7.3 of Ultra's 30.6 ms a frame, and this at
  3.1 ms less.

## [0.76.0] - 2026-12-27

### Added

- The Android wallpaper shows its last picture while it loads, where it showed the photo, an empty sky
  and then a flock growing from 250 birds. It keeps a picture each time it goes out of view, and lays it
  over the page after a long absence, a restart of the phone, or a change of battery saver or heat. The
  page starts under it with the whole flock, flies it for three seconds, and the picture then fades out
  over a second. The first load with new settings has no picture yet and looks as it did.

## [0.75.0] - 2026-12-27

### Added

- A speed test for a device, in the `?debug` panel beside Profile: what each part of a frame costs
  there, the birds' and the Kinderdijk 3D scene's. It times the whole frame and then the same frame
  with one part left out, or made another way, at a time: the flight, the sort, the wing poses, the
  birds' drawing, shape, trail, blur and shadows, their image in the scene's water, the scene's
  plants, mills, ground, water, clouds, glare, edge smoothing and drawing size, and half the flock.
  The SPEED TEST row lists milliseconds a frame for each and the change against the whole frame, and
  Copy picks it up. The numbers are not held to the screen's refresh rate, so parts can be told apart
  on a phone that has frames to spare. A phone slows down under a sustained load, so the test runs
  flat out until its speed has settled before it times anything, and times the whole frame again
  beside every part. `?speedtest` with `?debug` runs it once the flock is flying.

### Fixed

- The motion trail on High and Ultra drew a ghost for every bird the device could ever fly, 40,000
  on a phone, whatever the flock: all but the flock's own were worked out and thrown away, a third of
  a phone's frame on High with 1,900 birds (found by the speed test). It draws as many as there are
  birds drawn. The picture is the same to the last bit.

## [0.74.1] - 2026-12-27

### Changed

- Kinderdijk is the default scene, and the first in the settings' list, above Waddenzee. A load that
  names no scene opens on it: a first visit, and a wallpaper whose address has no `scene`, on another
  site's page as well, which then draws the 3D scene where the device has room for it. A scene picked in
  the settings is still kept, and so is `?scene=waddenzee`.

### Fixed

- The copy button for a wallpaper's address puts the scene on screen in it. A scene picked in the
  settings was left out, and the wallpaper opened on the default one.

## [0.74.0] - 2026-12-26

### Changed

- The Kinderdijk 3D scene is ready sooner, as a wallpaper and on the page, with the same picture to
  the last bit. The scene starts to load and build in the first moment of the start, beside the page's own
  shaders, where it waited for them. Its shaders are all started at once, each as soon as its part of
  the scene exists, in the variant the first frame needs: fourteen of the largest used to be built twice,
  the first time for nothing, and most of the rest one after the other in the first frame. The shape
  of the land, asked for some hundred thousand times, costs less than half of what it did. On a software
  renderer the scene is built after 5 s where it took 9, and the page is live after 11 s where it took 15.
- A wallpaper whose address names a quality never calibrates: it starts with that quality, and with the
  flock it names or the screen's own. The Android wallpaper names both and did not calibrate before
  either. Battery saver and heat still cost it one quality and part of the flock.

## [0.73.0] - 2026-12-26

### Changed

- Wallpapers draw the Kinderdijk 3D scene, on Medium, High and Ultra as the page does, where they
  kept the photo on every quality: the Android live wallpaper, and a wallpaper on the web, whether a
  page of its own or inside another site's page. One whose address names no quality and flock times
  itself with the scene drawn, and stays on the photo where the device has no room for it. In battery
  saver, or when the phone runs hot, the live wallpaper drops one quality as before, so one set on
  Medium shows the photo then. TVs keep the photo.

## [0.72.0] - 2026-12-26

### Added

- Cloth sails on the mills of the Kinderdijk 3D scene. Each blade carries an off-white sail from
  beside its stock to just inside the outer lath, with a hooked end near the axle, the way a
  miller sets it; the stock and the ends of the lattice stay bare. The sunset behind a sail shines
  through its cloth, the lattice shows as shadow in it, and a blade that passes in front of the
  mill goes dark, because the mill then stands between it and the sky.
- Two settings on the 3D scene panel's windmills tab: "Sail brightness" (`mills.sailBrightness`,
  0 to 2, 0.5 as built), how bright the cloth itself is, and "Light through the sails"
  (`mills.sailLight`, 0 to 3, 0.3 as built), how strongly the sunset shines through it.

### Changed

- A blade's lattice and sail are one flat rectangle with an image on it, where the laths and cross
  bars were modeled one by one. The image is drawn when the scene is built, so there is nothing
  more to download. The half-furled cloth on the near mill and the torn strips on the second are
  gone with the modeled lattice.

## [0.71.0] - 2026-12-25

### Changed

- One engine. All of Starlings moved from three.js r128 to r188, the release the Kinderdijk 3D
  scene was written on, and the scene now runs on the page's own three.js and its own renderer.
  Before, the page carried two copies of three.js that took turns on one WebGL context and passed
  pictures across as raw handles. The flight is untouched: on the same starting flock the new
  build's flock state is identical to the old one's, bit for bit, on every tier.
- The engine is one file, `vendor/three.r188.js` (765 KB, 194 KB zipped), packed from the `three`
  dev dependency by `npm run build:three`. It replaces `three.min.js`, `Reflector.js` and
  `GPUComputationRenderer.js`, and `npm run vendor`, which downloaded them, is gone. The 3D
  scene's script no longer holds a three.js of its own: 341 KB where it was 1.1 MB. Together the
  two scripts are about 150 KB less to download than the three were.
- One scene graph. With the 3D backdrop on, the flock, its trail, the floating artwork and the
  cameras that draw them are a node of the 3D scene's own tree, placed in the scene's world, where
  they were a separate tree that only shared the scene's depth and light. The picture is the same,
  pixel for pixel, on Medium, High and Ultra, and so is the page over a photo.
- Depth buffers of the bird, reflection and shadow passes are 24 bits where they were 16 (r188's
  default). It is the one difference in the picture: where two birds overlap closely, a few
  pixels differ by a few shades.
- The page needs WebGL 2 (r188 dropped WebGL 1). Every device the flock simulation could run on
  already had it.
- The iOS app loads the engine from `https://starlingsart.com/vendor/three.r188.js`, since
  three.js no longer publishes a script that defines a global `THREE` for a CDN to serve.

### Fixed

- Birds in the 3D scene looked see-through against bright clouds. Two things did it. On Medium
  and High the birds were laid into the scene's picture at its softer size (90 and 95% of the
  canvas) and enlarged with it; they now go in at the canvas's own size, as over the photo. And
  the scene's lens glare was laid over the birds, which lifted dark birds in front of bright
  clouds; it now veils the scene only, and a bird keeps the color it has over the photo, with its
  own glow looking into the sun back on.

## [0.70.0] - 2026-12-23

### Added

- Kinderdijk as a real 3D scene. On Medium, High and Ultra the Kinderdijk photo is replaced by a
  live 3D scene of the same view, at its own low, medium and high levels: moving clouds, turning
  sails, swaying reeds and real water. Low keeps the photo, and so does Waddenzee on every tier.
  The scene is built behind the loading bar, before the flock appears. Its camera follows the
  photo's framing, so the flock is where it was, and the birds fly exactly as before.
- The device probe times each tier with its 3D scene drawn, so the tier and the flock it settles
  on are what the device flies with the scene. A scene with a 3D backdrop keeps a probe result of
  its own, apart from the photo scenes.
- With the 3D scene on, the flock flies in the scene, not over a picture of it. Each bird is
  tested against the scene's depth, so it passes behind the near mill, its sails, the trees and
  the reeds, and in front of the mills farther off. The scene's `meters` in `SCENES` places the
  flock among them.
- One light and one set of effects for both: the scene's sun, sky light and haze light the birds,
  and the scene's lens glare, tone curve, vignette and grain run once, over the scene and the
  flock together. The birds keep the colors they have over the photo. The water plane, its
  reflection, the photo's sky mask and the birds' glow are switched off meanwhile, and the flock
  is mirrored in the scene's own water.
- One clock for both: the speed setting slows the scene's mills, reeds, clouds and ripples with
  the birds, and pause stops them.
- The bird zoom panel and the floating artwork work in the 3D scene.
- One quality setting decides the flock and the 3D scene together. The birds and the scene share
  the tier's edge smoothing and backdrop softness, and the canvas takes the 3D level's picture
  size, so the flock is as sharp as the scene behind it.
- `?debug` has a third button while the 3D scene is on: the scene's own settings panel, with tabs
  for sky, light, water, land, plants, mills, camera and quality. Moving the scene's camera or sun
  there moves the flock's with it.
- `?scene3d=0` keeps the photo; `?scene3d=low|medium|high` picks the level whatever the tier. `npm run build:scene3d`
  packs the scene (`scene3d/kinderdijk/src`) into `assets/scene3d/kinderdijk3d.js`.

### Changed

- The Android app and the site carry the 3D scene's script and textures, about 4 MB more. The
  3D scene is off in the live wallpaper, on TV and in the iOS app.

## [0.69.0] - 2026-12-16

### Changed

- The speed slider is now a row of four settings in the quality row's style: pause, 0.1x, 0.5x
  and 1x, the one in force at full opacity and the others dimmed. The slider's 1.5x top speed is
  gone. A `speed=` value in a link snaps to the nearest moving setting.

### Added

- Pause (0x): the flock holds still, wingbeat and motion blur included, while the page keeps
  drawing it, so the scene, quality and bird count still respond. Links and wallpapers made while
  paused open at the last moving speed instead.

## [0.68.8] - 2026-12-16

### Changed

- The pretty flock now scales with the device pixel ratio once instead of squared (physical
  pixels), so a dense screen no longer inflates the bird count (about ninefold on a dpr 3 phone,
  fourfold on a Retina monitor). Screens at dpr 1 are unchanged.
- Lowered the mobile `MAX_BIRDS` cap from 65,536 to 32,768.

## [0.68.7] - 2026-12-13

### Changed

- Retuned the flock in `starlings_gpu.html`: It had become more chaotic again, so I increased 
  `SEPARATION_WINGSPANS` 3.0 to 3.5, `COHESION_WINGSPANS` 30 back to 40 and reduced 
  `ALIGNMENT_WINGSPANS` slightly from 16 to 14.
  
## [0.68.6] - 2026-12-12

### Changed

- Retuned the flock in `starlings_gpu.html`: `VERTICAL_DRAG_UP` 0.040 to 0.025 and 
  `VERTICAL_DRAG_DOWN` 0.004 to 0.010 to keep the flock a bit flatter without causing as many
  scattering collisions.
  
## [0.68.5] - 2026-12-11

### Changed

- Retuned the flock in `starlings_gpu.html`: `SEPARATION_WINGSPANS` 4.0 to 3.0,
  `COHESION_WINGSPANS` 40 to 30, and `VERTICAL_DRAG_UP` 0.010 to 0.040 to flatten the flock.
  The count tuning now widens spacing more at large flocks (`COUNT_TUNING_SPACING_AT_MAX` 1.2
  to 2.0), lowers turbulence (`COUNT_TUNING_TURBULENCE_AT_ONE` 1.0 to 0.6, `_AT_MAX` 1.5 to
  1.0), and no longer changes flock speed with bird count (`COUNT_TUNING_SPEED_*` both 1.0).
- Rewrote the remaining site text in Eric's voice: the page title, meta and social
  descriptions, search FAQ text, the info dialog opening, and the privacy policy. The site now
  mentions the Waddenzee scene next to Kinderdijk, and uses US spelling ("neighbor").

## [0.68.4] - 2026-12-11

### Changed

- Rewrote `README.md` and the site's "How does this simulation work?" dialog (`#about-modal` in
  `starlings_gpu.html`) in Eric's own voice: plain US English, no em dashes or emojis. The opening
  murmuration prose in both is unchanged. The phone warning in the info dialog
  (`#info-mobile-warning`) got the same treatment.

## [0.68.3] - 2026-12-11

### Fixed

- `npm run build:android` now stops unless the current branch is `main`
  (`scripts/version.js --release`). A release built from `dev` got a lower `versionCode` than
  one already in the Play Console, because `dev` is squash-merged and has fewer commits than
  `main`, and Play rejected it.

## [0.68.2] - 2026-12-11

### Fixed

- The "set as live wallpaper" button is back in the Android app. Since the Expo SDK 58 upgrade
  (0.66.0) the generated `MainApplication.kt` has a new shape, and the `withLiveWallpaper` plugin
  no longer found the line it registers the `LiveWallpaper` module after. It skipped the
  registration without a word, so the app built and ran without the module and never showed the
  button. The plugin now knows both shapes, and stops the prebuild if it finds neither.

## [0.68.0] - 2026-12-10

### Changed

- Birds no longer fly through straight up or straight down. The pitch command fades out between
  45 and 62 degrees for the part that steepens the flight path, and a bird that has to reverse
  turns instead of looping (`PITCH_SOFT_DEG`, `PITCH_MAX_DEG`).
- The upstroke folds and opens smoothly. The fold's window in stroke phase was `pow(cos, 0.6)`,
  which starts and ends with an infinite slope, so the hand whipped back at the bottom of the
  stroke and forward again at the top (`FLAP_FLEX_HOLD`, `FLAP_FLEX_HALF`).
- Less of the upstroke fold is backward sweep and more is droop at the wrist: hand sweep 50 to 34
  degrees, arm sweep 18 to 10, wrist droop 40 to 52, with the span ratio held at 0.41. Seen from
  the side the wingtip's loop is 0.36 as wide as it is tall, down from 0.48 to 0.53; measured
  birds are 0.32 to 0.56.
- Whether a bird is flapping is now eased over 0.2 s, about two wingbeats, so a beat grows and
  dies away. The flap decision moved into one GLSL function shared by the velocity and pose
  shaders (`flapDrive`), and `velocity.w` carries the eased value in place of the calm field.

### Fixed

- Birds snapping to a new attitude in one frame, most visibly when chased. A bird crossing the
  vertical was drawn rolled 180 degrees on the far side. Measured over every physics step, the
  largest single-step rotation fell from 180 to 24 degrees, and steps faster than 600 degrees a
  second from 0.39 to 0.03 per bird per second when chased.
- Wings stopping dead or bursting into a full beat. Beat-depth swings of more than half within
  0.1 s fell from 0.34 per bird per second to none.

## [0.67.0] - 2026-12-10

### Changed

- Bank reversals are now torque-limited. A bird rolling from one side straight over to the other
  takes about 1.4x as long as a roll-in from level and peaks at about 1.4x its roll rate, as a
  fixed roll acceleration predicts. Before, a reversal snapped over at twice the roll rate of any
  other bank (`BANK_REVERSAL_TORQUE`).

### Fixed

- Wings no longer snap between flapping and a full glide. The glide used a raw one-bit "barely
  steering" flag that flipped several times a second; it is now a field eased over 0.2 s like the
  flare.
- The wing pose's ease no longer speeds up in slow motion. It moved at least one level per physics
  step, so at 0.1x it ran about twice as fast as intended and followed step-to-step noise.
  Measured at 0.1x, beat-depth swings of more than half within 0.1 s fell from 2.4 to 0.4 per
  bird per second of flight, level with 1.0x (0.6 to 0.3).
- The speed slider now slows every part of the flight evenly. The per-step turn limit and the
  small velocity jitter were set per physics step, not per unit of sim time, so a slowed flock
  could turn tighter than the same flock at full speed. No change at 1.0x.

## [0.66.0] - 2026-12-10

### Changed

- Upgraded Expo from SDK 52 to SDK 58, with React Native 0.88.2, React 19.3 and
  `react-native-webview` 14.0.1. Android now compiles against API 37 with Kotlin 2.2.0
  (`app.json`); the target API level stays 36. The debug APK script bundles JavaScript with
  `npx expo export:embed` in place of `npx react-native bundle`.
- Adjusted the app code to the new APIs: `htmlSource.ios.ts` imports `expo-file-system/legacy`,
  `App.tsx` drops the `StatusBar` props React Native removed, and `LiveWallpaperModule.kt` reads
  the current activity from `reactContext`.

### Fixed

- `npm audit` now reports 0 vulnerabilities (61 before). Besides the upgrade, `overrides` in
  `package.json` pin `postcss`, `@xmldom/xmldom`, `glob` and `minimatch` to patched versions.
  `@react-native-community/cli` is removed from `devDependencies` because no script uses it.
  None of these packages are part of the website.

## [0.65.6] - 2026-12-10

### Fixed

- The local preview server (`scripts/serve-web.js`, used by `npm run web`) no longer serves files
  outside `dist/`. An encoded `../` in the URL could read any file on the computer, and the server
  answered other devices on the network. It now serves only files inside `dist/` and listens on
  `localhost` only.

## [0.65.5] - 2026-12-03

### Fixed

- A lost GPU context no longer leaves the photo with no birds. On a Google TV Streamer the flock
  flew for a few seconds, the screen blinked white and only the backdrop was left: the driver had
  dropped the WebGL context and the browser did not hand it back. A context not restored within
  6 seconds now reloads the page; if the browser refuses WebGL right after a loss, the page asks
  again after 5, 15, 30, 60 and 60 seconds.
- A device that keeps losing its context steps down instead of looping: each loss within two
  minutes of the last takes a tier off the top, down to Low, and after five in a row the reloads
  stop. The cap stays until the reset button; the count starts again once a flock has flown for a
  minute.

- The flock stops growing as soon as the frame rate is under 30: one half-second window of the
  governor's own reading (the trimmed mean) brings the cap down to the birds already flying. The
  governor's floor follows the peak it measured, so a device that never drew faster than 20 fps
  kept adding birds until it fell to 14.
- A device that lost its context while the flock was growing starts its next flocks capped at 75%
  of the count it had reached, and never under the 250 a flock starts with, until the bird count
  is moved by hand.

### Changed

- The device probe climbs instead of stepping down. A first run opens on Low and times each tier
  in turn, up to the platform's default; it stops at the first tier that only just fits (over 95%
  of the frame budget), which it keeps, or that does not fit, which sends it back to the tier
  below. Nothing heavier is tried after either. Before, a first run started on the platform's
  default tier, the heaviest frame the page draws, and stepped down. A capable device now times up
  to four tiers on its first run where it timed one, so that run's loading bar is longer. Every
  device decides again (probe version 9).
- A context lost while the probe is timing a tier takes that tier off the top at once.
- The other tiers' flight shaders are no longer compiled in the background on a TV, nor on a
  device that lost its context during one of those compiles. They began 3 seconds after the flock
  went live, which is about when the Streamer lost its context. A first tier switch there compiles
  its shader at the switch.
- Every lost context is logged to the console (logcat, on Android) with what was running: the
  start-up step, the probe, a tier switch, a background compile or plain flight, with the tier,
  the bird count and the seconds since the flock went live. `?debug` shows the last one.

## [0.65.4] - 2026-12-01

### Fixed

- The Android app no longer ships about 5 MB of files left over from earlier builds: an older
  3.8 MB copy of the Kinderdijk photo, a background photo the app no longer has, two scripts the
  page no longer loads, and an old copy of the page. `npm run prebuild:android` now runs
  `expo prebuild --clean`, so the generated `android/` folder is rebuilt from scratch every time.
  Before, the `withLiveWallpaper` plugin and React Native's bundle step only added files there and
  never removed any.

## [0.65.3] - 2026-12-01

Tools for measuring on a device, from a check of 0.65.0 on a phone. Nothing a visitor sees changes.

The check: on a Galaxy S23+ (120 Hz, Adreno 740) 0.65.0 was reported as flying more birds but less
smoothly. With the frame drawn as 0.64.0 drew it and as 0.65.0 does, side by side at 18,000 birds,
the two looked the same and profiled the same, apart from the two passes 0.65.0 made cheaper. What
was seen is a larger flock at the device's limit: after half an hour of flying, the phone drew 52
frames a second at 18,000 birds and 45 at 21,500, with one frame in seven and one in three taking
twice as long, while the FPS readout said 60 to 65 and 51 to 59. On a fresh start hours later it
drew the 18,000 smoothly.

### Added

- A PACING row in `?debug` (`starlingsDebug.pacing`): the last whole ten seconds by the frames' own
  stamps. Frames a second as drawn, the usual time between two, the share that took a quarter longer
  or shorter, the longest, the physics steps a frame carried, and what the governor is holding.
- A Profile button in the `?debug` panel: it times every pass of the frame on the device and writes
  a PROFILE row, which Copy picks up, so a phone can report without a console.
- `?instant=1`: a start goes live with the whole flock, for measuring.

### Fixed

- `starlingsDebug.profile()` times the water's reflection. On Medium and up that pass went untimed,
  with an error in the console for every frame: its target is not RGBA, and three would not read it
  back. The profiler reads its pixel through GL itself.

## [0.65.2] - 2026-12-01

Under `?debug`, what a scene is tuned against can be drawn over the photo from a checkbox, and neither
debug panel runs off the bottom of the screen. Nothing a visitor sees changes.

### Added

- The scene tuning panel in `starlings_gpu.html` opens on a **Wireframes** section, shut until it is
  clicked, with a checkbox each for the water plane, the flight box, the sun, the flock's two targets
  and the turbulence field (`WIREFRAMES`, `updateWireframes`). Each is drawn from the values in force,
  so the water grid follows the Water sliders as they move and the flight box follows the window.
  They are drawn under the birds and kept out of the water's reflection. From the console:
  `starlingsDebug.wireframes` and `starlingsDebug.setWireframe('water', true)`.
- The flight box wireframe draws the box the flight shader holds the flock in. Checked against the
  flock itself in three runs: 99.8% of the birds were inside it in one and all of them in the others.

### Changed

- Both scenes are retuned in `?debug` (`SCENES`). Waddenzee's water plane sits lower and steeper and
  starts nearer (y -300 from -120, tilt 43.3 degrees from 16, z 0 from 500, length 855 from 930).
  Kinderdijk's sits lower and steeper too (y -47 from -26, tilt 19.6 degrees from 11, opacity 0.86
  from 1), and its reflection's yellow and brightness edges end sooner (0.49 and 0.505, from 0.8).
- The tuning panel's Water sliders reach further: y from -300 to 100 (was -120 to 40), z from -1000
  to 1000 (was -500 to 500) and tilt from 0 to 80 (was -10 to 40).
- The water, sun, target and turbulence wireframes were constants to edit and reload for
  (`DEBUG_WATER`, `DEBUG_SUN`, `DEBUG_TARGETS`, `DEBUG_TURBULENCE_BALL`). The constants now only choose
  which checkboxes start ticked. The water wireframe is drawn from the scene's values where it was the
  reflector's outline, so it is a grid, and it shows on Low, which has no water.

### Fixed

- Both `?debug` panels stop short of the bottom of the window and scroll inside it
  (`fitDebugPanels`). The readout panel had no height limit and could not be scrolled, so on a phone
  its last rows were off the screen; the tuning panel's limit was measured against a viewport height
  that ignores a phone browser's toolbar.

## [0.65.0] - 2026-11-30

A frame costs less on a device with no GPU, and nothing a visitor sees changes: under one seed the
flock flies the same to the bit, and the picture differs by at most 2/255 on under 1% of pixels.
Every number below is from software GL (SwiftShader, 4 cores), which is what a browser draws with
when a computer has no GPU it can use.

### Changed

- The bird blur in `starlings_gpu.html` is one pass of four texture fetches (`blurOnePassFS`) where
  it was two passes of nine, wherever the two give the same result: a bird buffer up to 1,800 pixels
  tall, so every tier on a 1080p screen. There the nine taps sit within a texel of the centre and add
  up to a 3 x 3 kernel, which four bilinear fetches reproduce. A larger buffer runs the two passes as
  before. At 1920x1080 on Low: 100 ms of blur a frame, now 23 ms.
- The pass that tells followers where a distracted bird is draws plain points (`distractEnsureState`).
  It drew one instance per bird, and a software renderer draws instances one at a time: 35 ms a
  physics step at 250 birds, now 1.1 ms. A slow frame carries seven physics steps, so this pass alone
  was 244 ms of a 514 ms frame.
- A flock under 2,000 birds is drawn and simulated over fewer spare instances (`instanceStep`): 1,000
  at 250 birds, where it was 3,000. The bird pass at that count: 54 ms, now 31 ms.
- The canvas is multisampled only where the bird inspection can run, so not on a TV and not in the
  wallpaper. Everything but the inspection marker reaches the canvas as a full-screen quad, which
  more samples cannot improve. The composite at 1920x1080: 49 ms, 33 ms without them.
- On its first visit, a software renderer (SwiftShader, WARP, llvmpipe) starts on Low instead of
  timing Ultra, High and Medium first (`softwareRenderer`, in `runDeviceProbe`). At 1920x1080 the
  probe took 4 min 44 s behind the loading bar; it takes 12 seconds.
- Every device times itself again on its next visit (`DEVICE_PROBE_VERSION` is 8): a tier or a flock
  cap stored before this version was sized against the costlier frame.
- Together, at 1920x1080 on Low: 250 birds fly at 6.1 fps (was 1.9) and 2,000 birds at 3.7 fps (was
  1.3). On a canvas the size of an Android TV's (960x540), 250 birds fly at 13.9 fps (was 3.0).

### Added

- `starlingsDebug.profile()`: what each pass of a frame costs on the device it runs on, as a table.
  From a DevTools console: `console.table((await starlingsDebug.profile()).passes)`.
- `tools/flock-metrics/passes.mjs` prints that table for a page running in real time on a software
  renderer. `boot.mjs` takes `realClock` and `harness: false` for it.

### Fixed

- The device probe's frames draw the bird blur at the radius of the tier being timed. The radius was
  set by the physics step, which the probe's frames do not run, so they drew with the one the page
  loaded with.
- `tools/flock-metrics/probe.mjs` models a software renderer as one: it goes straight to Low. The
  scenario table in the tool's README is refreshed for the current flock sizes.

## [0.64.0] - 2026-11-29

A cleanup: code that was switched off or never ran is gone from `starlings_gpu.html`. Nothing a
visitor sees changes. Every removed path was multiplied by zero or unreachable; the flock measured
the same before and after under one seed (`tools/flock-metrics/run.mjs`).

### Removed

- Wind gusts (`ENABLE_WIND`, off) and their debug overlay (`DEBUG_WIND`).
- 2D birds (`uIs2D`), which nothing could switch on.
- The summed neighbour model that the blend replaced (`UNIFIED_NEIGHBOR_BLEND`), with the knobs only
  it read: `SEPARATION_ANISOTROPY`, `SEPARATION_NORMALIZE`, `SEPARATION_REFERENCE_NEIGHBORS`,
  `ALIGNMENT_DEV`, `STRAGGLER_DIST_SQ`, `STRAGGLER_FORCE`, and the `NEIGHBOR_TOPOLOGICAL` switch (the
  relative falloff stays, always on). `SEPARATION_WEIGHT` and `COHESION_WEIGHT_BASE` stay: the blend
  reads them as ratios.
- The multi-scale neighbour window (`WINDOW_MULTISCALE`) and the random probe count
  (`NEIGHBOR_RANDOM_PROBES`), both measured worse than the contiguous window.
- The cold start grown from one bird (`START_AS_FLOCK = false`, `START_TUNED_AS_TARGET = false`), with
  the whole-flock fade it used (`uGlobalFade`) and `coldstart.mjs --old`, which measured it.
- Per-bird mass (`BIRD_MASS_SPREAD`), the targets' flip cross-fade (`TARGET_FLIP_FADE`) and depth
  wander (`TARGET_ORBIT_Z_WANDER`), and the `TURB_BOX_RELATIVE_X` switch (box-relative stays).
- Variables nothing read: `BOUNDARY_Y`, `_scratchVec3_2`, `dynamicBirdSize`.
- `backup.html`, an old copy of the page that nothing used, and the `expo-status-bar` dependency,
  which nothing imported.

What was measured about the removed experiments is kept in `TODO.md`, under "Considered and
rejected".

### Fixed

- `tools/flock-metrics` runs again. Two of its patches no longer matched the page: the wallpaper's
  frame-rate cap, since 0.59.0 changed that code, and the frame-rate governor's trim.

## [0.63.5] - 2026-11-29

### Changed

- Speed slider in `starlings_gpu.html` now goes down to 0.1x (was 0.5x); the top stays at 1.5x.
  `?speed=` accepts the same range.
- The reaction-history texture (`DISTRACT_HISTORY`) may grow to 256 rows (was 64), so the turn
  front still spreads at the right pace at the slowest speed.

## [0.63.4] - 2026-11-24

### Changed

- Waddenzee scene in `starlings_gpu.html` (`SCENES.waddenzee`), tuned in `?debug` on 0.63.3 build
  443: water plane is 2510 wide and 930 long, at y -120 and z 500, tilted 16 degrees (was 2500 x
  530, y -70, z 0, tilt 20), with opacity 0.7 (was 1.0). Reflection blur is 2 x 30 samples (was
  3 x 24).

## [0.63.3] - 2026-11-24

### Changed

- Flocking constants in `starlings_gpu.html` tuned for less turbulence and more alignment (commit
  `198ce88`, live since the promotion in pull request 82):
  - `ALIGNMENT_WINGSPANS`, the distance out to which a bird matches its neighbours' heading, is
    16.0 (was 10.0).
  - `TURBULENCE_Y_WEIGHT`, the vertical turbulence, is 0.003 (was 0.004).
  - `COUNT_TUNING_SPACING_AT_MAX`, the multiplier on the spacing radius at `MAX_BIRDS`, is 1.20
    (was 1.00), and `COUNT_TUNING_COHESION_AT_MAX`, the multiplier on cohesion at `MAX_BIRDS`, is
    0.40 (was 0.50).
  - `PRETTY_NUMBER`, the bird count that Pretty Mode aims for at large resolutions, is 12000 (was
    16000).

## [0.63.2] - 2026-11-24

### Changed

- The wingbeat and the flare now count gravity along the flight path. The velocity shader of
  `starlings_gpu.html` adds gravity's share to the commanded speed change before it eases the
  signed field that the pose shader reads, so that field is now `flare` (the wings must hold the
  bird back) or `push` (the wings must drive it forward). A climb adds to the push and a dive
  takes from it. A dive adds to the flare of a bird that is slow and not commanding thrust, or in
  proportion to its braking; a climb takes from the flare. A fast bird that is not braking takes
  the folded dive pose instead of flaring. This is mechanics, not a measured result
  (`docs/WING_MORPHING.md`, "The beat"). New constants: `FLAP_EFFORT_FULL` (0.5) and
  `FLAP_CLIMB_FULL_SIN` (0.34, the 20 degree climb that the removed `climbDemand` used).
- A bird whose wings must push always flaps (`powered` overrides the pauses of the burst cycle),
  and its beat gets deeper with the push instead of going to full depth at once.
- A steep dive is flown with the wings held still. The new relief term `steepRelief` in the pose
  shader fades the beat of every bird between `FLAP_DIVE_FADE_SIN` (new, 0.259, which is 15
  degrees) and `FLAP_DIVE_STOP_SIN` (new, 0.5, which is 30 degrees). Before, a bird that
  commanded thrust kept flapping at any dive angle. Only a flaring bird flaps past 30 degrees, and
  a flare now cancels the relief fully by half flare. No source gives an angle at which a bird
  stops flapping; 15 and 30 degrees are chosen figures.
- Measured at 4,000 birds, one run for each group of birds, grouped by what the bird commands at
  that instant (the pose follows with a 0.2 second ease, so the groups overlap). "Slower" and
  "fast" are below and above 0.85 of the speed band:
  - Commanding thrust: beat depth 0.90 to 0.91 in a climb steeper than 20 degrees, 0.87 to 0.92
    level, 0.68 to 0.73 in an 8 to 15 degree dive, 0.42 to 0.45 at 15 to 30 degrees, and past 30
    degrees 0.07 for fast birds and 0.17 for slower ones.
  - Commanding nothing, slower: flare 0.07, 0.11, 0.19 and 0.33 in dives of 2 to 8, 8 to 15, 15 to
    30 and more than 30 degrees, with a beat depth of 0.39 past 30 degrees. Fast: flare 0.12 and
    beat depth 0.12 past 30 degrees.
  - Braking hard, slower: flare 0.18 level, 0.61 past 30 degrees and 0.02 in a climb steeper than
    20 degrees; beat depth 0.76 level, 0.60 at 15 to 30 degrees and 0.70 past 30 degrees. Fast:
    flare 0.11 level and 0.37 past 30 degrees; beat depth 0.91 level and 0.49 past 30 degrees, so
    for fast birds the beat still gets shallower as the dive steepens.
  - In a climb steeper than 20 degrees, slower birds beat at 0.73 when braking hard, 0.87 when
    commanding nothing and 0.90 when commanding thrust.
- Across two runs before and two after: mean flare 0.047 to 0.055 (was 0.049 to 0.054), 1.9 to
  2.3% of bird-samples at least half flared (was 0.8 to 1.4%), 4.8 to 7.1% at least half folded
  (was 4.4 to 6.3%). The flare changes by more than 0.25 within 0.1 seconds in 4.6 to 5.6% of
  bird-samples (was 3.9 to 5.2%), and the beat depth in 18.3 to 19.7% (was 16.2%).
- `EFFORT_FLAP_GAIN` is 1.0 (was 0.8).
- `PRETTY_NUMBER`, the bird count that Pretty Mode aims for at large resolutions, is 16000 (was
  22000).

### Added

- Ten papers found while checking how birds flap in descents in `ref/REFERENCES.md`, and what was read
  of Berg & Biewener 2008 and Tobalske & Dial 1996 is recorded in their entries.

## [0.63.1] - 2026-11-24

### Changed

- The soft containment bowl turns a bird that is flying toward the edge of the flight box without
  braking it. `softSteer` in the velocity shader of `starlings_gpu.html` now passes `steerToward` a
  speed with no backward part, and the backward part that the unequal `BOUNDARY_SOFT_WEIGHT_X/Y/Z`
  put back is removed, so the whole `MAX_FORCE` budget goes to the turn. Before, the force on a bird
  heading outward was mostly braking (97% at 150 degrees off the inward direction). The exponential
  force outside the box still brakes.
- Measured at 4,000 birds, a bird reversing at the bowl keeps 73 to 75% of its airspeed at its
  slowest point (was 53 to 63%). The peak turn rate is unchanged at about 295 degrees per second on
  screen. 0.10 to 0.15% of bird-samples are outside the flight box (was 0.01 to 0.03%), up to 54
  units deep (was 30).
- The folded, swept-back wing pose shows only in an unpowered descent. `wFold` in the pose shader
  of `starlings_gpu.html` is multiplied by `unpoweredDescent`: zero in level or climbing flight, and
  scaled by `1 - isFlapping` in a descent. Before, every fast bird folded its wings while beating
  at full depth. Measured, bird-samples at least half folded fell from 44% to 3% at 4,000 birds and
  from 60% to 4% at 12,000 birds, and every folded bird is descending. The sources are in guardrail
  4 of `docs/WING_MORPHING.md`. `tools/lib/pose-model.js` mirrors the rule.

- The wingbeat, the burst-and-pause cycle and the glide-turn lottery follow the speed slider. The
  wings read a new `birdClock` in `starlings_gpu.html` that runs at the simulation clock's rate and
  advances once per rendered frame. Before, they read the real clock and ignored the slider.
- `FLAP_RATE_HZ` is `4.0 * 1.0` (was `4.0 * 0.7`). With the new clock the nominal beat is
  `FLAP_RATE_HZ` × `TIME_SCALE`: 6.8 beats per second at the default speed (was 5.6), 3.4 with the
  slider at 0.5 and 10.2 at 1.5.

### Added

- Ten papers on turning and wing posture in `ref/REFERENCES.md`, each marked with how much of it
  was read.

## [0.63.0] - 2026-11-23

### Changed

- The info modal's Android block is one line: an invitation to join the testers through the Starlings Art
  Google Group and download the app from there, in place of the "Available to test" promo and the
  `android@starlingsart.com` email. The phone icon stays.
- Base wingbeat rate is 70% of its old value (`FLAP_RATE_HZ` is `4.0 * 0.7`), with the multiplier left
  explicit so the unscaled rate stays readable.

## [0.62.0] - 2026-10-21

### Changed

- Waddenzee is the default scene, and the first in the settings' list, above Kinderdijk. A load opens on
  it unless the address names a scene or the device has picked one, so a device that picked Kinderdijk
  keeps it. Its thumbnail is the first paint, and without JavaScript the page shows its photo.
- An Android live wallpaper set before scenes existed stays on Kinderdijk, the scene it was set with,
  rather than following the new default.

## [0.61.0] - 2026-10-18

### Changed

- Picking a scene in the settings switches it on the running page, and the flock flies on. The old scene
  stays up while the new photo downloads, then fades out over the new one, as a quality switch does.
  Until now the page reloaded, and the flock started again.
- A scene's light and masks reach the shaders as uniforms in every build, where only `?debug` had them,
  so a switch compiles nothing but the water reflection, and that only when the scenes' blurs differ.
  The composite has one program for every scene: a scene without a sky mask turns its mask off. Kinderdijk
  draws as it did.
- Waddenzee's water sits lower and steeper, to meet its horizon (height -70 from -26, tilt 20 degrees
  from 11), and its reflection's horizontal blur is 3 samples, from 4.

## [0.60.0] - 2026-10-18

Built on the `shoreline` branch in [#66](https://github.com/elammertsma/Starlings-Art/pull/66),
[#67](https://github.com/elammertsma/Starlings-Art/pull/67) and [#68](https://github.com/elammertsma/Starlings-Art/pull/68).

### Added

- A second backdrop scene, Waddenzee: the Wadden Sea at low tide, still water and wet flats to the
  horizon. The birds fly as they do over Kinderdijk, which stays the default; the water, the reflection's
  mask, and the birds' sun, ambient, glow and fog are its own: its reflection's blur and mask tuned on
  its photo, its light measured on a rocky shore photo it replaced. Nothing stands above its horizon, so it has no sky
  mask, and its final composite reads no photo at all.
- A Scene row at the top of the settings, under a cloud-and-sun icon: Kinderdijk and Waddenzee as a
  list, dimmed and lit as the quality icons are. The choice is kept on the device, and the reset button
  leaves it alone. Picking one reloads the page into it, as the scene is compiled into the shaders.
  `?scene=` names one for a visit. Not in the wallpaper, nor on TV, whose remote cannot reach it.
- Set as Live Wallpaper takes the scene on screen to the Android wallpaper. A wallpaper set before
  scenes existed stays on Kinderdijk.
- The info panel says Waddenzee is there, and the privacy page that the scene choice is kept on the
  device.
- Under `?debug`, a second button beside the debug panel's opens a scene tuning panel: a slider for each
  of the scene's values, applied as they move, Reset, and Copy scene, which copies them as a `SCENES`
  entry. The two panels take turns. From the console, `starlingsDebug.sceneChoice` and
  `starlingsDebug.tuneScene()`. `?debug`'s panel names the scene in a SCENE row.

### Changed

- Everything tuned to the backdrop photo is gathered into one entry per scene (`SCENES`). Kinderdijk's
  shaders compile from byte-identical source.
- The photo starts downloading from the first script in `<head>`, which chooses the scene, instead of a
  static preload: whichever scene it is, one photo downloads.

### Removed

- The water sliders' wiring, for sliders that no longer exist. Its water height disagreed with the page's
  (-10 against -26).

## [0.59.0] - 2026-10-17

### Added

- A button in the settings, above the balance, copies a link that opens this view as a wallpaper:
  `?wallpaper=1` with the quality, the flock and the speed it is flying, and the monogram if it is out,
  for a desktop wallpaper app or another site's background. Web only: the app has its own live
  wallpaper button.
- A wallpaper on the web shows a small `© Eric Lammertsma` in the bottom-right corner, where the info
  icon would be, linking to starlingsart.com. The Android live wallpaper does not.
- `?debug`'s panel shows the lines its Copy button puts first: the build and the time, the address,
  the browser, the screen, and the FPS / Birds readout, which the wallpaper showed nowhere.

### Changed

- A wallpaper draws at its quality's frame rate in whole refreshes of the screen, the nearest number
  of them: High's 60 fps is 72 on a 144 Hz screen (every second refresh), where it was 48 (every
  third), and Medium's 40 is 45 on a 90 Hz screen, where it was 30. The device probe times each tier
  at the rate the wallpaper now draws it, and devices it measured calibrate once more.

### Fixed

- The flock lurching instead of flying evenly, worst in a wallpaper on a fast screen. The flight takes
  68 steps a second, and each frame showed the flock where its last step left it, so on a 144 Hz
  screen the wallpaper's 48 frames a second moved it one step or two by turns. Each bird is now drawn
  where it is when its frame is seen, carried on along its velocity from its last step, and the flock
  moves evenly at any frame rate. The page moves more evenly too: on a 60 Hz screen one frame in eight
  showed two steps, and on a 120 Hz one the flock moved on some frames and not on others.

## [0.58.0] - 2026-10-17

### Added

- The wallpaper measures the device when its URL names neither the tier nor the flock, as a site's
  background does (unleashing.tech's `?wallpaper=1`). It sizes the flock for two thirds of the device
  and leaves a third to the page around it: each frame it flies draws the flock one and a half times,
  and the flock fits if those frames still keep the wallpaper's frame rate. It stores its result apart
  from the page's. Until now the wallpaper flew the platform's default tier and the screen's whole flock
  with no governor.
- A wallpaper inside another site's page draws no faster than 60 fps.
- `?debug`'s BUILD row, and the first line of what its Copy button copies, name the device probe's
  version beside the app's, and the DEVICE row names the build that timed a stored result
  (`stored high 9817 by 0.58.0 build 406`), so a report says which version it tested.

### Changed

- A wallpaper whose URL names no tier opens on High on a desktop too, a tier below the page, and the
  device probe steps it down from there. The Android wallpaper is unchanged: its URL always names
  both.
- The device probe's step down to a lighter tier compiles that tier's flight shader in the background
  first, instead of in one frame.

### Fixed

- The page, and any page with the starlings as its background, locking up for a second or more while
  they start. Where the browser can compile shaders in the background (`KHR_parallel_shader_compile`),
  the start now compiles all of its programs there first, and builds each from the driver's cache. The
  photo is decoded off the main thread before its upload instead of during it.
- The device probe picking a tier below what the device can fly on a page's first load: it timed a
  phone before the GPU had clocked up from idle (Medium on a first load, High on a reload). The first
  count now flies untimed for 1.5 s instead of 0.3 s, read back as it goes so a slow device never falls
  more than a window behind, and the loading bar fills by time through the probe instead of by frames.
- The device probe counting idle GPU time in every window it timed, up to 2 ms a frame at 60 Hz: each
  window is now timed from its first frame instead of from the readback before it. Devices the probe
  measured before calibrate once more.
- The device probe passing over a tier that fits on its way down. It stepped straight to the tier a cost
  model expected to fit, scaled from the one tier it had timed, and it never steps back up, so a single
  slow measurement took it past the right tier: a phone's wallpaper went from High straight to Low, past
  a Medium that fitted. It now steps down a tier at a time and times each, decides nothing during a
  warm-up, and needs two timed windows before it calls a count far over budget.
- A copy of the page the build has not stamped, such as the source file itself, showing a stale
  real-looking version (0.50.0 build 345) in the info panel and on `?debug`. Its placeholder is now
  `Version 0.0.0 build 0`, which `?debug` shows as an unknown build and the probe does not store.

## [0.57.2] - 2026-10-15

### Changed

- The starting flock fades in over 5 seconds instead of 10, counted from when the loading bar has
  gone.

### Fixed

- The starting flock appearing all at once as the loading bar went, instead of fading in. Its fade
  ran on the wall clock, so when the first frames after the bar came late, it could be part or all
  of the way through by the first frame on screen. It now runs on the frames drawn, and starts once
  the bar has finished fading out, counted from the first frame after the flock goes live.

## [0.57.1] - 2026-10-15

### Changed

- A quality level's first switch applies about as fast as later ones. Once the flock is flying, the
  flight shaders of the levels not used yet are built in the background, one at a time, so the first
  tap on Low or Ultra no longer waits seconds for its shader. Frames drawn while one builds cost the
  flock no birds. This needs a browser that compiles shaders in the background
  (`KHR_parallel_shader_compile`); elsewhere the switch builds the shader as before. The water, the
  sun-shadow maps and the motion trail are still built at the first switch into a level that draws
  them.
- Medium checks 30 neighbours per bird instead of 40, so each level now has its own flight shader
  (Low 20, Medium 30, High 40, Ultra 50).
- High caps the pixel ratio at 1.5 instead of 2, and Low runs 10 spatial-sort passes a frame instead
  of 8.
- The bird button's hint says it opens the settings as well as adding birds, and the speed button's
  tooltip reads "Change Speed".
- The About text is in US English and says more about how banking makes a murmuration's flashes,
  and the quality icon is styled like the other buttons, with the tooltip "Change Quality".

## [0.57.0] - 2026-10-15

### Added

- A loading bar from the first paint to the first bird, on every start, not only a device's first
  visit. Every step of the start fills it: the scripts, building each shader, the photo's upload,
  calibration when it runs, and the flock's first frame.
- The balance button measures the device again, behind the loading bar, and puts the quality back
  to the tier it picks, the speed back to normal and the flock back to the screen's pretty count.
  It forgets the quality picked in the settings. The flock fades out and starts again.

### Changed

- The sunset is on screen from the first paint: a blurred thumbnail inlined in the page (552
  bytes), sharpening into the photo as soon as it has downloaded and decoded, instead of black
  until then.
- The flock appears with nothing left to build. The shaders the first frames used to build at once,
  the photo's upload and the spatial sort's first sweep all happen behind the loading bar now, one
  per frame, instead of in a block before anything was painted on a return visit, and in a stall
  as the flock went live. The pass that lets birds follow a distracted neighbour is built there
  too, so the first distraction no longer stalls the flock.
- Quality is a row of four buttons in the settings, above the speed slider, instead of a dropdown
  at the top of the screen. The bird zoom panel moves up into the space it left.
- The speed control's icon is a clock with a turning arrow.

### Fixed

- The bird zoom panel showing a jumble of stretched shapes over the selected bird. Every bird in it
  was motion-blurred by its whole flight speed, which the panel's close lens magnifies many times
  over, and birds near the lens were flung across it. Birds now blur by their motion relative to
  the selected bird, which the panel's camera follows, so it is crisp; birds between it and the
  camera are hidden, and it is drawn over the rest.
- The photo was downloaded twice: WebGL asked for it in another mode from the page's own copy, so
  the browser could not share the download. Both use the same one now.

## [0.56.0] - 2026-10-15

### Changed

- The page no longer loads the Lucide icon library (309 KB of JavaScript that had to run before
  anything else) for its thirteen icons. They are inline SVG now and draw with the page, so about
  a third less JavaScript blocks the first paint. The icons look the same.

## [0.55.0] - 2026-10-15

### Fixed

- Calibration picked a lower quality tier than the device could run: Medium or Low on a phone that
  holds 60 fps at the full flock on High. It read every frame back before drawing the next, so the
  CPU and GPU work the render loop overlaps ran one after the other, and it timed its first frames
  before a phone's GPU had clocked up from idle. It now times frames as the loop runs them, reading
  back only at the end of each eight-frame window, after a short warm-up, and keeps the fastest
  window. Every device calibrates once more.

### Changed

- After calibration the flock starts growing as soon as it appears, while the 250 starting birds
  are still fading in, instead of holding at 250 for ten seconds.
- The frame-rate governor starts at the flock size calibration verified, or at the cap it found,
  instead of at a tenth of the device's maximum. With the change above, a phone reaches its full
  flock about ten seconds sooner.
- Calibration takes about a second on a phone, up from a fraction of one.
- `?debug`'s DEVICE row and the console's calibration line show each timing window.

## [0.54.0] - 2026-10-15

### Changed

- Fewer neighbour checks per bird on High (60 → 40) and Ultra (80 → 50), about a fifth less physics
  work per frame on those tiers. Clumping and spacing measured the same, and how closely birds
  match their neighbours' headings only slightly lower. Low (20) and Medium (40) are unchanged: at
  30 checks Medium's birds matched their neighbours' headings measurably less well.

## [0.53.0] - 2026-10-15

### Fixed

- The flock collapsing into a tight ball at high bird counts on Low. Every tier spent 8 of its
  neighbour checks on random birds from across the flock, which pulled each bird toward the middle
  while it saw no one close enough to keep its distance from. Every check now reads the bird's own
  neighbourhood in the sorted flock. At 20,000 birds on Low, the share of birds overlapping another
  fell from about a third to 3–4%; Medium, High and Ultra clump the same or a little less.

## [0.51.1] - 2026-10-15

### Changed

- The bird slider stops at 250 birds (it used to go down to one), and the frame-rate governor
  sheds birds down to 250 instead of 1,000. Calibration's cap never goes below 250 either.
- While the governor holds a cap, the bird slider still reaches at least 5,000 birds.

### Fixed

- The bird slider's far right stopping just short of the maximum (65,505 birds on a phone instead
  of 65,536).
- `?debug`'s PRECISION row reads its test texture the way the simulation reads the flock
  (`texture2D`), so its low-precision half is a fair comparison.

## [0.51.0] - 2026-10-14

### Added

- Calibration. On its first visit Starlings times a few frames of the device, offscreen at the
  flock the screen asks for, behind a small calibration bar over the sunset photo. If the device
  can't fly that flock smoothly, the quality tier steps down, live, to the highest one that can;
  only when even Low can't does the flock get smaller. The result is remembered, a tier chosen in
  the menu always wins, and `?probe=0` skips it.
- Live quality switching: the menu and the TV remote change tier without a reload, crossfading to
  the new look while the flock flies on.
- `?debug`: a Copy button (every row, with the address, browser and screen, for bug reports) and
  BUILD, GPU, PRECISION and FLOCK rows.
- `tools/flock-metrics/coldstart.mjs` and `probe.mjs`, to measure the cold start and to check
  calibration's decisions against modelled device costs.

### Changed

- Every flock goes live as an organised cluster of 250 birds that fades in, then grows to its full
  count, instead of building up from a single bird. The one-second empty-sky pause is gone.
- The privacy note says the timed flock sizes are stored too.

### Fixed

- On Adreno GPUs (Snapdragon phones), birds vanishing, popping in, blinking and bursting from one
  spot at high counts: textures were read at half precision, which rounded birds' IDs onto each
  other. Every shader now reads textures at full precision.
- The spatial sort duplicating some birds and losing others on GPUs that compile its two key reads
  differently.
- Crowds of birds beating their wings in lockstep, and parked birds thawing as clumps, on GPUs that
  evaluate `sin()` of large arguments at reduced precision.
- The FPS and bird readout disappearing on a phone after a tap on the quality menu.

[0.99.0]: https://github.com/elammertsma/Starlings-Art/pull/164
[0.98.0]: https://github.com/elammertsma/Starlings-Art/pull/162
[0.97.0]: https://github.com/elammertsma/Starlings-Art/pull/160
[0.96.0]: https://github.com/elammertsma/Starlings-Art/pull/158
[0.95.0]: https://github.com/elammertsma/Starlings-Art/pull/157
[0.94.1]: https://github.com/elammertsma/Starlings-Art/pull/156
[0.94.0]: https://github.com/elammertsma/Starlings-Art/pull/153
[0.93.0]: https://github.com/elammertsma/Starlings-Art/pull/152
[0.92.0]: https://github.com/elammertsma/Starlings-Art/pull/151
[0.91.0]: https://github.com/elammertsma/Starlings-Art/pull/147
[0.88.0]: https://github.com/elammertsma/Starlings-Art/pull/150
[0.87.0]: https://github.com/elammertsma/Starlings-Art/pull/149
[0.86.0]: https://github.com/elammertsma/Starlings-Art/pull/148
[0.84.0]: https://github.com/elammertsma/Starlings-Art/pull/145
[0.83.0]: https://github.com/elammertsma/Starlings-Art/pull/143
[0.82.2]: https://github.com/elammertsma/Starlings-Art/pull/144
[0.82.1]: https://github.com/elammertsma/Starlings-Art/pull/141
[0.82.0]: https://github.com/elammertsma/Starlings-Art/pull/139
[0.81.2]: https://github.com/elammertsma/Starlings-Art/pull/137
[0.81.1]: https://github.com/elammertsma/Starlings-Art/pull/135
[0.81.0]: https://github.com/elammertsma/Starlings-Art/pull/134
[0.80.0]: https://github.com/elammertsma/Starlings-Art/pull/133
[0.79.0]: https://github.com/elammertsma/Starlings-Art/pull/132
[0.78.1]: https://github.com/elammertsma/Starlings-Art/pull/131
[0.78.0]: https://github.com/elammertsma/Starlings-Art/pull/129
[0.77.1]: https://github.com/elammertsma/Starlings-Art/pull/128
[0.77.0]: https://github.com/elammertsma/Starlings-Art/pull/126
[0.76.1]: https://github.com/elammertsma/Starlings-Art/pull/127
[0.76.0]: https://github.com/elammertsma/Starlings-Art/pull/125
[0.75.0]: https://github.com/elammertsma/Starlings-Art/pull/123
[0.74.1]: https://github.com/elammertsma/Starlings-Art/pull/122
[0.74.0]: https://github.com/elammertsma/Starlings-Art/pull/121
[0.73.0]: https://github.com/elammertsma/Starlings-Art/pull/121
[0.72.0]: https://github.com/elammertsma/Starlings-Art/pull/120
[0.71.0]: https://github.com/elammertsma/Starlings-Art/pull/119
[0.70.0]: https://github.com/elammertsma/Starlings-Art/pull/118
[0.69.0]: https://github.com/elammertsma/Starlings-Art/pull/115
[0.68.8]: https://github.com/elammertsma/Starlings-Art/pull/113
[0.68.5]: https://github.com/elammertsma/Starlings-Art/pull/109
[0.68.4]: https://github.com/elammertsma/Starlings-Art/pull/107
[0.68.3]: https://github.com/elammertsma/Starlings-Art/pull/106
[0.68.2]: https://github.com/elammertsma/Starlings-Art/pull/104
[0.68.0]: https://github.com/elammertsma/Starlings-Art/pull/102
[0.67.0]: https://github.com/elammertsma/Starlings-Art/pull/100
[0.66.0]: https://github.com/elammertsma/Starlings-Art/pull/99
[0.65.6]: https://github.com/elammertsma/Starlings-Art/pull/98
[0.65.5]: https://github.com/elammertsma/Starlings-Art/pull/97
[0.65.3]: https://github.com/elammertsma/Starlings-Art/pull/92
[0.65.2]: https://github.com/elammertsma/Starlings-Art/pull/93
[0.65.0]: https://github.com/elammertsma/Starlings-Art/pull/90
[0.64.0]: https://github.com/elammertsma/Starlings-Art/pull/88
[0.63.3]: https://github.com/elammertsma/Starlings-Art/pull/83
[0.63.2]: https://github.com/elammertsma/Starlings-Art/pull/80
[0.63.1]: https://github.com/elammertsma/Starlings-Art/pull/78
[0.62.0]: https://github.com/elammertsma/Starlings-Art/pull/74
[0.61.0]: https://github.com/elammertsma/Starlings-Art/pull/71
[0.60.0]: https://github.com/elammertsma/Starlings-Art/pull/69
[0.59.0]: https://github.com/elammertsma/Starlings-Art/pull/64
[0.58.0]: https://github.com/elammertsma/Starlings-Art/pull/62
[0.57.2]: https://github.com/elammertsma/Starlings-Art/pull/60
[0.57.1]: https://github.com/elammertsma/Starlings-Art/pull/59
[0.57.0]: https://github.com/elammertsma/Starlings-Art/pull/58
[0.56.0]: https://github.com/elammertsma/Starlings-Art/pull/44
[0.55.0]: https://github.com/elammertsma/Starlings-Art/pull/55
[0.54.0]: https://github.com/elammertsma/Starlings-Art/pull/54
[0.53.0]: https://github.com/elammertsma/Starlings-Art/pull/53
[0.51.1]: https://github.com/elammertsma/Starlings-Art/pull/51
[0.51.0]: https://github.com/elammertsma/Starlings-Art/pull/49
