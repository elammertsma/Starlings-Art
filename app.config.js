// Dynamic Expo config: derives the version from .VERSION and the Android versionCode
// from the git commit count, on top of the static app.json (passed in as `config`).
// See scripts/version.js for the single source of truth.
const { getVersionName, getVersionCode } = require('./scripts/version');

module.exports = ({ config }) => {
  const version = getVersionName();
  const versionCode = getVersionCode();

  return {
    ...config,
    version,
    android: { ...(config.android || {}), versionCode },
    // Keep iOS build numbers moving in lockstep so they never collide on App Store uploads.
    ios: { ...(config.ios || {}), buildNumber: String(versionCode) },
    // Exposed at runtime via expo-constants so iOS can stamp the version label into the
    // HTML it loads (iOS bundles the master directly, unlike web/Android which stamp at build).
    extra: { ...(config.extra || {}), versionName: version, versionCode },
  };
};
