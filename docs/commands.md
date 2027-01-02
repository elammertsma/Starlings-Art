# Starlings — Commands Reference

## Development

| Command | Description |
|---|---|
| `npm run start` | Start the Expo/Metro dev server (scan QR code with Expo Go, or press `w` for a quick React-shell web dev server) |
| `npm run web` | Build the production web bundle and serve it at http://localhost:8080 (Firebase-style catch-all routing — the closest match to what ships) |
| `npm run android` | Build and run on connected Android device/emulator via Metro (requires device connected) |
| `npm run ios` | Build and run on connected iOS device/simulator via Metro |

---

## Web — Firebase Hosting

| Command | Description |
|---|---|
| `npm run build:web` | Assemble the static site into `dist/` (the simulation becomes `index.html`) |
| `npm run web` | Build `dist/` and preview it locally at http://localhost:8080 with Firebase-style routing |
| `npx serve dist` | Serve an already-built `dist/` as plain static files — **no** SPA fallback, so unknown paths 404. Prefer `npm run web` (or `firebase serve`) for an accurate preview |
| `firebase deploy --only hosting` | Deploy `dist/` to Firebase Hosting |
| `npm run build:web && firebase deploy --only hosting` | Build and deploy in one step |
| `firebase serve` | Serve Firebase Hosting locally for testing (uses `dist/`) |

---

## Android — Debug (standalone, no Metro required)

| Command | Description |
|---|---|
| `npm run build:android:debug` | Bundle JS inline and build a standalone debug APK |
| `npm run install:android` | Push the debug APK to a connected device via ADB |
| `npm run deploy:android` | Build and install in one step |

Output: `android/app/build/outputs/apk/debug/app-debug.apk`

> The debug APK is signed automatically with a local debug keystore. It runs fully offline.

---

## Android — Release (Play Store)

| Command | Description |
|---|---|
| `npm run build:android` | Build a signed release AAB (requires signing config). Run it on `main` only; it stops on any other branch |

Output: `android/app/build/outputs/bundle/release/app-release.aab`

