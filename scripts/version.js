/**
 * Single source of truth for the app's version label.
 *
 *   versionName = contents of the .VERSION file (e.g. "0.9.0")
 *   versionCode = number of commits on HEAD (`git rev-list --count`), a monotonically
 *                 increasing integer suitable for Android versionCode / the Play Console.
 *
 * Consumed by:
 *   - app.config.js            -> expo.version + expo.android.versionCode (baked at prebuild)
 *   - scripts/sync-public.js   -> stamps the label into public/starlings_gpu.html (web)
 *   - plugins/withLiveWallpaper -> stamps it into the android_asset HTML (app + wallpaper)
 *   - `npm run version:print` / the build scripts -> shows the values before building
 *   - `npm run build:android` runs it with --release, which refuses any branch but main
 *
 * The master starlings_gpu.html keeps a placeholder ("Version 0.0.0 build 0", which its
 * ?debug panel reads as an unknown build); the real values are stamped into the generated
 * copies at build time, so nothing needs manual edits and the tracked master never churns.
 */
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const ROOT = path.join(__dirname, '..');

function getVersionName() {
  try {
    return fs.readFileSync(path.join(ROOT, '.VERSION'), 'utf8').trim() || '0.0.0';
  } catch {
    return '0.0.0';
  }
}

function getVersionCode() {
  try {
    const n = parseInt(execSync('git rev-list --count HEAD', { cwd: ROOT }).toString().trim(), 10);
    return Number.isFinite(n) && n > 0 ? n : 1;
  } catch {
    return 1;
  }
}

// Replace the "Version X.Y.Z build N" label in the simulation HTML with the live values.
function applyVersionToHtml(html) {
  const label = `Version ${getVersionName()} build ${getVersionCode()}`;
  return html.replace(/Version\s+[\w.\-]+\s+build\s+\d+/i, label);
}

module.exports = { getVersionName, getVersionCode, applyVersionToHtml };

if (require.main === module) {
  // Release builds must come from main: dev is squash-merged, so it has fewer commits (a lower
  // versionCode) than main, and Play rejects a release whose versionCode is below one it already has.
  if (process.argv.includes('--release')) {
    const branch = execSync('git branch --show-current', { cwd: ROOT }).toString().trim();
    if (branch !== 'main') {
      console.error(`  Release builds must be made from main, not "${branch}". Run "git checkout main" and "git pull", then build again.`);
      process.exit(1);
    }
  }
  const name = getVersionName();
  const code = getVersionCode();
  console.log('────────────────────────────────────────────');
  console.log(`  Starlings version  : ${name}`);
  console.log(`  Android versionCode: ${code}   (= git commit count)`);
  console.log(`  HTML label         : Version ${name} build ${code}`);
  console.log('  → Upload only if versionCode is HIGHER than the');
  console.log('    last build already in the Play Console.');
  console.log('────────────────────────────────────────────');
}
