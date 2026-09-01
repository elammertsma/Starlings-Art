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

// AGP 8.3+ nests the merged manifest under the task that produced it; older AGP wrote it
// straight into the variant folder. Check both so this keeps working across AGP upgrades.
const MANIFEST_CANDIDATES = [
  'android/app/build/intermediates/merged_manifests/release/processReleaseManifest/AndroidManifest.xml',
  'android/app/build/intermediates/merged_manifests/release/AndroidManifest.xml',
].map((rel) => path.join(ROOT, rel));

const MANIFEST = MANIFEST_CANDIDATES.find((f) => fs.existsSync(f));

console.log(`Expected from sources: version ${getVersionName()}, versionCode ${getVersionCode()}`);

if (!MANIFEST) {
  console.log('\nNo merged release manifest yet. Looked in:');
  MANIFEST_CANDIDATES.forEach((f) => console.log(`  ${f}`));
  console.log('Run "npm run build:android" first.');
  process.exit(0);
}

const xml = fs.readFileSync(MANIFEST, 'utf8');
const versionCode = (xml.match(/android:versionCode="(\d+)"/) || [])[1];
const versionName = (xml.match(/android:versionName="([^"]*)"/) || [])[1];
const perms = [...xml.matchAll(/uses-permission[^>]*android:name="([^"]+)"/g)].map((m) => m[1]);

// targetSdk comes from the merged manifest rather than gradle.properties: this is the value
// AGP actually baked into the bundle, and it is what the Play Console checks on upload.
const minSdk = (xml.match(/android:minSdkVersion="(\d+)"/) || [])[1] || '(unknown)';
const targetSdk = (xml.match(/android:targetSdkVersion="(\d+)"/) || [])[1] || '(unknown)';

console.log('\nMerged release manifest:');
console.log(`  versionName = ${versionName}`);
console.log(`  versionCode = ${versionCode}`);
console.log(`  minSdk      = ${minSdk}`);
console.log(`  targetSdk   = ${targetSdk}`);
console.log(`  permissions (${perms.length}):`);
perms.forEach((p) => console.log(`    - ${p}`));

const internet = perms.includes('android.permission.INTERNET');
console.log(`\n  INTERNET in release: ${internet ? 'YES — unexpected, the app should be offline!' : 'no'}`);
