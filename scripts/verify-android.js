/**
 * Sanity-checks what the most recent RELEASE build will ship — version, versionCode,
 * targetSdk and the final (merged) permission list — without needing bundletool.
 * Run after `npm run build:android`.
 *
 * For the AAB itself you can also use bundletool (see README), but the merged manifest
 * below is the authoritative source for permissions/version baked into that AAB.
 */
const fs = require('fs');
const path = require('path');
const { getVersionName, getVersionCode } = require('./version');

const ROOT = path.join(__dirname, '..');
const MANIFEST = path.join(
  ROOT,
  'android/app/build/intermediates/merged_manifests/release/AndroidManifest.xml'
);
const GRADLE_PROPS = path.join(ROOT, 'android/gradle.properties');

console.log(`Expected from sources: version ${getVersionName()}, versionCode ${getVersionCode()}`);

if (!fs.existsSync(MANIFEST)) {
  console.log(`\nNo merged release manifest yet at:\n  ${MANIFEST}`);
  console.log('Run "npm run build:android" first.');
  process.exit(0);
}

const xml = fs.readFileSync(MANIFEST, 'utf8');
const versionCode = (xml.match(/android:versionCode="(\d+)"/) || [])[1];
const versionName = (xml.match(/android:versionName="([^"]*)"/) || [])[1];
const perms = [...xml.matchAll(/uses-permission[^>]*android:name="([^"]+)"/g)].map((m) => m[1]);

let targetSdk = '(unknown)';
if (fs.existsSync(GRADLE_PROPS)) {
  targetSdk = (fs.readFileSync(GRADLE_PROPS, 'utf8').match(/android\.targetSdkVersion=(\d+)/) || [])[1] || targetSdk;
}

console.log('\nMerged release manifest:');
console.log(`  versionName = ${versionName}`);
console.log(`  versionCode = ${versionCode}`);
console.log(`  targetSdk   = ${targetSdk}  (from gradle.properties)`);
console.log(`  permissions (${perms.length}):`);
perms.forEach((p) => console.log(`    - ${p}`));

const internet = perms.includes('android.permission.INTERNET');
console.log(`\n  INTERNET in release: ${internet ? 'YES — unexpected, the app should be offline!' : 'no'}`);
