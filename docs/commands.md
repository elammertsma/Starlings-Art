# Starlings — Commands Reference

## Development

| Command | Description |
|---|---|
| `npm run start` | Start Metro dev server (scan QR code with Expo Go) |
| `npm run web` | Start web dev server at localhost:8081 |
| `npm run android` | Build and run on connected Android device/emulator via Metro (requires device connected) |
| `npm run ios` | Build and run on connected iOS device/simulator via Metro |

---

## Web — Firebase Hosting

| Command | Description |
|---|---|
| `npm run build:web` | Export static web bundle to `dist/` |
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
| `npm run build:android` | Build a signed release AAB (requires signing config) |

Output: `android/app/build/outputs/bundle/release/app-release.aab`

> Requires the signing credentials in your **global** `~/.gradle/gradle.properties` — see [Signing setup](#signing-setup-one-time) below.
> The release build prints the version name + `versionCode` (see [Versioning](#versioning)) so you can confirm it won't clash with a build already in the Play Console, and **drops the `INTERNET` permission** (the app is fully offline via vendored scripts).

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

---

## Vendor scripts (offline CDN assets)

| Command | Description |
|---|---|
| `npm run vendor` | Download CDN scripts (Three.js, Tailwind, etc.) into `assets/vendor/` for true offline support |

> Run this **once** (and re-run if the CDN list changes). The release Android app has no `INTERNET` permission, so it relies on these vendored copies — the live-wallpaper plugin rewrites the HTML's CDN `<script>` URLs to the local `assets/vendor/` files and stages them into the app's Android assets at prebuild. Consider committing `assets/vendor/` so builds are reproducible. The web build keeps the CDN URLs.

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

> Because all native config is now reapplied by config plugins, `android/` is fully disposable —
> `npx expo prebuild -p android --clean` is safe to run anytime and re-derives signing, the
> SDK/Kotlin versions, the permission set, and the vendored offline assets.
