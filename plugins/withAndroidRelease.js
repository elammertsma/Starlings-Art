/**
 * Expo config plugin: Android release configuration that must survive
 * `expo prebuild --clean` (which regenerates the whole android/ folder).
 *
 * Without this, android/app/build.gradle and android/gradle.properties had to be
 * hand-edited after every regeneration. Now both concerns are reapplied automatically:
 *
 *   1. Release signing — wires app/build.gradle's release signingConfig to read
 *      credentials from Gradle properties:
 *        STARLINGS_STORE_FILE, STARLINGS_STORE_PASSWORD,
 *        STARLINGS_KEY_ALIAS,  STARLINGS_KEY_PASSWORD
 *      Put those in ~/.gradle/gradle.properties (global, outside the repo) — NEVER in
 *      the project's android/gradle.properties, which prebuild overwrites. If the
 *      properties are absent (e.g. CI without secrets), the release build falls back
 *      to debug signing instead of failing.
 *
 *   2. Debug INTERNET — the app runs fully offline (CDN scripts are vendored into
 *      android assets), so INTERNET is blocked from the release manifest via
 *      app.json `android.blockedPermissions`. Debug builds still need INTERNET to
 *      reach the Metro dev server, so we re-add it to the debug manifest only —
 *      mirroring how React Native re-adds SYSTEM_ALERT_WINDOW there.
 */
const { withAppBuildGradle, withDangerousMod } = require('@expo/config-plugins');
const fs = require('fs');
const path = require('path');

const RELEASE_SIGNING_CONFIG = `        release {
            // Credentials come from Gradle properties (set them in
            // ~/.gradle/gradle.properties, never in the repo):
            //   STARLINGS_STORE_FILE, STARLINGS_STORE_PASSWORD,
            //   STARLINGS_KEY_ALIAS, STARLINGS_KEY_PASSWORD
            if (project.hasProperty('STARLINGS_STORE_FILE')) {
                storeFile file(STARLINGS_STORE_FILE)
                storePassword STARLINGS_STORE_PASSWORD
                keyAlias STARLINGS_KEY_ALIAS
                keyPassword STARLINGS_KEY_PASSWORD
            }
        }
`;

const withReleaseSigning = (config) =>
  withAppBuildGradle(config, (cfg) => {
    let contents = cfg.modResults.contents;
    if (contents.includes('signingConfigs.release')) return cfg; // already wired (idempotent)

    const before = contents;

    // 1. Add a `release` signingConfig right after the default `debug { ... }` block.
    contents = contents.replace(
      /(signingConfigs\s*\{\s*\n\s*debug\s*\{[\s\S]*?\n\s*\}\n)/,
      (m) => m + RELEASE_SIGNING_CONFIG
    );

    // 2. Point the release *buildType* at it, but only when the signing properties are
    //    present, so a secret-less prebuild/CI still produces a (debug-signed) build.
    contents = contents.replace(
      /(buildTypes\s*\{[\s\S]*?release\s*\{[\s\S]*?)signingConfig signingConfigs\.debug/,
      "$1signingConfig project.hasProperty('STARLINGS_STORE_FILE') ? signingConfigs.release : signingConfigs.debug"
    );

    if (contents === before) {
      console.warn(
        '[withAndroidRelease] Expected anchors not found in app/build.gradle; release signing was NOT wired.'
      );
    }
    cfg.modResults.contents = contents;
    return cfg;
  });

const withDebugInternet = (config) =>
  withDangerousMod(config, [
    'android',
    (cfg) => {
      const file = path.join(
        cfg.modRequest.platformProjectRoot,
        'app',
        'src',
        'debug',
        'AndroidManifest.xml'
      );
      if (fs.existsSync(file)) {
        let xml = fs.readFileSync(file, 'utf8');
        if (!xml.includes('android.permission.INTERNET')) {
          xml = xml.replace(
            /(<manifest[^>]*>)/,
            '$1\n\n    <uses-permission android:name="android.permission.INTERNET"/>'
          );
          fs.writeFileSync(file, xml);
        }
      } else {
        console.warn('[withAndroidRelease] debug AndroidManifest.xml not found; INTERNET not re-added for dev.');
      }
      return cfg;
    },
  ]);

module.exports = (config) => withDebugInternet(withReleaseSigning(config));
