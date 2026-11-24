# Starlings

> *Just before dusk, tens of thousands of starlings rise as one. They fold and pour across the sky in a single breathing shape: a **murmuration**. No leader, no plan, and no collisions. Each bird watches only its closest neighbours, yet the flock behaves like a single mesmerizing organism, turning the last light of the day into liquid.*

This is a real-time, GPU-driven recreation of that phenomenon, set over the windmills of **Kinderdijk** in the Netherlands — a UNESCO landscape of nineteen 18th-century mills strung along the polder canals, here imagined by AI as it might have looked before the throngs of tourists: still water, low sun, and the sky alive with birds. Sights like this were once ordinary across the Netherlands, and even today great murmurations still gather over Dutch cities like **Utrecht** on late autumn evenings, swirling above the rooftops before settling to roost. I used to watch them from my dorm room 20 years ago and, now living far away and in a wave of nostalgia, I decided to recreate their majestic, hypnotizing display.

**See it live:**

- 🌐 **Web:** [starlingsart.com](https://starlingsart.com)
- 🤖 **Android:** the **Starlings** app — which can also set the murmuration as your **live wallpaper** (coming soon)

---

## What it does

The simulation can render a murmuration of **more than 250,000 birds** — and while that already dwarfs most real flocks, nature still has us beat: the largest wild murmurations can rarely swell past a *million* starlings.

You never have to think about that number. Starlings **measures your device and picks it for you**, settling on a bird count that looks beautiful *and* runs smoothly on whatever you're watching. A high-end gaming PC can be cranked to the absolute ceiling, a Macbook ducks to a medium number and a mid-range phone quietly lands somewhere sensible — and all of them look gorgeous. The simulation continuously watches its own frame rate and self-corrects in real time, so it never stutters and never wastes the silicon it's given.

### Highlights

- 🐦 **Fully 3D, individually modelled birds** that **flap their wings** when they climb, accelerate, or carve a hard turn while level — and **glide** on the way down.
- 🌅 **Sunset lighting** that rims each bird in warm light at the right angles, with bloom, subtle specular shine, and depth fog — all tuned to the single background photograph.
- 💧 **Real reflections on the water** below the birds, reconstructed from the scene itself to match the soft, fixed reflections already painted into the background image — with no foreground image or layers required due to dynamic, programmatic masking.
- ✋ **You are the predator.** Your finger (or cursor) becomes a threat the flock can see and flee from, causing the birds nearest you to evade together.
- 🎚️ **Self-tuning performance** that scales the flock to your screen resolution and device speed, so it always looks and performs its best.
- 📱 **One simulation, everywhere** — web, Android, and iOS — running entirely offline.

---

## How a murmuration emerges

There is no choreographer. The entire dance emerges from each bird obeying a handful of simple urges relative to the neighbours it can actually see, plus the wind, the turbulence of the air, and the plain physical limits of a small body moving fast.

At its heart are **three core principles** of flocking:

- **Separation** — Starlings adjust their flight path to avoid crowding and colliding with adjacent birds. As close together as they may seem at times, they *never* touch.
- **Alignment** — Each bird continuously steers to match the speed and heading (orientation) of its immediate neighbours.
- **Cohesion** — Birds are attracted to other birds, naturally causing them to flock and "pulling" them together to keep the overall shape of the murmuration cohesive — *without any leader or "gravitational" pull.* But sometimes other forces, like the wind or a predator causes birds to separate into new murmurations or just a few birds taking a separate happy flight.

Layered on top of those are the touches that make it feel *alive* rather than merely *correct*: a slowly rolling field of **turbulence** that ripples undulations through the flock, gently wandering **attractors** the birds chase like a thermal or some delicious insects, soft **boundaries** that keep the spectacle on-screen, and hard **physical limits** — a maximum turn rate, a top and bottom speed, and a strong preference for staying upright — that stop the motion from ever looking robotic.

---

## The pursuit of realism

Every choice in Starlings balances three goals at once: **visual realism**, a **believable number of birds** for a real murmuration and **great performance**.

**Motion.** Birds never teleport or snap. A per-frame **turn-angle limit** means they sweep through curves like real wings carving air, and they **bank into their turns** — rolling the way a real starling drops a wingtip to carve a corner. Banking even *aligns* between neighbours, so whole sheets of the flock roll together. A gentle levelling force and an "up" vector mean birds essentially **never fly upside-down**, even when the flock tumbles through a near-vertical dive.

**Wings.** Each bird's wings are animated individually, and the beat is driven by what the bird is actually doing. Climbing is the most expensive thing it does, so a steep climb beats flat out; accelerating forces the beat too; cruising fast and level costs more than cruising slow. A **banked turn** raises the load factor — hold a 60° bank and the wings must make twice the lift — so a hard turn flown *level* is hard work. But birds rarely pay for a bank out of muscle: a **descending** turn takes that extra lift from gravity instead, which is why a real murmuration reads as roll in, sink through the turn, then beat hard on the way out. Speed picked up in a dive is free for the same reason, so descending birds ease off into a **glide**: from 15° of descent the beat fades, and past 30° only a bird that is holding itself back still flaps. Gravity counts along the flight path: a climb adds to what the wings must push, a dive takes from it, and a slow or braking bird in a dive flares. When little is being asked of a bird it falls into **bounding flight**: short bursts of beats separated by pauses, the way a real starling conserves energy. Beat depth scales with effort and the downstroke sharpens under load, and both the rate and the burst timing are randomised per bird so the flock never pulses in unison.

**Light.** A single warm, low directional light stands in for the setting sun. Birds catch a **rim of peach light** when they pass between you and the sun, blooming into a soft glow at just the right angle; their undersides pick up a paler tone; a touch of specular shine and environment reflection keeps them from looking flat; and distance fog tinted to the sky slightly melts the farthest birds into the horizon.

**Reflections.** The water below mirrors the flock. The reflection is reconstructed live from the rendered birds and shaped to match the soft, vertically-smeared reflections already present in the background photo. But there is only **one, single image** in the whole scene. There are no layers or foreground images for the reeds. (see the deep-dive below for how).

**Softness.** Real birds at this distance aren't razor-sharp, and neither is the background photograph. So the birds are deliberately **blurred a touch** — a Gaussian pass plus an edge-softening falloff — to sit naturally *within* the image rather than floating on top of it.

---

## Getting started

Starlings is an [Expo](https://expo.dev) app that wraps a single, self-contained WebGL document (`starlings_gpu.html`) in a full-screen WebView on native, and serves it directly on the web. It needs **no backend** and runs **fully offline**.

```sh
# install dependencies
npm install

# build the production web bundle and preview it at http://localhost:8080
npm run web

# build and run on a connected Android device / emulator
npm run android
```

### Which command, when

The everyday run-and-preview commands:

| Command | When to use |
|---|---|
| `npm run web` | **Preview the production website locally.** Builds `dist/` and serves it at http://localhost:8080 with the same catch-all routing as Firebase Hosting — the closest match to what actually ships. |
| `npm run start` | Expo/Metro dev server for the native app — scan the QR with Expo Go, or press `w` for a quick React-shell web dev server. *Not* the production web build. |
| `npm run android` | Build and run a **dev** build on a connected Android device or emulator (via Metro). |
| `npm run ios` | Build and run on a connected iOS device or simulator. |
| `npx serve dist` | Serve an **already-built** `dist/` as plain static files. Quicker than `npm run web`, but has **no SPA fallback** (unknown paths 404), so prefer `npm run web` for an accurate preview. |

Build-and-ship commands (`npm run build:web`, `npm run build:android`, deploy, …) are in [Building & deploying](#building--deploying) below.

**Note:** Of course you can host this wherever you want, but I have my environment set up to automatically deploy to Firebase Hosting when I commit to the main GitHub branch, using GitHub Actions. I do this because Firebase Hosting is easy to use, requires almost no setup and has a very permissive free tier (especially for a single-image app like **Starlings**). You can set this CI/CD-style deployment up automatically if and when you initialize and set up Firebase within your environment. Firebase will ask if you would like to build automatically from GitHub and which repo to build from, after which it will do all the hard work of creating a service account for you so you never have to open the Google Cloud Console. As a bonus, it also sets up a workflow that deploys a live preview of every pull request to its own temporary URL, so you can see changes in production before merging them to the main branch.

### The master copy & `MASTER_FILES`

The simulation lives in **one place**: the root files `starlings_gpu.html` and the scene photos (`Kinderdijk.webp`, `waddenzee.webp`) are the **single source of truth**. Each delivery target gets a **generated** copy — never edit the generated copies, as those edits will be lost:

- **Web** serves them from `public/` — the HTML, the scene photos, the `images/` icons, and the vendored `vendor/` libraries — generated by [`scripts/sync-public.js`](scripts/sync-public.js) before every web build. `npm run build:web` then assembles `dist/` from `public/`, with the simulation as `index.html`.
- **Android** stages them — including the `vendor/` libraries — into the app's Android assets at prebuild via the [`withLiveWallpaper`](plugins/withLiveWallpaper.js) plugin, so the app and live wallpaper run with no network access. The HTML already references the local `vendor/` copies, so it loads them straight from the bundled assets (see [Vendor scripts](docs/commands.md)).
- **iOS** bundles the master via `require()`, unpacks it to a cache dir, and stamps it at runtime; the precompiled `vendor/tailwind.css` is bundled alongside, while the JS libraries load from their CDNs.

Those last two paths must stay strictly separated, and that is what [`htmlSource.ios.ts`](htmlSource.ios.ts) / [`htmlSource.android.ts`](htmlSource.android.ts) are for. Metro resolves `require()` **statically**, so any asset `require()` it can reach from the entry point is copied into *every* platform's build — including Android, which already ships its own copy via the plugin. Keeping the iOS requires in a shared module made every Android build carry a second copy of the photo, the HTML, the icons and the CSS (4.2 MB of dead weight). **Every asset `require()` belongs in `htmlSource.ios.ts`**; `htmlSource.android.ts` must stay require-free.

Every copy is also stamped with the current **version label** (see [Versioning](#versioning) below). If you add another local asset the web build needs, add its filename to the **`MASTER_FILES`** array in `sync-public.js` — that single list is the only thing to maintain. The generated copies (`public/`, `android/`) are git-ignored, so the root copies are always canonical.

### Versioning

The version is derived automatically, so you never hand-edit it:

- **versionName** comes from the [`.VERSION`](.VERSION) file (e.g. `0.9.0`).
- **versionCode** (Android) / build number is the **git commit count** — a monotonically increasing integer.

[`scripts/version.js`](scripts/version.js) is the single source; [`app.config.js`](app.config.js) feeds the values into Expo at prebuild, and the `Version X build N` label is stamped into every copy. Run `npm run version:print` to see the current values, and the Android build prints them so you can confirm the `versionCode` won't clash with a build already in the Play Console.

### Building & deploying

A full, categorised command reference lives in **[`docs/commands.md`](docs/commands.md)** — development, web hosting, Android debug/release, ADB, Firebase, and one-time signing setup. The essentials:

| Command | What it does |
|---|---|
| `npm run build:web` | Assemble the static site into `dist/` (the simulation becomes `index.html`) |
| `firebase deploy --only hosting` | Publish `dist/` to [starlingsart.com](https://starlingsart.com) |
| `npm run deploy:android` | Build a standalone debug APK and install it over ADB |
| `npm run build:android` | Build a signed release `.aab` for the Play Store |
| `npm run build:css` | Recompile `vendor/tailwind.css` from the classes used in the HTML (runs automatically before web/Android builds) |
| `npm run vendor` | Download the JS libraries (Three.js, …) into `assets/vendor/` for offline builds |

See [`docs/commands.md`](docs/commands.md) for the complete list, output paths, and signing instructions.

### Make it your own

The simulation is built to be *played with*. Open `starlings_gpu.html` and look at the **configuration block at the top of the script (lines ~197–363)** — dozens of named, commented constants control everything: how tightly the birds pack, how hard they bank, how fast the attractors wander, how much turbulence ripples through, how strong the boundaries push, the colour of the light, the blur of the reflections, and much more. Nudge a value, reload, and watch the flock change personality. It's the fastest way to get a feel for how these forces combine — and how delicate the balance is between "graceful murmuration" and "swarm of angry bees."

**One caveat:** adding a scene is not easy. Swapping out the image is, but the simulation was built around the Kinderdijk image, and much is tuned to it: the lighting, the water and its reflections, and the masks that decide where birds may be drawn over the photo. Each scene keeps those values in one entry of `SCENES` in `starlings_gpu.html` (Kinderdijk and Waddenzee so far), and under `?debug` a tuning panel moves every one of them live and copies the result as a new entry. It *will* still take a lot of tinkering and testing. The horizon, camera and flight box are shared by every scene, so a new photo needs its horizon where these two have theirs. See "Scenes" in [`docs/commands.md`](docs/commands.md).

---

## The force budget

Every steering force is computed the same way: build a desired velocity, subtract the current one,
clamp that steer to `MAX_FORCE`, then multiply by a weight. The weighted sum is clamped **again**,
to roughly `1.41 x MAX_FORCE`.

That second clamp is the thing to understand before tuning. Because the total is capped, the
weights do not set how *hard* a force pushes - they set **what share of a fixed budget it gets**.
Doubling one weight does not add force to the flock, it takes force away from every other
behaviour. Raising cohesion far enough will pull the flock apart, not because cohesion is wrong but
because separation has been squeezed out of the budget.

With `UNIFIED_NEIGHBOR_BLEND = 1.0` (the default) the three neighbour behaviours are resolved as
ONE force: each reduces to a desired direction and an activity level, the directions are blended
with the weights as ratios, and the result steers the bird with a magnitude set by
`NEIGHBOR_BLEND_WEIGHT`, scaled by consensus (opposing demands cancel - a bird at its preferred
spacing holds station) and by urgency (a crowded neighbourhood steers harder than a lone distant
neighbour). Separation additionally overrides the blend near wing-tip contact
(`SEPARATION_OVERRIDE`): a collision is not a preference to be averaged against the others.

Under the blend the three weights are pure ratios - only their proportions matter. The older
summed model (`UNIFIED_NEIGHBOR_BLEND = 0.0`) treats them as independent force gains whose sum is
then clamped; there they are directly comparable as shares: The others are constructed differently and are described in words.

| Force | Constant | Weight | Share of the neighbour budget | What it does |
|---|---|---|---|---|
| Separation | `SEPARATION_WEIGHT` | 25.0 | ~64% | Keeps wing tips apart. Full strength at one wingspan, zero by `SEPARATION_WINGSPANS`. |
| Alignment | `ALIGNMENT_WEIGHT` | 14.0 | ~36% | Matches neighbours' heading, out to `ALIGNMENT_WINGSPANS`. Normalised by how many were found. |
| Cohesion | `COHESION_WEIGHT_BASE` | 0.0 | 0% | Pulls toward the local centroid, between `SEPARATION_WINGSPANS` and `COHESION_WINGSPANS`. Currently off. |

| Force | Constant | Behaviour |
|---|---|---|
| Boundary | `BOUNDARY_SOFT_WEIGHT_X/Y/Z` 4 / 6 / 6, `BOUNDARY_WEIGHT` 0.03 | The containment bowl. Inside the box it ramps from zero at the free-zone edge (`BOUNDARY_SOFT_START_X/Y/Z`) to full weight at the wall. Its force has no backward part: it turns a bird inward without braking it, and any slowing during the turn comes from the neighbour forces. Outside the box an exponential force (`BOUNDARY_WEIGHT`, `BOUNDARY_STRICTNESS`) is added, and that one does brake. |
| Turbulence | `BASE_TURBULENCE_WEIGHT` 0.02 | Imposed wind noise, scaled down as bird count rises. |
| Targets | `TARGET_WEIGHT` 0.2 | Two orbiting attractors that flip between attracting and repelling on independent timers. Each flip travels outward from the target at `TARGET_WAVE_SPEED_MULT` x max speed, so near birds turn before far ones. |
| Predator | `PREDATOR_WEIGHT` 15.0 | Scatter response. Deliberately large enough to swamp everything else while active. |

These are live values and move as the flock is tuned - treat the shares as a way of reading the
ratios, not as fixed numbers.

Two consequences worth keeping in mind:

- **Ratios matter, absolute values do not.** Multiplying every weight by ten changes nothing.
- **A force at zero gives its share to the others.** Turning targets off made separation and
  cohesion proportionally stronger without either constant changing.

Interaction distances are not weights and do not work this way. They are multiples of **wingspan**,
measured per pair from the two birds' own sizes, so the whole radial profile scales with the birds
and there is no absolute distance to re-tune when size or count changes:

```
1x wingspan          separation at full strength (wing tips touching)
1x -> SEP            separation falls off quadratically to zero
SEP                  separation and cohesion both zero - the comfortable spacing
SEP -> midpoint      cohesion rises to full strength
midpoint -> COH      cohesion falls back to zero
beyond COH           no separation or cohesion

0 -> ALIGN/2         alignment at full strength (it has no inner deadzone - a bird
ALIGN/2 -> ALIGN     should match its closest neighbours most of all)
beyond ALIGN         no alignment
```

All three radii are per pair, derived from the two birds' own wingspans, so they scale with the
birds automatically. `NEIGHBOR_TOPOLOGICAL` then weights closer neighbours more heavily *within*
each envelope - it multiplies the envelope rather than replacing it. It used to replace it, which
silently made all three radii dead code at `NEIGHBOR_TOPOLOGICAL = 1.0`.

## Under the hood

This is where the pride lives. Getting a quarter-million independent agents to think, turn, bank, flap, reflect, and glow at 60fps in a *web view* took a stack of deliberate tricks.

### Rendering stack

- **Three.js + raw WebGL**, driven by hand-written **GLSL shaders** for every stage.
- **GPGPU simulation** via `GPUComputationRenderer`: the entire flock's state lives in two floating-point textures — one for **position**, one for **velocity** (each up to **512 × 512 = 262,144** texels, one per bird). Each frame, fragment shaders read those textures, compute new physics, and write them back in a ping-pong buffer. **The CPU never touches a single bird.**
- A **multi-pass render pipeline**: birds are drawn to their own high-resolution, multisampled target; blurred in two separable Gaussian passes; the background and water are rendered to a second target; and everything is composited together with a custom darken/blend shader. Render targets are sized to the device's pixel ratio **capped at 2×** (`EFFECTIVE_DPR`) — matching the on-screen canvas, which is also capped at 2×. On a 3×-DPI phone this avoids ~45% of wasted fragment work in these heavy passes with no visible quality loss (the birds are multisampled and intentionally gaussian-blurred), so it stays crisp on high-DPI phones without melting them.
- Birds are a single **instanced** 3D mesh — head, body, two wings and a tail, 76 triangles indexed over ~69 unique vertices with selectively smoothed normals (rounded body and a closed, rounded wing leading edge; crisp bill, trailing edges and wing tips) — drawn in **one draw call** for all 262,144 instances, with per-bird position, heading, banking, and wing-flap computed in the vertex shader. The mesh is proportioned to a real starling: the wing tips are pinned at `x = ±4.0` because `BIRD_WINGSPAN_HALF` and every flocking radius is measured in wingspans, and holding that span at a starling's 38.2 cm sets the scale for everything else (21 cm nose to tail, 229 cm² of wing at **aspect ratio 6.3** — short and broad, not glider wings — a 6 cm tail, and a torso deeper than it is wide). The wing outline is traced from flight photos: a near-straight leading edge, a squared tip carried just behind the shoulder, and a trailing edge that bulges through the secondaries before cutting forward to the tip.
- That wing also **changes shape with what the bird is doing**. It is rigged as two hinges — the hand rotates about the wrist, the whole wing about the shoulder — so each flight mode is a set of angles on the same outline, and the modes compose. A bird flexes its wings on the **upstroke** (span ratio 0.41 — the downstroke is the spread, force-producing posture), folds them when it is fast and descending with the beat eased off (span 1.0 &rarr; 0.72, sweep 9&deg; &rarr; 48&deg;, tail furled to a spike), throws its wrists **forward** with the tail fanned when it brakes, and in a banked turn sweeps the *outer* wing forward while the inner tracks back. See **[docs/WING_MORPHING.md](docs/WING_MORPHING.md)** for the measurements and for four things the flight literature corrected.
- **Banking precedes the turn**, because that is the causal order: a bird rolls, and the tilted lift vector then bends its path. The roll answers the un-lagged steering command while the heading develops through a `BANK_LEAD_TIME` lag (0.35 s), so the bank leads the turn and the turn coasts out after the bird has levelled. The bank angle itself comes from the coordinated-turn relation `tan φ = v·ω/g`, calibrated so a real starling's 81°/s turn reads as a 60° bank, and the beat follows the flight state — slow flight and flares beat harder, shallow descents glide, banked turns stay powered. [docs/WING_MORPHING.md](docs/WING_MORPHING.md) has the measurements.

### Checking any of this

The flock lives on the GPU, so almost none of the above can be verified by reading code. The
repo ships four tools for it — replay the wing maths on the shipped mesh, sweep the pose
geometry for broken states, photograph the running sim, and read per-bird state back off the
GPU while it flies:

```bash
npm run tools:verify     # pose invariants and literature targets
npm run tools:poses      # draw the bird in a set of poses
npm run tools:shot       # screenshot the running sim (--big for close-ups)
npm run tools:measure    # measure the live flock, or A/B two builds
```

They are meant to be extended as the simulation changes — see **[docs/TESTING.md](docs/TESTING.md)**.

### Performance that tunes itself

The sunset is on screen from the very first paint — a blurred thumbnail inlined in the page, sharpening as the photo arrives — with a small loading bar over it. Everything else the start does fills that bar, one step at a time: building each of the shaders, uploading the photo to the GPU and, on a first visit, **timing your device**, so the birds appear with nothing left to stall them. To time it, Starlings renders a few real frames offscreen at the flock your screen asks for; later visits remember the answer and skip it. The flock is the point, so if your device can't fly it smoothly, the **quality** gives way, not the birds: on its very first run on a device, an old laptop, a Chromebook or a budget phone steps down, on the spot, to the highest tier that can fly the full flock, and remembers it. Only if even the lightest tier can't does the flock itself get smaller. Anything you choose with the quality buttons always wins — and it applies instantly, crossfading to the new look while the flock flies on — until the balance button hands the choice back: it times the device again, behind the same bar, and resets the speed and the flock too.

Then the sky fills the way it always has: a small flock of 250 fades in, scattered across the sunset, and more birds keep joining until the murmuration is complete.

From there Starlings spends ~3 seconds measuring your display's peak frame rate and derives a target band, then **adds birds while you have headroom and sheds them the instant frames dip** — in small per-frame increments so you never see a pop. If it hits a performance ceiling it remembers it, but it keeps probing, and the moment your device proves it can do more (you closed a background tab, the scene got simpler) it lifts the cap again. The bird count is also seeded from your **screen resolution** — more pixels, more birds — so a phone and a 4K monitor each get a flock that fits.

### Flocking without the impossible math

A naïve flock of *N* birds where everyone checks everyone is *N²* comparisons — for 262,144 birds that's **~68 billion distance checks per frame**. Impossible on normal hardware.

Instead, each bird **randomly samples a few dozen others per frame** (a bounded loop with a prime-strided, time-jittered index so that, over a second, every bird is effectively "seen" by the flock). From those samples it keeps only its handful of **nearest neighbours** and applies the three core forces to them. The result is statistically indistinguishable from true all-pairs flocking, at a *vanishing* fraction of the cost — and it's *why* a quarter-million birds is even possible in a browser.

### The forces, and the honest cheats

Each force acts within its own **radius** and carries its own weight; the shader sums them, then **caps the total acceleration** so no combination can ever fling a bird across the sky:

- **Separation, Alignment, Cohesion** — the three core principles, each with its own falloff. Separation uses a smooth quadratic ramp so birds ease apart instead of "popping"; cohesion quietly boosts itself for stragglers so lost birds hurry back.
- **Wandering attractors** — two invisible targets circle the flock on elliptical orbits, periodically swapping influence between attraction and repulsion. They give the flock somewhere to *go*, like a roost or a thermal, and per-bird jitter on the targets prevents everyone collapsing onto a single line. The simulation works without them but without a *will* of sorts, they're much less interesting. Plus, real murmurations do seem to swirl around certain areas and then be attracted to another nearby spot. This mimics that. Crucially the orbits stay **outside the volume the birds can reach** — an attractor the flock can actually arrive at makes it *burst*, since birds converge on the point, overshoot it (they can't brake), spray out the far side and get reeled back in. Kept out of reach, the same force reads as a sustained lean and stream. Each orbit is proportioned to the box's own width and depth, paced at constant speed rather than constant angular rate so it doesn't rocket along the long sides, and its depth breathes semi-randomly so no lap repeats.
- **News travels at a finite speed** — a flip used to reach every bird in the same frame, so the whole flock reversed its lean as one body: a switch being thrown, not something spreading. Now each flip emits a **front** from wherever its target was standing, expanding at a set multiple of the birds' own top speed (2x by default), and a bird keeps acting on the old instruction until that front sweeps past it. Because flips come faster than a front can cross the box, a target usually has **several fronts in the air at once** — the older one still pushing the far birds while a newer one pulls the near ones. One lure can therefore be doing opposite things to different parts of the flock at the same moment, which is what tears it into sub-flocks that later re-merge.
- **Soft boundaries** — an invisible, slightly tilted box whose size is **computed live from your screen's aspect ratio and field of view**, so the spectacle always fills the frame. The containment force starts gentle and grows **exponentially** the further a bird strays out of bounds, turning escapees back smoothly rather than bouncing them off a wall.
- **Turbulence** — a rotating 3D noise field that breathes undulation through the flock, slightly stronger near the top so the murmuration never flattens out.
- **The predator** — your touch or pointer location is projected straight into the 3D scene as a ray and birds within range flee it in the horizontal plane, with the panic fading smoothly in and out.

### Believable bodies

- **Turn-rate limiting** rotates each bird's velocity by at most a fixed angle per frame, so paths curve instead of kinking.
- **Speed clamping** keeps every bird between a min and max — no freezing, no rockets.
- **Lift-limited manoeuvring** — a wing's usable force scales with **airspeed squared**, so a slow bird is sluggish and a fast one is sharp. Only the *turning* part of each bird's force budget is limited this way; the along-track part is untouched, so cohesion still reels stragglers in at full strength. Without it the minimum turn radius is `v² / max force`, meaning **slowing down made turns tighter** — the opposite of real flight, and enough to let birds wind themselves into closed vertical loops at the bottom of the speed range. With it they still carve hard at speed, but a loop no longer closes.
- **Banking** is derived from each bird's actual sideways acceleration, blended toward its neighbours' banking for coherent rolling sheets, clamped well short of inversion and nudged back toward level — which is what keeps birds **essentially never flying upside-down**.
- **Dynamic scaling**: as the flock grows or shrinks, each bird's **size, speed, turn rate, cohesion, and turbulence all shift together** — a lone bird is large and languid; a packed quarter-million are small, quick, and tight — so the murmuration reads correctly at every density.

### Reflections from a single image

There is only **one image** in the scene — no foreground layer for the reeds, and no reflection painted into the photo. The flock is rendered a second time, cast beneath the water surface, then smeared **far more vertically than horizontally** to match the long, soft reflections of the reeds and mills already fixed in the background photograph.

That cast is deliberately **not** a true mirror. The camera is pitched up by 34°, so vertical lines in the world converge on screen the way they do in a photograph of a tall building taken from the pavement — and a true mirror image lands nearer the lens than its own bird, which perspective then throws outward: imperceptibly at the centre of the frame, badly at the edges of a wide one. Instead each bird is slid down the **camera's own up axis** by a multiple of its height over the water (`REFLECTION_DROP`), folded into the reflection pass's projection matrix. That keeps every reflection in the same screen column as the bird casting it, at any height or distance, while the water's tilt still governs how far below the surface it lands.

What sells it is the **occlusion trick**: a single background image, **no layers and no foreground images** — all mathematically applied masking. The shader reads the photograph itself at each water pixel and paints reflections only onto the **bright, peach-hued water** below the horizon, leaving anything remotely dark untouched. That one rule is what makes the birds appear to fly *behind* the windmills and the bushes on the far bank, and their reflections to slip *behind* the reeds on the near bank — the dark silhouettes simply never receive paint. The mask is deliberately **softened** rather than a hard cut, so reflections integrate smoothly with the photo's own reflections and the slightly blurry foreground reeds instead of snapping off at their edges.

The reflection pass renders a little **wider than the screen**, so the long vertical blur still has real geometry to read where the water runs off the bottom of the frame.

### Light, bloom, and the setting sun

A single warm directional light far behind the scene plays the sun. Birds receive diffuse shading, a hint of **specular** shine and **environment reflection** (sampled from the background itself), and a **forward-scattering bloom** that flares when a bird sits between you and the sun — strongest at a narrow angle, so the glow sweeps across the flock as it turns. Distance **fog**, tinted to the sky, dissolves the farthest birds into the horizon. And because the photo it lives in is soft, each bird is finished with a gentle **blur and edge falloff** so it belongs to the scene rather than sitting on top of it.

---

## Tech stack

React Native · Expo · `react-native-webview` · Three.js (r128) · WebGL · GLSL / GPGPU · Firebase Hosting (web) · Android live wallpaper service.

No backend. No network calls at runtime. Just math, light, and very many birds.
