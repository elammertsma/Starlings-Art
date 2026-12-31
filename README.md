# Starlings

> *Just before dusk, tens of thousands of starlings rise as one. They fold and pour across the sky in a single breathing shape: a **murmuration**. No leader, no plan, and no collisions. Each bird watches only its closest neighbours, yet the flock behaves like a single mesmerizing organism, turning the last light of the day into liquid.*

This is a real-time, GPU-driven recreation of that phenomenon, set over the windmills of **Kinderdijk** in the Netherlands — a UNESCO landscape of nineteen 18th-century mills strung along the polder canals, here imagined by AI as it might have looked before the throngs of tourists: still water, low sun, and the sky alive with birds. Sights like this were once ordinary across the Netherlands, and even today great murmurations still gather over Dutch cities like **Utrecht** on late autumn evenings, swirling above the rooftops before settling to roost. I used to watch them from my dorm room 20 years ago and, now living far away and in a wave of nostalgia, I decided to recreate their majestic, hypnotizing display.

**See it live:**

- **Web:** [starlingsart.com](https://starlingsart.com)
- **Android:** the Starlings app, which can also set the murmuration as your live wallpaper (coming soon)

---

## What it does

The simulation can fly **more than 250,000 birds** at once. That's already bigger than most real flocks, but nature still wins: the largest wild murmurations can grow past a million starlings, although that's rare.

You never have to pick that number yourself. Starlings measures your device and picks a bird count that looks good and runs smoothly on it. A high-end gaming PC can go all the way to the ceiling, a MacBook lands somewhere in the middle and a mid-range phone gets a smaller flock that still looks great. While it runs, the simulation keeps checking its own frame rate and adjusts the flock, so it doesn't stutter and doesn't leave the GPU sitting idle either.

### Highlights

- **Fully 3D birds, each one modeled and animated on its own.** They flap when they climb, speed up or turn hard while level, and they glide on the way down.
- **Sunset lighting** that puts a warm rim of light on each bird at the right angles, with bloom, a little specular shine and depth fog, all tuned to the background photo.
- **A real 3D landscape** behind the birds on the Medium, High and Ultra quality settings, with drifting clouds, turning windmills and water that mirrors the flock. The Low setting shows a single image of the same view instead, with no foreground image or extra layer. The masking that hides birds behind its windmills is all done in code.
- **You're the predator.** Your finger or cursor is a threat the flock can see, and the birds closest to you scatter together.
- **Performance that tunes itself** to your screen resolution and device speed.
- **One simulation for web, Android and iOS**, and it runs completely offline.

---

## How a murmuration emerges

Nobody choreographs a murmuration. The whole dance comes from each bird following a few simple urges toward the neighbors it can actually see, plus the wind, turbulence and the physical limits of a small body flying fast.

At the center are the **three classic rules** of flocking:

- **Separation:** starlings steer to avoid crowding or hitting the birds next to them. As close as they look, they never touch.
- **Alignment:** each bird keeps steering to match the speed and heading of its closest neighbors.
- **Cohesion:** birds are drawn to other birds, which keeps the murmuration together without a leader or a central pull. Sometimes another force, like the wind or a predator, splits the flock into new murmurations, or sends a few birds off on a flight of their own.

On top of those three rules I added the things that make it look alive instead of just correct. A slowly rolling field of **turbulence** sends waves through the flock. Two **attractors** wander around like a thermal or a cloud of insects, and the birds chase them. Soft **boundaries** keep everything on screen. And **physical limits** (a maximum turn rate, a top and bottom speed, and a strong preference for staying upright) keep the motion from looking robotic.

---

## Making it realistic

Every choice in Starlings balances three goals: it has to look real, it needs a believable number of birds for a real murmuration, and it has to run well.

**Motion.** Birds never teleport or snap into a new direction. A turn-angle limit on every frame makes them sweep through curves, and they **bank into their turns**, dropping a wingtip the way a real starling does. Neighbors even match each other's bank, so whole sheets of the flock roll together. A gentle leveling force and an "up" vector mean birds practically never fly upside-down, even when the flock tumbles through a near-vertical dive.

**Wings.** Every bird's wingbeat is driven by what that bird is doing. Climbing costs the most, so a steep climb gets a full beat. Speeding up forces the beat too, and fast level flight costs more than slow level flight. A **banked turn** asks more of the wings: hold a 60° bank and they have to make twice the lift, so a hard turn flown level is hard work. Birds rarely pay for that with muscle, though. In a **descending** turn the extra lift comes from gravity, which is why a real murmuration looks like this: roll in, sink through the turn, then beat hard on the way out. Speed gained in a dive is free for the same reason, so descending birds ease into a **glide**. From 15° of descent the beat fades, and past 30° only a bird that's holding itself back still flaps. Gravity counts along the flight path, so a climb adds to what the wings have to push and a dive takes away from it, and a slow or braking bird in a dive flares. When a bird isn't asked to do much it switches to **bounding flight**: short bursts of beats with pauses in between, the way a real starling saves energy. The beat gets deeper with effort and the downstroke gets sharper under load. Each bird also gets its own random beat rate and burst timing, so the flock never pulses in sync.

**Light.** One warm, low directional light plays the setting sun. Birds get a **rim of peach light** when they pass between you and the sun, which blooms into a soft glow at just the right angle. Their undersides pick up a paler tone, a bit of specular shine and environment reflection keeps them from looking flat, and fog tinted to match the sky fades the farthest birds into the horizon.

**Landscape and reflections.** On Medium, High and Ultra the landscape is a real-time 3D scene. The birds fly inside it, and its water mirrors the flock along with the sky. On Low, the landscape is **one image** with no layers or foreground images for the windmills or the reeds, and the birds aren't reflected, to keep it light on slower devices. The deep dive below explains how the image version works.

**Softness.** Real birds at this distance aren't razor sharp, and neither is the photo. So I soften the finished picture a little on purpose, birds and background together, to make the birds sit in the image instead of floating on top of it.

---

## Getting started

Starlings is an [Expo](https://expo.dev) app. It wraps a single, self-contained WebGL page (`starlings_gpu.html`) in a full-screen WebView on Android and iOS, and serves that same page directly on the web. There's no backend and it runs fully offline.

```sh
# install dependencies
npm install

# build the production web bundle and preview it at http://localhost:8080
npm run web

# build and run on a connected Android device or emulator
npm run android
```

### Which command to use

The everyday run and preview commands:

| Command | When to use it |
|---|---|
| `npm run web` | **Preview the production website locally.** Builds `dist/` and serves it at http://localhost:8080 with the same catch-all routing as Firebase Hosting, so it's the closest match to what actually ships. |
| `npm run start` | The Expo/Metro dev server for the native app. Scan the QR code with Expo Go, or press `w` for a quick React web dev server. This isn't the production web build. |
| `npm run android` | Build and run a **dev** build on a connected Android device or emulator (through Metro). |
| `npm run ios` | Build and run on a connected iOS device or simulator. |
| `npx serve dist` | Serve an **already built** `dist/` as plain static files. It's quicker than `npm run web`, but unknown paths return a 404 instead of the page, so use `npm run web` for an accurate preview. |

The build and ship commands (`npm run build:web`, `npm run build:android`, deploying and so on) are in [Building and deploying](#building-and-deploying) below.

**A note on hosting:** you can host this anywhere you like. I set mine up to deploy to Firebase Hosting automatically through GitHub Actions whenever I merge into the `main` branch. I picked Firebase Hosting because it's easy, needs almost no setup and has a generous free tier, especially for a one-image app like this one. You can get the same setup when you initialize Firebase in your project. Firebase asks whether you'd like to build automatically from GitHub and which repo to use, and then it creates the service account for you, so you never have to open the Google Cloud Console. It also adds a workflow that deploys every pull request to its own temporary preview URL, so you can check changes in production before you merge them.

### The master copy and `MASTER_FILES`

The simulation is kept in **one place**: the root files `starlings_gpu.html` and the scene photos (`Kinderdijk.webp`, `waddenzee.webp`) are the single source of truth. Each platform gets a **generated** copy. Don't edit the generated copies, because your changes will be overwritten:

- **Web** serves them from `public/`: the HTML, the scene photos, the `images/` icons and the vendored `vendor/` libraries. [`scripts/sync-public.js`](scripts/sync-public.js) generates that folder before every web build, and `npm run build:web` then assembles `dist/` from `public/`, with the simulation as `index.html`.
- **Android** copies them, including the `vendor/` libraries, into the app's Android assets at prebuild through the [`withLiveWallpaper`](plugins/withLiveWallpaper.js) plugin, so the app and the live wallpaper run without network access. The HTML already points at the local `vendor/` copies, so it loads them straight from the bundled assets (see [Vendor scripts](docs/commands.md)).
- **iOS** bundles the master copy with `require()`, unpacks it to a cache folder and stamps the version into it at runtime. The precompiled `vendor/tailwind.css` is bundled with it, and the engine (`vendor/three.r188.js`) loads from the website.

The Android and iOS paths have to stay strictly separate, and that's what [`htmlSource.ios.ts`](htmlSource.ios.ts) and [`htmlSource.android.ts`](htmlSource.android.ts) are for. Metro resolves `require()` **statically**, so every asset `require()` it can reach from the entry point gets copied into *every* platform's build, including Android, which already ships its own copy through the plugin. When the iOS requires were in a shared module, every Android build carried a second copy of the photo, the HTML, the icons and the CSS: 4.2 MB of dead weight. **Every asset `require()` belongs in `htmlSource.ios.ts`**, and `htmlSource.android.ts` has to stay free of them.

Every copy is also stamped with the current **version label** (see [Versioning](#versioning) below). If you add a local asset the web build needs, add its file name to the **`MASTER_FILES`** list in `sync-public.js`. That list is the only thing to keep up to date. The generated copies (`public/`, `android/`) are ignored by git, so the root files are always the real ones.

### Versioning

You never edit the version by hand anywhere except `.VERSION`:

- **versionName** comes from the [`.VERSION`](.VERSION) file (for example `0.9.0`).
- **versionCode** (Android) and the iOS build number are the **git commit count**, which only ever goes up.

[`scripts/version.js`](scripts/version.js) reads both. [`app.config.js`](app.config.js) passes them to Expo at prebuild, and the `Version X build N` label is stamped into every copy. Run `npm run version:print` to see the current values. The Android build prints them too, so you can check that the `versionCode` is higher than the last build in the Play Console. Release builds have to come from `main` (see [`docs/commands.md`](docs/commands.md)).

### Building and deploying

The full command reference is in **[`docs/commands.md`](docs/commands.md)**: development, web hosting, Android debug and release builds, ADB, Firebase and the one-time signing setup. These are the ones you'll use most:

| Command | What it does |
|---|---|
| `npm run build:web` | Assembles the static site into `dist/` (the simulation becomes `index.html`) |
| `firebase deploy --only hosting` | Publishes `dist/` to [starlingsart.com](https://starlingsart.com) |
| `npm run deploy:android` | Builds a standalone debug APK and installs it over ADB |
| `npm run build:android` | Builds a signed release `.aab` for the Play Store (from `main` only) |
| `npm run build:css` | Recompiles `vendor/tailwind.css` from the classes used in the HTML (runs automatically before web and Android builds) |
| `npm run build:three` | Packs three.js r188 and its GPUComputationRenderer into `assets/vendor/three.r188.js`, the one engine the simulation and the 3D scene share (runs automatically before web and Android builds) |

### Make it your own

I built the simulation to be played with. Open `starlings_gpu.html` and look at the **configuration block at the top of the script (around lines 197 to 363)**. Dozens of named, commented constants control everything: how tightly the birds pack, how hard they bank, how fast the attractors wander, how much turbulence there is, how hard the boundaries push, the color of the light, the blur of the reflections and a lot more. Change a value, reload and watch the flock change its personality. It's the fastest way to learn how these forces work together, and how thin the line is between a graceful murmuration and a swarm of angry bees.

Kinderdijk also exists as a real 3D scene (sky, clouds, water, mills, reeds, all moving), drawn in place of its photo on the Medium, High and Ultra quality settings. The flock flies inside it: on both sides of the near mill and in front of the far ones, lit by the scene's sun and under the same lens glare and grain. The Waddenzee has a 3D scene too: the same sky over a tidal flat whose pools mirror the clouds and the birds. Their source is in [`scene3d/kinderdijk/`](scene3d/kinderdijk/README.md) and [`scene3d/waddenzee/`](scene3d/waddenzee/README.md); see "The 3D backdrop" in [`docs/commands.md`](docs/commands.md).

**One caveat:** adding a new scene is hard. Swapping the image is easy, but the simulation was built around the Kinderdijk photo and a lot of it is tuned to that photo: the lighting, the water and its reflections, and the masks that decide where birds can be drawn over it. Each scene keeps those values in one entry of `SCENES` in `starlings_gpu.html` (Kinderdijk and Waddenzee so far). With `?debug` in the URL, a tuning panel lets you move every one of those values live and copy the result as a new entry. It'll still take a lot of tinkering and testing. The horizon, camera and flight box are shared by every scene, so a new photo needs its horizon in the same place as these two. See "Scenes" in [`docs/commands.md`](docs/commands.md).

---

## The force budget

Every steering force is calculated the same way: build the velocity the bird wants, subtract its current velocity, clamp that steer to `MAX_FORCE` and multiply it by a weight. The weighted sum is then clamped **again**, to about `1.41 x MAX_FORCE`.

That second clamp is the most important thing to understand before you start tuning. Because the total is capped, a weight doesn't set how *hard* a force pushes. It sets **how much of a fixed budget that force gets**. Doubling one weight doesn't add force to the flock. It takes force away from every other behavior. If you raise cohesion far enough, the flock falls apart, because separation gets squeezed out of the budget.

The three neighbor behaviors are combined into ONE force. Each one turns into a direction it wants and an activity level, the directions are blended using the weights as ratios, and the result steers the bird with a strength set by `NEIGHBOR_BLEND_WEIGHT`. That strength is scaled by consensus (opposite demands cancel out, so a bird at its preferred spacing holds its position) and by urgency (a crowded neighborhood steers harder than one distant neighbor). Close to wingtip contact, separation overrides the blend (`SEPARATION_OVERRIDE`), because a collision isn't a preference to average against the other two.

In the blend, the three weights are pure ratios: only their proportions matter, so you can compare them directly as shares. The other forces are built differently, so the second table describes them in words.

| Force | Constant | Weight | Share of the neighbor budget | What it does |
|---|---|---|---|---|
| Separation | `SEPARATION_WEIGHT` | 25.0 | ~64% | Keeps wingtips apart. Full strength at one wingspan, zero at `SEPARATION_WINGSPANS`. |
| Alignment | `ALIGNMENT_WEIGHT` | 14.0 | ~36% | Matches the neighbors' heading, out to `ALIGNMENT_WINGSPANS`. Divided by the number of neighbors found. |
| Cohesion | `COHESION_WEIGHT_BASE` | 0.0 | 0% | Pulls toward the local center, between `SEPARATION_WINGSPANS` and `COHESION_WINGSPANS`. Currently turned off. |

| Force | Constant | Behavior |
|---|---|---|
| Boundary | `BOUNDARY_SOFT_WEIGHT_X/Y/Z` 4 / 6 / 6, `BOUNDARY_WEIGHT` 0.03 | The bowl that keeps the flock in. Inside the box it ramps from zero at the edge of the free zone (`BOUNDARY_SOFT_START_X/Y/Z`) to full weight at the wall. It has no backward component, so it turns a bird inward without braking it, and any slowing during the turn comes from the neighbor forces. Outside the box an exponential force (`BOUNDARY_WEIGHT`, `BOUNDARY_STRICTNESS`) is added, and that one does brake. |
| Turbulence | `TURBULENCE_BASE` 0.029, plus `TURBULENCE_XZ_WEIGHT` 0.02 sideways and `TURBULENCE_Y_WEIGHT` 0.003 up and down | Wind noise, the same for a flock of any size. |
| Targets | `TARGET_WEIGHT` 0.2 | Two orbiting attractors that switch between attracting and repelling on their own timers. Each switch travels outward from the target at `TARGET_WAVE_SPEED_MULT` x the top speed, so nearby birds turn before distant ones. |
| Predator | `PREDATOR_WEIGHT` 15.0 | The scatter response. It's deliberately big enough to overpower everything else while it's active. |

These are live values that change as I tune the flock, so read the shares as a way to compare the ratios, not as fixed numbers.

Two things to keep in mind:

- **Ratios matter and absolute values don't.** Multiplying every weight by ten changes nothing.
- **A force set to zero gives its share to the others.** Turning the targets off made separation and cohesion relatively stronger without changing either constant.

Interaction distances aren't weights and don't work this way. They're multiples of the **wingspan**, measured for each pair from the two birds' own sizes, so the whole profile scales with the birds and there's no fixed distance to re-tune when the size or count changes:

```
1x wingspan          separation at full strength (wingtips touching)
1x -> SEP            separation falls off quadratically to zero
SEP                  separation and cohesion both zero: the comfortable spacing
SEP -> midpoint      cohesion rises to full strength
midpoint -> COH      cohesion falls back to zero
beyond COH           no separation or cohesion

0 -> ALIGN/2         alignment at full strength (it has no dead zone in the
                     middle, because a bird should match its closest neighbors most)
ALIGN/2 -> ALIGN     alignment falls off
beyond ALIGN         no alignment
```

On top of those distances, a topological falloff (`NEIGHBOR_FALLOFF_POWER`) gives closer neighbors more weight *within* each range. It multiplies the range's profile instead of replacing it.

## Under the hood

This is the part I'm proudest of. Getting a quarter of a million independent birds to steer, turn, bank, flap, reflect and glow at 60 fps inside a *web view* took a lot of deliberate tricks.

### Rendering

- **Three.js and raw WebGL**, with hand-written **GLSL shaders** for every stage.
- **GPU simulation** through `GPUComputationRenderer`. The whole flock's state is stored in two floating-point textures, one for **position** and one for **velocity**, each up to **512 × 512 = 262,144** pixels, one per bird. Every frame, fragment shaders read those textures, compute the new physics and write the results back into a second pair of textures, swapping the two each frame. **The CPU never touches a single bird.**
- A **multi-pass render pipeline**. The birds are drawn to their own high-resolution, multisampled render target, the background and water go to a second one, and a custom blend shader combines them. The finished picture is then softened with a small Gaussian blur (one pass of four samples while the blur stays within a pixel either way, two separate passes when it's wider). Over a 3D scene, the birds are gathered over several frames instead, as the scene is, and laid into its light before its glare, sharpening and color grade. Render targets are sized to the device's pixel ratio, **capped at 2×** (`EFFECTIVE_DPR`), the same as the on-screen canvas. On a 3× phone screen that skips about 45% of the pixel work in these heavy passes with no visible loss, because the picture is multisampled and softened on purpose anyway. It stays sharp on high-resolution phones without overheating them.
- The birds are one **instanced** 3D mesh: a head, body, two wings and a tail, 76 triangles over about 69 unique vertices. The normals are smoothed in some places (the rounded body and the rounded leading edge of the wing) and kept sharp in others (the bill, the trailing edges and the wingtips). All 262,144 birds are drawn in **one draw call**, and each bird's position, heading, bank and wingbeat are computed in the vertex shader. The mesh has a real starling's proportions. The wingtips are fixed at `x = ±4.0` because `BIRD_WINGSPAN_HALF` and every flocking distance are measured in wingspans, and setting that span to a starling's 38.2 cm sets the scale for everything else: 21 cm from bill to tail, 229 cm² of wing at an **aspect ratio of 6.3** (short and broad, nothing like a glider's wings), a 6 cm tail and a body that's deeper than it is wide. I traced the wing outline from flight photos: an almost straight leading edge, a squared-off tip just behind the shoulder, and a trailing edge that bulges out along the secondary feathers before cutting forward to the tip.
- The wing also **changes shape depending on what the bird is doing**. It's rigged with two hinges: the hand rotates at the wrist and the whole wing rotates at the shoulder. That makes each flight mode a set of angles on the same outline, and modes can combine. A bird flexes its wings on the **upstroke** (span ratio 0.41, since the downstroke is the spread-out, force-producing pose). It folds them when it's fast and descending with an easy beat (span 1.0 to 0.72, sweep 9° to 48°, tail folded to a spike). It throws its wrists **forward** and fans its tail when it brakes. And in a banked turn it sweeps the *outer* wing forward while the inner wing trails back. **[docs/WING_MORPHING.md](docs/WING_MORPHING.md)** has the measurements and four things the flight research corrected.
- **The bank comes before the turn**, because that's the order it happens in: a bird rolls, and the tilted lift then bends its path. The roll follows the steering command right away, while the heading follows with a `BANK_LEAD_TIME` delay (0.35 s). So the bank leads the turn, and the turn keeps going for a moment after the bird has leveled out. The bank angle comes from the coordinated-turn formula `tan φ = v·ω/g`, calibrated so a real starling's 81°/s turn shows as a 60° bank. The wingbeat follows the flight state: slow flight and flares beat harder, shallow descents glide and banked turns stay powered. [docs/WING_MORPHING.md](docs/WING_MORPHING.md) has the measurements.

### Checking any of this

The flock runs on the GPU, so you can't check most of the above by reading the code. The repo has four tools for it. They replay the wing math on the real mesh, sweep the pose geometry for broken states, take screenshots of the running simulation, and read each bird's state back off the GPU while it flies:

```bash
npm run tools:verify     # pose checks and targets from the research
npm run tools:poses      # draw the bird in a set of poses
npm run tools:shot       # screenshot the running sim (--big for close-ups)
npm run tools:measure    # measure the live flock, or compare two builds
```

They're meant to grow as the simulation changes. See **[docs/TESTING.md](docs/TESTING.md)**.

### Performance that tunes itself

The sunset is on screen from the very first frame. A blurred thumbnail is built into the page and sharpens as the full photo loads, with a small loading bar on top. That bar tracks everything the startup does, one step at a time: building each shader, uploading the photo to the GPU and, on a first visit, **timing your device**. That way the birds show up with nothing left to slow them down. To time your device, Starlings renders a few real frames off screen with the flock size your screen calls for. Later visits remember the result and skip this step.

The flock is the whole point, so if your device can't fly it smoothly, the **quality** drops before the bird count does. The first time it runs on an old laptop, a Chromebook or a budget phone, it steps down right away to the highest quality level that can still fly the full flock, and remembers that. Only if even the lightest level can't keep up does the flock get smaller. Anything you choose with the quality buttons always wins, and it applies right away, fading to the new look while the flock keeps flying. The balance button hands the choice back to Starlings: it times the device again behind the same loading bar, and resets the speed and the flock too.

Then the sky fills up the usual way. A small flock of 250 birds fades in, spread across the sunset, and more birds keep joining until the murmuration is complete.

From there, Starlings spends about 3 seconds measuring your display's top frame rate and sets a target range from it. Then it **adds birds while there's room and removes them as soon as the frame rate dips**, a few at a time each frame, so you never see birds pop in or out. When it hits a ceiling it remembers it, but it keeps testing, and as soon as your device can handle more (say you closed a background tab) it raises the limit again. The starting bird count is also based on your **screen resolution**: more pixels means more birds, so a phone and a 4K monitor each get a flock that fits.

### Flocking without the impossible math

If every bird in a flock of *N* checks every other bird, that's *N²* comparisons. For 262,144 birds that's **about 68 billion distance checks per frame**, which no normal hardware can do.

Instead, each bird **checks a few dozen random others every frame**. The loop has a fixed length and steps through the flock with a prime-number stride and a time-based offset, so over a second every bird is effectively seen by the flock. From those samples each bird keeps only its handful of **nearest neighbors** and applies the three rules to them. The result looks the same as true all-pairs flocking at a tiny fraction of the cost, and it's the reason a quarter of a million birds can fly in a browser at all.

### The forces, and where I cheat

Each force works within its own **range** and has its own weight. The shader adds them up and then **caps the total acceleration**, so no combination can ever fling a bird across the sky:

- **Separation, alignment and cohesion**: the three classic rules, each with its own falloff. Separation ramps up smoothly (quadratically) so birds ease apart instead of jumping, and cohesion gets a boost for stragglers so lost birds hurry back.
- **Wandering attractors**: two invisible targets circle the flock on elliptical orbits and switch between attracting and repelling every so often. They give the flock somewhere to *go*, like a roost or a thermal, and a little random offset per bird keeps everyone from collapsing onto a single line. The simulation works without them, but without some kind of *will* the flock is much less interesting. Real murmurations also seem to swirl around one area and then get drawn to another spot nearby, and the attractors copy that. The important detail is that the orbits stay **outside the space the birds can reach**. When the flock can actually arrive at an attractor, it *bursts*: the birds converge on the point, overshoot it (they can't brake), spray out the other side and get pulled back in. Kept out of reach, the same force becomes a steady lean and stream. Each orbit is sized to the box's own width and depth and moves at a constant speed (instead of a constant angle per second, which would rocket it along the long sides), and its depth changes semi-randomly so no lap repeats.
- **News travels at a limited speed**: when an attractor switches, the news doesn't reach every bird at the same moment. Each switch sends out a **wave** from where the target was, expanding at a set multiple of the birds' top speed (2x by default), and a bird keeps following the old instruction until that wave reaches it. Switches come faster than a wave can cross the box, so a target usually has **several waves going at once**, with the older one still pushing the far birds while a newer one pulls the near ones. One attractor can do opposite things to different parts of the flock at the same moment, and that's what tears it into smaller flocks that later merge again. Before this, every bird got the news in the same frame and the whole flock flipped its lean at once, like someone flicking a switch.
- **Soft boundaries**: an invisible, slightly tilted box whose size is **calculated live from your screen's aspect ratio and field of view**, so the flock always fills the frame. The force that keeps birds in starts gentle and grows **exponentially** the farther a bird goes out of bounds, so it turns runaways back smoothly instead of bouncing them off a wall.
- **Turbulence**: a rotating 3D noise field that sends waves through the flock. It's a little stronger near the top so the murmuration doesn't flatten out.
- **The predator**: your touch or pointer position is projected into the 3D scene as a ray, and birds within range flee from it horizontally, with the panic fading in and out smoothly.

### Believable bodies

- **Turn-rate limits** rotate each bird's velocity by at most a fixed angle per frame, so paths curve instead of kinking.
- **Speed limits** keep every bird between a minimum and maximum speed, so none of them freeze or turn into rockets.
- **Lift-limited turning**: a wing's usable force grows with **airspeed squared**, so a slow bird is sluggish and a fast one is sharp. Only the *turning* part of each bird's force budget is limited this way. The part along its flight path isn't, so cohesion still pulls stragglers in at full strength. Without this, the tightest turn possible is `v² / max force`, which means **slowing down made turns tighter**. That's the opposite of real flight, and it let birds wind themselves into closed vertical loops at the bottom of the speed range. With it, they still turn hard at speed, but a loop never closes.
- **Banking** comes from each bird's actual sideways acceleration, blended toward its neighbors' bank so whole sheets roll together, clamped well before the bird would turn over and nudged back toward level. That's what keeps birds from flying upside-down.
- **Scaling with the flock**: as the flock grows or shrinks, each bird's **size, speed, turn rate, cohesion and turbulence all change together**. A single bird is big and slow, and a packed quarter of a million are small, quick and tight, so the murmuration looks right at every size.

### Masks and reflections from a single image

This part is about the photo version of a scene. On Medium, High and Ultra a real 3D scene takes the photo's place, and its own depth and water do this work (see "The 3D backdrop" in [`docs/commands.md`](docs/commands.md)). Low shows the photo and skips the birds' reflections to save the extra pass, so the reflections described here appear where a higher setting has to stay on the photo: on a TV, or when the 3D scene can't load.

There's only **one image** in this version, with no foreground layer for the reeds and no reflection painted into the photo for the birds. The flock is rendered a second time below the water surface and then smeared **much more vertically than horizontally** to match the long, soft reflections of the reeds and windmills that are already in the photo.

That second render deliberately isn't a true mirror. The camera is tilted up 34°, so vertical lines come together on screen the way they do in a photo of a tall building taken from the sidewalk. A true mirror image ends up closer to the lens than the bird itself, and perspective then pushes it outward. You can't see that in the middle of the frame, but it's very obvious at the edges of a wide one. Instead, each bird is moved down along the **camera's own up direction** by a multiple of its height above the water (`REFLECTION_DROP`), built into the projection matrix of the reflection pass. That keeps every reflection in the same column of the screen as its bird, at any height or distance, while the tilt of the water still decides how far below the surface it shows up.

What makes it convincing is the masking. There's one background image with **no layers and no foreground images**, and all the masking is math. At every pixel of water, the shader looks at the photo and only paints reflections onto the **bright, peach-colored water** below the horizon, leaving anything dark alone. That one rule makes the birds seem to fly *behind* the windmills and the bushes on the far bank, and their reflections seem to slip *behind* the reeds on the near bank, because the dark shapes never get painted. The mask is **softened** on purpose instead of cut hard, so the reflections blend into the photo's own reflections and the slightly blurry reeds in front instead of stopping sharply at their edges.

The reflection pass renders a little **wider than the screen**, so the long vertical blur still has real birds to work with where the water runs off the bottom of the frame.

### Light, bloom and the setting sun

One warm directional light far behind the scene plays the sun. The birds get soft shading, a hint of **specular** shine, **environment reflection** (sampled from the background photo) and a **bloom** that flares when a bird is between you and the sun. The bloom is strongest in a narrow angle, so the glow sweeps across the flock as it turns. Distance **fog**, tinted to match the sky, fades the farthest birds into the horizon. And because the photo is soft, each bird gets a light **blur and edge falloff** so it looks like part of the scene and not like something pasted on top.

---

## Tech stack

React Native, Expo, `react-native-webview`, Three.js (r188), WebGL, GLSL and GPU computing, Firebase Hosting for the website, and an Android live wallpaper service.

There's no backend and the app makes no network calls while it runs.