> Requires the signing credentials in your **global** `~/.gradle/gradle.properties` — see [Signing setup](#signing-setup-one-time) below.
> The release build prints the version name + `versionCode` (see [Versioning](#versioning)) so you can confirm it won't clash with a build already in the Play Console, and **drops the `INTERNET` permission** (the app is fully offline via vendored scripts).

### Target API level

Play refuses uploads below its current minimum target API level, and raises that
minimum every year. The level lives in **`app.json`**, in the `expo-build-properties`
plugin block (`compileSdkVersion` / `targetSdkVersion` / `buildToolsVersion`) — that is
the only place to edit it. `expo prebuild` copies the values into
`android/gradle.properties`, which is generated and must not be hand-edited.

Currently **target API 36, compile API 37** (Expo SDK 58 libraries require compiling
against API 37). Raising either needs the matching platform and build-tools installed in
the Android SDK.

Run `npm run verify:android` after a release build to read the level back out of the
merged manifest, which is what Play actually inspects.

### App size

Play delivers an AAB **per device ABI**, so the number that matters is the per-device
download in the Play Console — not the size of the `.aab` file, which contains all four
architectures at once. For an `arm64-v8a` `xxhdpi` device the payload breaks down roughly as
(zip-compressed download / installed, measured on 0.65.4):

| Part | Download / installed | Notes |
|---|---|---|
| React Native + Hermes native libs | 4.2 / 13.4 MB | `libreactnative.so` alone is 6.4 MB installed; stored uncompressed |
| `classes.dex` | 2.2 / 5.3 MB | shrunk by R8 — see below |
| `assets/` (HTML, `vendor/`, photos, icons, JS bundle) | 2.1 / 3.8 MB | the whole simulation |
| `assets/scene3d/` (since 0.70.0, not in the measurement above) | about 3.2 / 4.0 MB | the 3D backdrops. Kinderdijk: its script (0.3 MB, 0.1 MB zipped, since 0.71.0, when it stopped carrying a three.js of its own) and 27 textures (2.9 MB of WebP). Waddenzee (since 0.77.0): its script alone (0.2 MB, 0.08 MB zipped); it draws its own textures |
| icons, splash, resources | 1.2 / 1.9 MB | |

That is about 9.7 MB to download and 24 MB installed. The simulation is the *small* part; the
React Native runtime dominates. Three things keep it from getting worse:

- **`prebuild:android` runs `expo prebuild --clean`.** The `withLiveWallpaper` plugin and React
  Native's bundle step only add files to `android/` and never remove them. Without `--clean`,
  photos, scripts and an old copy of the page from earlier builds stayed in `android/` and
  shipped in every release, about 5 MB of the download.

- **R8** is on for release builds (`enableProguardInReleaseBuilds` in [`app.json`](../app.json)),
  with a keep rule for `com.starlings.app.**` because the live wallpaper's classes are
  reached by name rather than by a call R8 can trace. **Smoke-test a release build on a
  device after touching the native code** — set the wallpaper, switch the quality.
- **Asset requires are platform-split** — see [`htmlSource.ios.ts`](../htmlSource.ios.ts)
  and the README. Android must never `require()` the HTML or the photo; it already ships
  them via the plugin, and Metro would happily bundle a second copy.

Further levers, in rough order of payoff: trim `vendor/three.r188.js` (765 KB, 194 KB zipped: the whole library, since the page uses it
as a global and nothing can be shaken out), or enable
`enableShrinkResourcesInReleaseBuilds` (small win here — the app has few Android
resources — and it can strip resources that are only looked up by name, so verify before
shipping).

---

## Versioning

The version is derived automatically — never hand-edit it:

- **versionName** ← the `.VERSION` file (e.g. `0.9.0`)
- **versionCode** ← the git commit count (`git rev-list --count HEAD`), a monotonically increasing integer

These are wired through [`app.config.js`](../app.config.js) into `versionName`/`versionCode` and stamped into the `Version X build N` label shown in the app (web via `sync-public.js`, Android via the live-wallpaper plugin, iOS at runtime via `expo.extra`).

| Command | Description |
|---|---|
| `npm run version:print` | Print the current version name + versionCode |
| `npm run verify:android` | After a release build, print the merged manifest's version, targetSdk, and permission list (no bundletool needed) |

> To inspect the AAB itself: `java -jar bundletool.jar dump manifest --bundle=android/app/build/outputs/bundle/release/app-release.aab` ([bundletool releases](https://github.com/google/bundletool/releases)).
> Note: re-uploading without a new commit reuses the same `versionCode` and Play will reject it — make a commit first.
> Build releases from `main`. Pull requests are squash-merged into `dev`, so `dev` has fewer commits (a lower `versionCode`) than `main`, and Play rejects a release whose `versionCode` is lower than one it already has. `npm run build:android` stops on any branch other than `main`.

---

## Vendor assets (offline libraries + Tailwind)

| Command | Description |
|---|---|
| `npm run build:three` | Pack three.js r188 and its GPUComputationRenderer add-on (the `three` dev dependency) into `assets/vendor/three.r188.js`, one classic script that defines the global `THREE` |
| `npm run build:css` | Recompile `assets/vendor/tailwind.css` from the classes used in the HTML |

> The HTML loads its libraries from local `vendor/<file>` paths on **all** platforms — no third-party CDNs on web or Android — which removes the cross-origin download waterfall and the in-browser Tailwind compile from page load. `assets/vendor/` is committed so builds are reproducible:
> - **Web:** `scripts/sync-public.js` copies `assets/vendor/` → `public/vendor/`, and `build:web` carries it into `dist/`.
> - **Android:** the live-wallpaper plugin stages `assets/vendor/` into the app's Android assets at prebuild (the release app has no `INTERNET` permission). A CDN→vendor URL rewrite remains as a backstop only.
> - **iOS:** `vendor/tailwind.css` is bundled and unpacked beside the HTML; the engine loads from `https://starlingsart.com/vendor/three.r188.js` (Metro can't bundle `.js` as copyable assets, and three.js no longer publishes a script that defines a global, so there is no CDN copy to point at).
>
> One engine: the simulation and the Kinderdijk 3D scene both run on that one `THREE`. three.js ships as ES modules only, and the Android app loads its page from `file://`, where modules do not load, so `scripts/build-three.js` packs the library into a classic script. The file is committed and the build is deterministic. Its name carries the release, because the website caches scripts for a year: for a new three.js release, change the dev dependency, the release in `scripts/build-three.js`, and the name in `starlings_gpu.html`, `htmlSource.ios.ts` and `THIRD-PARTY-NOTICES.md`.
>
> `build:three` and `build:css` run automatically before `build:web` and `prebuild:android`; run it by hand only if you change Tailwind classes and want to preview without a full build.

---

## ADB — Device management

| Command | Description |
|---|---|
| `adb devices` | List connected devices and emulators |
| `adb install -r <path.apk>` | Install (or reinstall) an APK on the connected device |
| `adb logcat` | Stream device logs |
| `adb logcat --pid=$(adb shell pidof com.starlings.app)` | Stream logs for this app only |
| `adb shell am force-stop com.starlings.app` | Force-stop the app on device |

---

## Firebase — Project management

| Command | Description |
|---|---|
| `firebase login` | Authenticate with Firebase |
| `firebase use starlings-art` | Switch active Firebase project |
| `firebase projects:list` | List all Firebase projects |
| `firebase init hosting` | (Re-)initialise Firebase Hosting config |
| `firebase init hosting:github` | Set up GitHub Actions deployment (creates service account) |

---

## Signing setup (one-time)

Generate a release keystore:

```sh
keytool -genkey -v -keystore starlings-release.jks \
  -alias starlings \
  -keyalg RSA -keysize 2048 -validity 10000
```

Add the credentials to your **global** Gradle properties at `~/.gradle/gradle.properties`
(Windows: `C:\Users\<you>\.gradle\gradle.properties`) — **not** the project's
`android/gradle.properties`. The global file survives `expo prebuild --clean` and never
enters the repo:

```properties
# Use forward slashes even on Windows (backslashes are escape chars in .properties files)
STARLINGS_STORE_FILE=C:/Users/you/keystores/starlings-release.jks
STARLINGS_STORE_PASSWORD=your-store-password
STARLINGS_KEY_ALIAS=starlings
STARLINGS_KEY_PASSWORD=your-key-password
```

The [`withAndroidRelease`](../plugins/withAndroidRelease.js) config plugin re-wires the release
`signingConfig` in `android/app/build.gradle` to read these properties on **every** prebuild, so
the regenerated `android/` folder never needs manual edits. If the properties are absent (e.g. CI
without secrets), the release build falls back to debug signing instead of failing.

> Because all native config is reapplied by config plugins, `android/` is fully disposable, and
> `npm run prebuild:android` deletes and regenerates it with `--clean` on every run. That
> re-derives signing, the SDK/Kotlin versions, the permission set, and the vendored offline assets.
> With uncommitted changes in the repo, an interactive terminal first asks whether to continue.

## Testing and inspection

| Command | What it does |
|---|---|
| `npm run tools:verify` | Pose-geometry invariants and literature targets (exits non-zero on failure) |
| `npm run tools:poses` | Render the bird in a set of poses to `temp/` |
| `npm run tools:shot` | Screenshot the running sim (`--big` for inspectable close-ups) |
| `npm run tools:measure` | Measure the live flock; `--variants=...` to A/B two builds |
| `npm run tools:clean` | Delete the `public/_m_*.html` scratch pages the tools create |

`tools:shot` and `tools:measure` need `npm run web` running in another terminal. Full guide,
including how to extend them: **[TESTING.md](TESTING.md)**.

### URL parameters

Appended to the sim's URL (e.g. `http://localhost:8080/?debug&birds=4000`):

| Parameter | Effect |
|---|---|
| `?debug` | Put a button for the debug panel top left. Without it, press and hold the bird icon for 0.7 seconds; the button is for where there is no bird icon, as in a wallpaper. See "The debug panel" below. |
| `?timescale=N` | Run the flock N times faster in wall-clock without touching a single force (0.25–4.0, default 1.7; 1.0 is the original clock). See below. |
| `?blur=N` | Velocity smear shutter fraction, 0–1. Defaults to auto, which is 0 at `timescale=1` and fully open by 2.0. `?blur=0` switches it off at any clock. |
| `?birds=N` | Start with N birds instead of the size-derived default |
| `?quality=low\|high\|ultra` | Force a rendering tier |
| `?scene=kinderdijk\|waddenzee` | Show this backdrop scene, over the one picked in the settings. An unknown name is ignored. See "Scenes" below. |
| `?scene3d=0\|low\|medium\|high` | The 3D backdrop of the scene. `0` keeps the photo on every tier. A level draws the 3D scene at that level on every tier that has one (Medium and up), whatever level the tier names, also on TV, where it is otherwise off. See "The 3D backdrop" below. |
| `?probe=0` | Skip the device probe: open on the platform's default tier (or the one picked with the quality buttons), whatever the device. See below. |
| `?instant=1` | For measuring: a start goes live with the whole flock flying and drawn, instead of 250 birds that fade in and grow. A large flock starts more tightly packed than it flies, and spreads out over its first seconds. The bird slider still grows and shrinks the flock at its usual pace. |
| `?speedtest` | With `?debug`: open the panel and run the speed test once the flock is flying, as its Speed test button does. See "Measuring on a device" below. |
| `?mp` | Start with the secret monogram revealed |
| `?tv=1` | Preview the Android TV D-pad controls in a desktop browser |
| `?wallpaper`, `?powersave` | The page as a wallpaper: set by the Android wallpaper engine, or by a site that has the starlings as its background (unleashing.tech's iframe uses `?wallpaper=1`). On the web it shows `© Eric Lammertsma` bottom right, linking to starlingsart.com. The settings' copy button (above the balance) copies one with the view's quality, flock and speed. See "The wallpaper" below. `?powersave` is the engine's alone. |
| `?cover=1`, `?load=N` | From the Android wallpaper engine alone: its last picture lies over the page while it loads, so the page starts with its whole flock (as `?instant=1`), and the number of this load, which the page gives back when it is live. See "The wallpaper" below. |

### The debug panel

One panel with a tab per area, on every quality level. Press and hold the bird icon to open it, and again
(or the cross) to close it. A tab with nothing in it is not shown, so the tabs depend on what is drawn:

| Tab | Holds | Shown |
|---|---|---|
| Info | Rows of readouts: the build and the probe's version with the time, the address, the browser, the screen and window and the FPS / Birds readout; bird size, neighbor radii, the live speed band, the flock's speed under both scale anchors; the build (BUILD), the scene (SCENE), the probe's verdict (DEVICE, CALIBRATION), PACING, PROFILE, SPEED TEST, the GPU, how it reads float textures (PRECISION) and whether every bird is present once (FLOCK). **Copy rows** puts them on the clipboard, a line each, for a bug report. | always |
| Birds | The flight's constants and the flight box (`BIRD_KNOBS`) | always |
| Colors | The birds' own colors, shine and reflection, each part its own (`PLUMAGE`; ids `plumage.wingUnder.color` and so on), and the light and haze on them | always |
| Photo | The photo's water plane, reflection and sky mask | over the photo |
| Quality | What the quality level decides about the picture, each on its own (`PICTURE_KNOBS`, ids `picture.size` and so on; see below), and with the 3D scene that scene's own quality settings | always |
| Sky, Lighting, Water, Terrain, Foliage, Windmills, Camera | The 3D scene's own settings, those the scene has. The final image's effects (exposure, bloom, glare, noise reduction, vignette, grain) are on Lighting | with the 3D scene |
| Wireframes | Lines over the picture | always |

**Reset tab** and **Reset all** go back to the shipped values. **Copy settings** copies every setting there is
now, by id, with the build, scene and quality level first. The panel is `createDebugPanel` in
`starlings_gpu.html`. The page's own settings are plain lists put together in `pageSettings`; the 3D scene's
come from its `params` (`core/params.js`). From the console: `starlingsDebug.debugPanel(true, 'Colors')` opens it on
a tab, and `starlingsDebug.scene3dSetting('birds.speed', 1.2)` reads or sets any setting by id.

The Quality tab's own settings work on birds and backdrop together, over the photo and in a 3D scene alike. Another
quality level sets them all back. Each ships by editing its source:

| Setting | Id | Source |
|---|---|---|
| Picture size (super sampling): pixels drawn for a CSS pixel, shown against the screen's; over 100% is super sampling, up to twice the screen or a 4K picture | `picture.size` | `QUALITY_MODES` `dprCap` over a photo, `pixelRatio` in the scene's `config.js` in 3D |
| Anti-aliasing (MSAA) | `picture.edges` | `QUALITY_MODES` `aaSamples` |
| Draw smaller and stretch | `picture.softness` | `QUALITY_MODES` `bgBlur` |
| Blur | `picture.blur` | `PICTURE_BLUR`; a 3D scene ships with none |
| Motion blur: stretch, trail copies, length, strength | `picture.motionBlur`, `.trailCopies`, `.trailLength`, `.trailStrength` | `QUALITY_MODES` `blurShutter`, `trailCopies`, `trailFrames`; `MOTION_TRAIL_STRENGTH` |
| Birds: soft outlines, finest shape, shadows | `picture.outline`, `.detail`, `.flockShadows`, `.birdShadows` | `BIRD_BLUR`; `QUALITY_MODES` `maxLod`, `swarmShadows`, `birdShadows` |
| Anti-aliasing over frames (TAA), sharpening (3D only) | `quality.gather`, `quality.sharpen` | `definePictureParams` in `core/post.js` of the Kinderdijk scene, for every scene |

### Measuring on a device

Three parts of the debug panel's Info tab say how a device is doing, and Copy rows picks all of them up, so a phone
can report without a console:

- **PACING** sums up the last whole ten seconds by the frames' own stamps: the frames a second as
  drawn, the usual time between two, the share of frames that took a quarter longer or shorter, the
  longest, the physics steps a frame carried, and what the frame-rate governor is holding. The FPS
  readout is a trimmed mean and can read 60 while one frame in seven takes twice as long.
- **Profile** (the button beside Copy rows) times every pass of the frame for a few seconds and writes
  the PROFILE row. The flock stutters while it runs. On a GPU every pass it reads back costs far
  more than the pass itself (ten times the frame on a Galaxy S23+), so use it to set one build or
  one setting beside another, not to read off what a frame costs.

- **Speed test** (the button beside Profile) says what each part of the frame costs on the device: the
  birds' parts and, where the 3D backdrop is on, the scene's. It times the whole frame, then the same
  frame with one part left out or made another way at a time, and writes the SPEED TEST row: milliseconds
  a frame for each, and in brackets the change against the whole frame. The parts: no birds at all, the
  flock held still (no flight), no sorting, no wing poses, the birds not drawn, the simplest and the
  fullest bird shape, no motion trail, no blur (over a photo), the swarm's shadows drawn every frame and not at
  all, the birds left out of the scene's water; then the scene's plants (none, every plant whole, the
  level below's distances), mills, ground, water, mirror image, still parts, clouds (held, every second
  frame), glare, edge smoothing and drawing size; and last half the flock, which splits the frame into a
  fixed cost and a cost for every 1,000 birds. A part that does not exist on the tier is left out.
  Frames are drawn one straight after the other into a buffer the size of the canvas, and the clock is
  read when the GPU has finished them, so a number is not held to the screen's refresh rate: a part that
  costs 1 ms shows as 1 ms on a phone that has frames to spare. A device does not keep one speed under
  such a load (a Galaxy S23+ ran the first 14 seconds 1.6 times faster than everything after them), so
  the test first runs the whole frame flat out, for 20 seconds at least and until its time holds still,
  and times nothing before that. Then each part is timed for a second or more, with the whole frame
  timed again straight after it, and is set against the whole frames either side. Where those two lie
  far apart the device changed speed in between: the part is timed again, and marked with a `?` if it
  still does. The report says how the speed settled, the range of the whole frame over the run, and
  what the same whole frame differs by from one timing to the next; a change smaller than that says
  nothing. The picture stands still and changes while it runs, one and a half to three minutes on a
  phone. It waits for the flock to stop growing first. One flight step goes with each frame, as at 60
  frames a second; the wallpaper draws fewer frames a second on the lower tiers and so carries more
  steps a frame. The numbers are for setting parts beside each other: in the loop a frame waits for the
  screen and the GPU may clock lower still. The half flock's parked birds come back sitting on other
  birds and fly apart again within seconds.
  `starlingsDebug.speedTest()` runs it from a console and resolves to the numbers, and
  `starlingsDebug.speedTestResult` keeps the last. Run it per tier: `?debug&speedtest&instant=1&quality=high`.

`?instant=1` skips the twenty seconds a large flock takes to grow.

### Scenes

The backdrop photo and everything tuned to it is a scene: an entry in `SCENES` in `starlings_gpu.html`
(Kinderdijk, the default, and Waddenzee). Each holds the water plane the reflections are drawn on, the
reflection's blur and the mask that keeps it to the bright water, the sky mask that hides the flock
behind dark shapes above the horizon (or none — Waddenzee has nothing standing there), and the birds'
sun, ambient, glow and fog. The birds fly the same in every scene: nothing in a scene reaches the flight
shaders, and the horizon, camera and flight box are shared, so every photo must put its horizon about
0.8125 of the way down.

A load opens on the scene the first script in `<head>` chooses: `?scene=` first, then the device's stored
choice (`localStorage` `starlings_scene`), then `DEFAULT_SCENE`, Kinderdijk. The settings' top row lists the
scenes in `SCENES` order (not in the wallpaper, nor on TV, whose remote cannot reach it); picking one switches it on the running page.
The loading bar comes up at once and the old scene flies on while the new one's files download (its photo,
and its 3D script and textures); then the switch is made as "Switching on the running page", below, has it.
The scene's light and masks reach the
shaders as uniforms, so the only thing built for a switch is the water reflection, and only when the two
scenes' blurs differ (it is the water shader's loop bounds). A scene without a sky mask switches the
composite's mask off with a uniform rather than another program. The choice is stored, `?scene=` in the
address follows it, and the reset button leaves it alone. The wallpaper goes by its address alone, as it shares the app's storage: "Set as
Live Wallpaper" passes the scene on screen to the Android wallpaper (`scene` in its preferences, `&scene=`
in its address), and a wallpaper set before scenes existed, which has no `scene`, stays on the Kinderdijk it was
set with (`SCENE_BEFORE_SCENES` in `StarlingsWallpaperService.kt`). `starlingsDebug.setScene('kinderdijk')`
does what the list does. Adding a scene means
its `SCENES` entry, its photo in the `<head>` script's `SCENE_PHOTOS`, a 64 × 36 placeholder in the
`#backdrop` CSS, and shipping the photo: `MASTER_FILES` in `scripts/sync-public.js` and
`htmlSource.ios.ts` (Android copies every photo beside the HTML itself).

**The 3D backdrop.** A scene can also name a real 3D scene of the same view (`scene3d` in its `SCENES`
entry; Kinderdijk and Waddenzee each have one). The tier picks what is drawn (`scene3d` in `QUALITY_MODES`): Low keeps the
photo, and Medium, High and Ultra draw the 3D scene at its own low, medium and high levels. Each 3D scene
has its own source, under [`scene3d/kinderdijk/`](../scene3d/kinderdijk/README.md) and
[`scene3d/waddenzee/`](../scene3d/waddenzee/README.md): ES modules on
three.js r188, packed without the library (they use the page's `THREE`) into one script each by `npm run build:scene3d`
(`scripts/build-scene3d.js`, also run before every web and Android build) as
`assets/scene3d/kinderdijk3d.js`, with its textures in `assets/scene3d/kinderdijk/`, and
`assets/scene3d/waddenzee3d.js`, which has no textures to fetch. All are committed,
and `sync-public.js` and the wallpaper plugin copy the folder beside the HTML.

The Waddenzee scene is built on Kinderdijk's: it imports that scene's sky, light, settings panel and final
image chain unchanged, so a change to those is a change to both, and both scripts are rebuilt. Its sky is
Kinderdijk's with other values on the same settings (two of them, wispiness and fewer clouds toward the
horizon, were added for it and are off for Kinderdijk). It draws less (one level sheet for the whole flat, no
mirror pass, no plants or mills) at the same picture sizes and cloud settings per level. On a software
renderer a frame takes about 0.76, 0.77 and 0.66 of Kinderdijk's time at the three levels; neither is timed on a
phone side by side yet.

The scene is part of the start. Where the tier the page opens on has a 3D level, the page loads that
script at once and builds the scene from the start's first step on, a part a frame, beside the page's own
steps: working out its shapes takes the main thread, compiling shaders mostly does not. It comes on once
the photo's frame is drawn, behind the photo, which stays up until the go-live and then fades out over it. Where the device probe climbs to such a tier, the scene
is built there, before the tier is timed. Either way the probe's
frames draw it, so the tier and the flock the probe settles on are what the device flies with the scene.
A scene with a 3D backdrop keeps a probe record of its own (`starlings_quality_auto_3d`), apart from the
photo scenes'. A later switch of tier or scene builds it behind the old picture (see "Switching on the running page").

The scene's shaders are started as soon as the material that needs them exists (`buildShaders()` in the
scene's `embed.js`), all at once, and waited for before the first frame. three picks a shader's variant from
the state it is asked in, so they are built into a target, with the haze applied, with a stand-in
environment map as large as the real one and with the ground's stored pictures taken as made. A change to
any of that has to keep the two in step, or the first frame quietly builds every one of them again.
To check, count the `linkProgram` calls made inside a draw: only a few small one-off passes should be left.

The flock is in the scene, not laid over a picture of it. A frame is made in this order
(`beginScene3dFrame` and `finishScene3dFrame` in `starlings_gpu.html`):

1. The scene draws itself and stops before its lens glare and final grade (`world()`). Its picture is
   still light, and its depth is kept.
2. The flock is drawn as ever, with each bird tested against the scene's depth (`s3Visible` in
   `SCENE3D_DEPTH_GLSL`): a bird is in front of what lies farther along its ray and behind what lies
   nearer, and the scene's own soft edges (the share of a pixel that is open sky or water) hide it to
   the true outline of a sail or a reed. The floating artwork is tested the same way. It is
   supersampled as the scene is: moved by a part of a pixel each frame (`shiftFlock`) and gathered over
   frames (`gatherFlock`). Each bird carries its own motion for that (`drawFlockFlow`, a small picture of
   how far the bird at each place moved), so a fast one is followed instead of smeared.
3. The flock is laid into the scene's light, and the scene finishes the frame (`finish()`): one lens
   glare, sharpening, tone curve, contrast, saturation, vignette and grain over both. The glare is made
   of the finished picture, birds in it, but the birds are laid in so that it does not lighten them
   (`veil()`, the glare of the frame before): it made dark birds look see-through against bright clouds.

Over a photo there is less to do: the birds are laid over the backdrop, and one small blur
(`softenPicture`, `PICTURE_BLUR`) softens the finished picture. Only two effects are the birds' alone, on
every quality: the motion trail and the smear of a fast bird, since nothing else moves fast enough to
have either.

One space, one lens, one camera, on every quality and in every scene: the flock is seen through one
camera (`aimFlockCamera`: `FLOCK_FOV` 43 degrees, `FLOCK_PITCH` 14 degrees up), the lens and tilt the
photos were taken with, as solved for the 3D scenes. So a flock is on the same place of the screen on
Low and on Ultra, over the photo and in the scene, and its space lies in a scene unstretched: a meter
is a meter in every direction, and up is up. The flight was tuned through a 90 degree lens tilted 34
degrees up (`CAMERA_FOV`, `CAMERA_ANGLE`), which the page used until 0.83.0. To keep the flock framed as
it was, the camera stands farther back by the ratio of the two lenses (2.56, more on an ultrawide), less
5% (`FLOCK_CLOSER`), which keeps the average bird as large. The flight and its box know nothing of it.
In a short, wide window (a phone on its side; `shortWindowFor`: all of it up to 450 CSS pixels high, none
from 620) the camera comes closer still (`SHORT_WINDOW_CLOSER`), since birds are drawn in proportion to the
window's height. On a 16:9 or wider screen the flight box is as wide as the screen at its far wall and 10%
wider at its near wall; on a 9:16 or narrower one 20% and 40% wider; in between by the shape (`boxWidthFor`). The device probe times a phone's upright flock
(`probeFlock`), so a phone gets the same tier either way up.
What was tuned at the old distances and angles (the birds' sheen and glow toward the sun) reads them
through `uLensReach` and `uLensRatio`, and the photo's water plane, laid against the photo through the
old lens, is put on the same pixels by `placeOnPhoto`. The Birds tab's "Same lens as the scene" switches
back to the old lens, to compare.

`placeFlock()` puts the flock in its scene at the start of every frame, by one rule for a photo and a 3D
scene: its place, the direction and strength of the light, the haze and the sun its shadow maps are drawn
from. A 3D scene tells those of itself through its api; for a photo they come from the scene's `space` in
`SCENES`, which holds the numbers of its 3D scene at the settings it ships with.

`scene3dMeters()` is how many meters of the scene a unit of the flock's space is. It moves the flock
nearer or farther among the mills without changing its size or place on the screen, and is worked out so
that a bird is true to size: at its distance, a bird as large as it is on the screen has a real
starling's wingspan, 0.40 m (`REAL_STARLING_WINGSPAN_M`). The birds are drawn smaller in a larger flock,
which then flies farther off. At the flock a screen starts with, the birds are some 40 to 140 m away: on
both sides of Kinderdijk's near mill (100 m) and in front of the four behind it (225 to 720 m along the
view). How near they fly is set by where they gather in the flight box (`BOUNDARY_GATHER`), which they are
drawn back to from both sides, and not by where its near side is.

One light: the scene's sun, sky light and haze light the birds (`lightFlockByScene`). The sun's
direction is the scene's, for the light on the birds and for the shade inside the flock
(`aimSunCamera`); its color and the sky light are the values `SCENES` tuned against the photo, scaled by
how far the scene's own have moved from the scene as built. In a 3D scene the plumage reflects a small
copy of the scene's own picture (`drawFlockSky`), so its sheen follows the clouds.

One haze: a bird fades as a mill does at its distance and height, by the scene's formula and settings
(`hazeFlockByScene`, `drawHazeColor`). The Sky tab's "Haze: half hidden at" sets it for all of the scene:
sky and clouds, mills, plants, land, water and birds. At the shipped settings a few percent of a bird
is hidden at 100 m.

One mirror: the water shows the birds where a mirror would (`drawFlockMirror`): they are drawn again from
the camera's place under the water, at half the size and every other frame, since ripples blur them.

Mills have barriers where the scene names them (`api.solids`, Kinderdijk's two nearest): a domed cone around
each, 1.5 times the mill's body, that pushes birds away as the flight box's edge does (`BARRIER_*`,
`placeBarriers`). It only steers; nothing sets a bird's place. The sails have none of their own. Distance,
softness and an off switch are in the Birds tab's group "Windmill barriers", the wireframe on the Wireframes tab.

The Birds tab's group "In the scene" switches haze and mirror off one by one.

Where a 3D scene's camera is moved (its settings panel), the page's camera makes the same move in the
flock's space (`followSceneCamera`).

**A new scene** gets all of this by its `space` entry in `SCENES` and, for a 3D scene, by the api the two
scenes have in `embed.js` (`lens`, `built`, `cameraMoved`, `light`, `grade`, `depth`, `ctx.uniforms`,
`setting('sky.hazeHeight')`; listed at `placeFlock`), with its water at height 0 and its materials hazed with
Kinderdijk's `kd_haze` chunk. `solids` is optional. Its lens and tilt may differ: the flock stays on the
same pixels.

One clock: the scene's time runs at the flock's speed setting (`scene3dClockRate`). On 0.5x and 0.1x
the mills, reeds, clouds and ripples slow down with the birds, and on pause they stand still;
`?timescale=` moves both alike. Only the film grain keeps flickering, as a camera's would.

One set of effects, with nothing drawn twice: while the scene is on, the water plane and its
reflections, the photo's sky mask and the composite's own blend over a finished picture are off. The
scene has the only sun, the only tone curve and grain, and real water that mirrors the flock. A bird keeps the color it has over the photo: the scene's glare stays off it, and its own
glow looking into the sun stands for the glare on it, scaled by the scene's glare setting. The flight
is untouched.

One engine: since 0.71.0 the page and the scene run on the same three.js (r188) and the same
`THREE.WebGLRenderer`. The scene draws with the page's renderer, putting back the few settings it
changes (`take()` and `give()` in `embed.js`), and its pictures and depth reach the birds' shaders as
ordinary textures.

One scene graph: everything the flock's passes draw (the page's scene with the birds, their trail and
the floating artwork, the two small scenes that read the flock back, and the cameras that look at
them) hangs from one node, the flock's stage (`flockStage`). With the 3D backdrop on, that node is a
child of the 3D scene's own tree (`adopt()`), placed so that the page's camera stands where the
scene's does and a unit of the flock's space is `scene3dMeters()` of the scene
(`followSceneCamera`). Every bird then has a place in the scene's world, and the cameras' world
matrices are the scene's. The stage is marked invisible, which keeps the scene's own cameras (its
view, its mirror image, its stored still parts, its shadows) from drawing it; the flock's passes draw
their part of the tree as the root they hand to `renderer.render()`. The birds keep a pass of their
own on purpose: the scene builds its picture from several smaller frames, and birds drawn that small
came out faint. They are drawn at the picture's full size and gathered by their own motion. Three rules follow for code in the page, and the comment at `flockStage` gives
them: shaders take a point of the flock's space to the view with `modelViewMatrix`, not `viewMatrix`;
script reads a camera's place from `camera.matrix` and projects with `projectFlock()`, not from
`camera.matrixWorld` or with `Vector3.project()`; and a camera of the stage is made one with
`stageCamera()` and aimed with `aimInFlock()`. Over a photo the stage is a tree of its own at the
identity.

Not shared: the birds cast no shadow on the scene. (The sun is under the horizon, and nothing else in the
scenes casts one either.)

One setting decides both. The tier names the 3D level and nothing else changes it: the frame-rate
governor works on the flock as it always has, and a device that cannot hold a tier's 3D level belongs on
the tier below. What the page and the scene both have, one of them decides:

| Setting | Decided by | In force |
| --- | --- | --- |
| Edge smoothing | the tier's `aaSamples` | the birds and the 3D scene use the same sample count (1 is none) |
| Softness | the tier's `bgBlur` | over a photo, the size birds and backdrop are both drawn at: 90% of the canvas on Medium, 95% on High, 100% on Ultra. In a 3D scene it scales what each frame draws of the scene (`drawScale`); the gathered picture and the birds are the canvas's size |
| Picture size | the 3D level (`pixelRatio` in the scene's `config.js`, through `pictureScale`) | the canvas's pixel ratio on a tier with a 3D level, in place of the tier's `dprCap`: the screen's ratio (2 at most) times 1, 1 and 1.5 for low, medium and high, three quarters of that on a phone, and no picture wider than 2560. In a wider window `full` takes over: on Ultra the picture there has one pixel for every CSS pixel (100% on a monitor without scaling), on High it is halfway |

Left apart on purpose: the scene's `drawScale` draws each of its frames much smaller than the canvas, and
the birds are drawn at full size. A bird is a few pixels across, and at half of that it fades away.

Wallpapers draw it too (since 0.73.0), the Android live wallpaper and one inside another site's page
alike, at the level of the tier in their address (which is then not calibrated, see below) or of the one
their own probe settles on. In battery
saver or heat the live wallpaper drops a tier (`?powersave`), so one set on Medium then shows the photo.
It is off on TV and in the iOS app (which does not ship its files), without WebGL 2, and in a run of lost
WebGL contexts. `?scene3d=` overrides, the debug panel's SCENE row shows the level
in force, and `starlingsDebug.scene3d` has the rest. While the scene is on, its settings are tabs of the
debug panel. What the tier decides of the picture (its size, the edge smoothing) is on the Quality tab, as the page's own settings.

On the Birds tab, a value found ships by editing its constant (`BIRD_KNOBS`, one row each; ids
`birds.dualSpacing`, `birds.alignReach` and so on). Most of them are compiled
into the velocity shader; while one is off its shipped value, that shader runs with uniforms in their place, so
frame times (the Speed test's too) are a little longer then than the same values would cost once shipped.
The three strengths of alignment, cohesion and separation are shares of one force: with cohesion and separation
at 0, as shipped, any alignment strength above 0 flies the same.

**Tuning one.** The debug panel's Colors and Photo tabs have a control for each of the scene's values
(`TUNE_ROWS`), applied as they move through the same uniforms a switch uses; the blur rebuilds the
water reflection once the slider rests. The panel follows a scene switch, and Reset goes back to the scene
in force's values in `SCENES`. **Copy as a SCENES entry** puts the values on the clipboard to paste over the old one.
From the console: `starlingsDebug.sceneChoice` for the scene, why it was chosen (`url`, `user` or
`default`) and its values, and `starlingsDebug.tuneScene({ water: { tilt: 9 } })` for what a slider does.

**Wireframes.** The debug panel's Wireframes tab has a checkbox for each
thing a scene is tuned against, drawn as lines over the photo or the 3D scene from the values in force:

| Checkbox | Draws |
| --- | --- |
| Water plane | The plane the reflections are drawn on, as a cyan grid. It follows the Photo tab's Water sliders as they move, and shows on Low too, which has no water. Not there in a 3D scene, which has its own water. |
| Flight box | The box the flock is held in, in green, as the flight shader has it. It resizes with the window. "Show the box" on the Birds tab is the same switch, above the sliders for the box's near and far width and height, depth, distance, elevation and tilt, where along the depth the birds gather and how far around it they fly freely (`flightBox`). |
| Sun | Where the light comes from, as a yellow ball. |
| Flock targets | The two points the flock is drawn to, red and blue, as they travel. Their orbit runs outside the flight box, so each is in view for only part of a lap. |
| Turbulence | The turbulence field's turning, as a faint ball with its axes. |

Over a photo they are drawn under the birds and kept out of the water's reflection; in a 3D scene, over the
finished picture. From the console:
`starlingsDebug.wireframes` for which are on and `starlingsDebug.setWireframe('water', true)` for what a
checkbox does. `DEBUG_WATER`, `DEBUG_SUN`, `DEBUG_TARGETS` and `DEBUG_TURBULENCE_BALL` in
`starlings_gpu.html` choose which start ticked.

### The start, and the device probe

**The start.** The first script in `<head>` chooses the scene (see "Scenes" below) and starts its photo
downloading at high priority, before the stylesheet, so whichever scene it is, one photo downloads. The
sunset is on screen from the first paint: a 64 × 36 thumbnail of the scene's photo inlined in the page's
CSS, blurred by the SVG it sits in (about 550 bytes each), with the photo itself (`#backdrop-photo`)
fading in over it once it has downloaded and decoded, off the main thread. WebGL draws that same
download: it fetches it as a blob — from the HTTP cache the page's `<img>` and preload fill, so the
browser fetches it from the network once — and decodes it off the main thread with `createImageBitmap`,
flipped as three would flip it, so its upload is a copy rather than a second decode on the main thread
(~0.3 s under software GL). Where that is not available (no `createImageBitmap` options, or no `fetch` for
a `file://` page) it is an Image of the same address, as before. The loading bar is up in the same first paint, creeping on in CSS while the
scripts download; the script takes it over where it has got to, and lets a frame reach the screen
before `init()` holds the main thread.

Then everything that takes the main thread for more than a moment gets a frame of its own and its
stretch of the bar (`STARTUP_STEPS`, run by `stepStartup()` from `animate()`): each shader program the
first frames would otherwise build all at once — the flight, sort and pose passes, the birds, the sun
maps, the trail, the water, the blur and composite, the followers' state pass — then the photo's upload
(waiting for its download and decode up to `PHOTO_WAIT_MS`, 4 s, then going on without it), then the
first frame drawn, which builds three's own program for the photo; a step with nothing to build takes no
frame.

Building a program through three holds the page until the driver has finished it, and those steps held
it for over a second — with Chrome's GPU process, which draws every page in the window, held up with
them, so a site with the starlings as its background froze while they started. Where the browser
compiles in the background (`KHR_parallel_shader_compile`), the start's first step (`stepPrebuild`)
compiles all of them there first, on the driver's threads, and the steps after it build each through
three from the driver's program cache. It gets the exact source three will build from a twin of each
material: the same flags and defines, built the same way, with shaders that do nothing, whose source
less its own shaders is the prefix three adds. `starlingsDebug.loading.prebuild` counts the programs
compiled ahead and how many three then built from exactly that source (all of them, on every tier, in
the headless checks). Without the extension the steps build them as before.
Then the device probe, when there is one (below), and the go-live: the starting flock is spawned and
a whole spatial sort runs, under the bar, in a frame drawn with the flock still invisible.
That frame and at least 15 more are the real thing, whole frames of what is about to be seen, drawn under the
photo until four in a row come in time (`stepSettle`, `SETTLE_MIN_FRAMES`). A 3D scene's first frame is by far
its longest (1.4 s in a test where the later ones took 0.05), and the crossfade used to begin on it, so it was
over before the second. The bar runs out and fades, the scene fades in over 1.2 s (`SCENE_FADE_MS`), and the
flock flies from when the bar has gone. A fade moves on by 50 ms a frame at most, so a late frame slows it and
cannot skip it. Nothing is left for the frames
after it: no shader builds, no upload, no sweep. The same sequence runs again, with the bar, after a
lost GPU context is restored, and when the reset button measures the device again (below).

**Switching on the running page.** A new scene or quality tier is made ready the same way (`beginSwap`,
`stepSwap`). The flock and the scene come to rest over 0.4 s, the picture on screen is held
(`holdPicture`), the change is made and any 3D scene built behind it, frames are drawn under it until they
come in time, and then it fades out while the flock, which is where it was, picks up speed again. The
loading bar is up meanwhile where there is a scene to load. A newer pick made meanwhile is taken in behind the
same picture. `starlingsDebug.quality` has `held` and `swap`.

The flock goes live as an organised cluster of 250 birds (`STARTING_BIRDS`, on every device and in
every mode) and grows to its count from that moment at the rate the original start did: 50 birds/s,
then 20% of the flock per second. The 250 fade in bird by
bird, scattered through the flock, over the five seconds after the bar has gone (`START_REVEAL_SECONDS`),
timed by the frames drawn so a slow first frame cannot skip any of it; the birds the growth adds fade in
at its edge, so nothing waits for the reveal. A flock of any size is drawn and flies by the same numbers: bird size,
neighbor radii, speed and turbulence are constants, so nothing about a bird changes while the flock grows.

The pretty flock is 24,000 birds (`PRETTY_NUMBER`) at 3440x1440 and above. Below that it is in proportion to the
window's width and the square root of its shorter side, each in CSS pixels times the root of the pixel ratio, and
times the quality's `prettyScale` (`prettyBirdsFor`). So a phone has about twice as many on its side as upright.

**The device probe.** On a run that has something to decide, the start runs it once the shaders are
built and the photo is up: the sim flies this device's frames at the screen's pretty flock, a window of
them per animation frame and offscreen, so the sky stays empty and the loading bar fills as it goes; the
go-live follows it, and the first birds fade in once the bar has gone. It measures only once everything
the tier draws is in place (its 3D scene built, the whole flock flying) and the frame time has settled.
Frames are drawn in windows of up to eight, one straight after the other, and the clock is read when the
GPU has finished the last (a one-pixel readback), as the speed test does: milliseconds a frame, with
nothing waiting for the screen and the CPU and the GPU overlapping as they do in the loop. A tier's first
frames are slow on any device (shaders finished at their first draw, a 3D scene painting its stored
pictures, a phone's GPU clocking up), so a count first settles, uncounted: for 40 frames and 0.6 s at least
(1.5 s for the first count of a page's load, with the page still loading), and then until its last four
windows agree with the four before them within 8%, or 5 s are up. Then seven windows are timed and the middle
one counts. A count over the budget settles once more and is timed again, and the lower of the two stands. Up
to `DEVICE_PROBE_VERSION` 10 the settling was a fixed 0.3 s: a few slow frames at the start could end it after
two of them, and a phone that runs High at 60 fps was kept on Low. Reading every frame back, as it did
before version 3, ran the CPU and the GPU one after the other and picked tiers below what a phone could fly.
The pretty flock always applies; the probe only decides what gives way if the device cannot
fly it:

- **the quality tier, on a device's first run** — the probe starts on Low and climbs. While the pretty
  flock holds 50 fps (`DEVICE_PROBE_FPS`, the governor's own floor), it goes to the next tier, builds that
  tier's 3D scene, and times the flock with it. At the first tier that does not hold 50 fps it goes back to the
  one below, whose scene fades in. (A tier that only just holds it ends the climb there.) It climbs as far as
  Ultra, on a phone too; a wallpaper as far as High. The scene's time runs while it is timed: until
  `DEVICE_PROBE_VERSION` 10 it stood still, which left out its clouds, a quarter of Ultra's frame on a phone.
  On a phone a frame of High or Ultra counts for 1.6 times what it took (`PHONE_HEAT_LOAD`), because an Adreno 740
  phone ran them 1.6 times slower once it had been busy for about 14 seconds, long after the probe is done. It used
  to jump straight to the tier a cost model expected to fit, scaled from the one tier it had timed, and
  it never steps back up: a phone's wallpaper timed High before its GPU had clocked up and went
  straight to Low, past a Medium that fitted. The tier it ends on is stored (`starlings_quality_auto`
  in localStorage), and later runs open on it. A tier picked with the quality buttons or passed as
  `?quality=` always wins and is never changed;
- **the bird count, only when the tier cannot give** — Low, or a tier the visitor chose: the
  frame-rate governor's cap is set to what does hold 50 fps (never below `MIN_BIRDS`, 250, which is
  also the governor's own floor and the bird slider's), so the flock grows only that far.

Either way the governor's cap starts at what the probe timed — the pretty flock, or the cap — not at
its default for an unmeasured device (a tenth of the maximum, 6,554 on a phone), so the flock grows
straight there instead of waiting for the governor to climb.

What it finds is stored with the tier: per tier, the pretty flock it timed and the cap, if it needed
one. A later run on that tier with a screen no more than a tenth bigger has nothing to decide, so it
skips the probe, applying the stored cap (the bar still shows the rest of the start). A tier chosen
with the quality buttons, or a bigger screen, is timed once more the next time the page loads.

**The reset button** (the balance, beside the bird slider) hands everything back to the probe: the
flock fades out, the tier goes back to Low, the visitor's choice and what the probe
stored are forgotten, and the probe measures the device again behind the loading bar, as on a first
visit. The speed and the screen's pretty flock are reset with it, and the flock starts again once it
is done. From the console: `starlingsDebug.recalibrate()`.

Open the debug panel's Info tab for the CALIBRATION row, or the console, for what it measured: a line for each tier, how long and
how many frames it settled, every window it timed, and what kept it from going higher. It is stored with the
result, so a later load shows it too, and **Copy rows** takes it along. The DEVICE row has it in short; `starlingsDebug.deviceProbe` has each tier it timed (`steps`), or `stored: true` on a run that
took an earlier one's result, with the build that timed it (the DEVICE row's `stored … by …`), and
`starlingsDebug.loading` the bar and the start's step in progress. The BUILD row, and the first line
of what **Copy rows** copies, name the app's version and the probe's (`DEVICE_PROBE_VERSION`). A copy the
build has not stamped, such as the source file itself, keeps the placeholder `Version 0.0.0 build 0`
and reads as `unknown build`.
It never resizes an explicit
`?birds=N` flock, so with both `?birds=` and `?quality=` in the URL it does not run at all — the Android
wallpaper's URL always has both. To see a first run again, clear the site's storage (or run
`localStorage.removeItem('starlings_quality_auto')` and `localStorage.removeItem('starlings_quality')`)
and reload.

**The wallpaper.** With `?wallpaper` the page has no controls and no frame-rate governor: its flock is
`?birds=N`, or the screen's pretty flock. One whose URL names the tier, as the Android wallpaper's always
does, is never probed: it starts with that tier, and with the flock named, the one an earlier probe of
that tier found, or the pretty flock.

The Android engine lays the wallpaper's last picture over the page while it loads (since 0.76.0). It
copies the window (`PixelCopy`) each time the wallpaper goes out of view, and before a reload for battery
saver or heat, and writes a JPEG to the app's private `no_backup/wallpaper_pictures`, one for each set of
scene, quality, flock and size, the newest four. The page calls `StarlingsHost.live(load)` once its whole
flock is flying (under a picture, once it has flown `COVER_FLY_MS`), and the picture fades out over it. A page
that never calls is shown after a minute. No picture is taken before that call.

A wallpaper whose URL names neither the tier nor the flock —
a site's background, such as unleashing.tech's `?wallpaper=1` — is sized by the probe for **two thirds
of the device**, a third left to the page around it:

- it opens on High — a tier lower than the page on a desktop, the page's own on a phone — and steps
  down from there as the probe above does;
- a frame counts for one and a half times what it took (`WALLPAPER_PROBE_LOAD`), at the frame rate the
  wallpaper draws at: its tier's `wallpaperFps` in whole refreshes of the screen (below), never above nine
  tenths of the screen's rate (`PROBE_SCREEN_PACE`), which the probe times first from the frames' own timestamps;
- it times the device as the page's probe does, warm-up and all. It first went easier on the page
  around it, resting between its windows, drawing only every other frame of its warm-up, and ending a
  count early where a warm-up window 0.3 s in took three times a frame's budget. But a phone's GPU
  clocks down whenever it rests and has not clocked up by then: an Adreno 740 timed that way came out
  at Low, a tier below the Medium that fitted. A step down compiles the new tier's flight shader in the
  background first;
- what it finds is stored apart from the page's (`starlings_quality_auto_wallpaper`, and with the 3D
  backdrop `starlings_quality_auto_wallpaper_3d`). In another
  site's frame the browser keeps that per site, so each site's visitors are measured once.

A wallpaper draws at its tier's `wallpaperFps` (Low 30, Medium 40, High 60, Ultra 120) in whole
refreshes of the screen: each frame comes the nearest whole number of refreshes after the last, the
larger number on a tie (`wallpaperRefreshes`), so every frame is on screen for as long as the one
before. On a 144 Hz screen High draws every second refresh, 72 fps; Medium on a 60 Hz screen every
second, 30 fps; on a 90 Hz one, 45. It used to draw once a frame's interval had passed, which is every
third refresh of a 144 Hz screen (48 fps for High) and could slip to every second whenever a callback
ran late. A wallpaper inside another site's page (an iframe) takes 60 fps at most as its rate
(`WALLPAPER_EMBED_FPS`), whatever its tier's (Ultra's 120 caps nothing on a 60 Hz screen); one that is
a page of its own, like the Android wallpaper, keeps its tier's. `starlingsDebug.wallpaper` shows
whether it is embedded, the tier's rate (`fps`), the rate that comes to on this screen (`drawFps`), the
screen's refresh rate (`refreshFps`) and the one the probe timed (`screenFps`).

On the web a wallpaper shows a small `© Eric Lammertsma` in the bottom-right corner, where the info icon
would be, linking to starlingsart.com; the Android live wallpaper, a `file://` page, does not. The
page's settings carry a copy button above the balance (web only — the app has its own live wallpaper
button), which copies this view's address as a wallpaper's: `?wallpaper=1` with the scene, the quality, the flock
and the speed it is flying (`?scene=`, `?quality=`, `?birds=`, and `?speed=` unless it is 1), `?mp=1` if the
monogram is out, and whatever else the address carries, such as `?timescale=` — so the probe sizes
nothing and the wallpaper flies what the page did. For a desktop wallpaper app or another site's
background.

**Switching quality.** The quality buttons (in the settings, above the speed slider) and the TV
remote's Up/Down switch the tier on the running page — no
reload, and the flock flies on — with a short crossfade from the old tier's last frame
(`QUALITY_FADE_MS`). Every tier flies on the same velocity shader since 0.95.0; what follows is for one that
has its own (a tier with another `numNeighbors`, or a slider of the Birds tab off its shipped value). Where the browser
has `KHR_parallel_shader_compile`, the ones the start did not build are compiled in the background
once the flock is flying, one at a time, so even a tier's first switch commits within a frame or two.
A switch that comes before its shader is ready waits for it with the old tier still flying (the
buttons show the new tier at once). Without the extension, the compile happens at the switch and shows
as a brief hold on the old frame before the crossfade. The passes only some tiers draw (water, sun
maps, trail) still compile at the first switch into a tier that draws them. Every tier's shader is
kept once built, so switching back is immediate. From the console: `starlingsDebug.setQuality('low')`,
and `starlingsDebug.quality` for the tier, its source, whether a switch is compiling or fading, and the
background build (`buildingAhead`, `builtAhead`). The live wallpaper still takes its tier from its URL
and reloads for a new one.

### `?timescale` — how fast the flock flies

The drawn bird is about 2.8x the size of a real starling (deliberately — a life-size one is
invisible at flock distance), and the flock covers ~10 wingspans per second where a real
murmuration covers ~30. So the sim reads as a one-third-speed replay. `?timescale` fixes that
by scaling **time**, not speed.

That distinction is the whole point. Scaling the speed band multiplies velocity by *k* and
leaves acceleration alone, so the minimum turn radius (`v² / MAX_FORCE`) goes as *k²* — at
*k* = 2.9 that is 8.4x wider turns inside a boundary box that did not grow, and the birds fly
straight through it. Scaling time gives velocity ×*k* **and** acceleration ×*k²*, which leaves
every trajectory identical in space and simply traverses it faster. No force, radius or weight
changes, so there is nothing to retune.

Open `?debug&timescale=2` and watch the **SPANS/S** row — body lengths per second, a pure ratio
of world quantities, and so the one number no choice of scale anchor can argue with. A real
starling cruises near 30.

| `?timescale` | physics rate | `uDelta` | SPANS/S (cruise) |
|---|---|---|---|
| 1.0 | 60 Hz | 1.00 | 10 |
| 1.5 | 60 Hz | 1.50 | 15 |
| 1.7 (default) | 68 Hz | 1.50 | 17 |
| 2.0 | 80 Hz | 1.50 | 20 |
| 2.9 | 116 Hz | 1.50 | 29 |

The dial buys the first 1.5x by integrating further per step, which is free, then pays for the
rest with extra physics steps, which is close to linear in GPU cost. It splits there because
coarser integration eventually lets birds pass through thin things: travel per step is 0.28
wingspans at 1.0 and 0.86 at 2.9, against a collision core of one wingspan that a *closing*
pair covers twice as fast. `TIME_SCALE_MAX_UDELTA` in the source is that cap.

The steps come at that fixed rate whatever the screen's, so a frame seldom lands on one. Each bird is
drawn where it is when its frame is seen: carried on along its velocity from the flock's last step, by
the time since that step (`uAhead` in the bird shader, never more than a step's travel, about a third
of a wingspan). The flock then moves evenly at any frame rate. It used to be drawn where the last step
left it, so at 68 steps a second a 60 Hz screen moved it two steps one frame in eight, a 120 Hz one
moved it on some frames and not on others, and a wallpaper's 48 fps on a 144 Hz screen moved it one
step or two by turns.

The panel's two **MPH** rows move in opposite directions: you cannot have a life-size bird, a
real starling's airspeed and one *g* at the same time (three constraints, two free
parameters), so the gravity-anchored reading falls as the bird-anchored one rises. They cross
near 1.7.

### Why a high `?timescale` reads as insects

Scaling every rate by *k* is the definition of playing footage at *k*×, so a uniformly scaled
flock cannot help but look like fast-forward. Three things make it look specifically like a
swarm, and two of them are now fixed:

- **The wingbeat aliased.** 3 Hz scaled to 2.9× is 8.7 Hz, which at a 60 Hz display is 6.9
  frames per beat — near Nyquist. Blurred, strobing wings are the visual signature of an
  insect. `TIME_SCALE_FLAP` at 0.0 pins the beat to wall-clock, which is also what the biology
  says: wingbeat frequency is near enough independent of airspeed. It is currently 1.0, so the
  beat follows the clock and the speed slider (`FLAP_RATE_HZ` × `TIME_SCALE` in wall-clock).
- **Attitude snapped.** Roll-in went 350 ms → 121 ms; a starling takes ~250 ms at any speed.
  `TIME_SCALE_ROLL` pins that too. Measured, this also drops the lateral-acceleration proxy
  15.8% — real, but small against the problem below.
- **Nothing was blurred.** At 2.9× a bird crosses 0.71 of its own wingspan per displayed frame
  with perfectly sharp edges, where real footage at 0.50 spans/frame is smeared by the
  shutter. `?blur` is that shutter.

What is **not** fixed is the g-load, which goes as *k²*: ~1.0 g at 1.0, 3.9 g at 2.0, 8.3 g at
2.9, against 1–3 g for a bird and 10–20 g for a fly. That needs a wider turn radius (a lower
`MAX_FORCE`), which is a flocking change, not a clock one — the sim's minimum turn radius is
8.8 wingspans where a real starling's *hardest* 60° bank is 21. Until that moves, keep
`?timescale` at or under about 2.2.
