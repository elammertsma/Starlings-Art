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

> Requires `android/gradle.properties` to have `STARLINGS_STORE_FILE`, `STARLINGS_STORE_PASSWORD`, `STARLINGS_KEY_ALIAS`, and `STARLINGS_KEY_PASSWORD` set.
> See [Signing setup](#signing-setup) below.

---

## Vendor scripts (offline CDN assets)

| Command | Description |
|---|---|
| `npm run vendor` | Download CDN scripts (Three.js, Tailwind, etc.) into `assets/vendor/` for true offline support |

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

Add credentials to `android/gradle.properties` (not committed to git):

```properties
STARLINGS_STORE_FILE=../starlings-release.jks
STARLINGS_STORE_PASSWORD=your-store-password
STARLINGS_KEY_ALIAS=starlings
STARLINGS_KEY_PASSWORD=your-key-password
```
