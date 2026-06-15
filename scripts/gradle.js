/**
 * Cross-platform Gradle wrapper launcher.
 *
 * The Gradle wrapper ships as two files: `gradlew` (POSIX sh) and `gradlew.bat`
 * (Windows). A bare `gradlew` in an npm script only resolves to `gradlew.bat`
 * on Windows — on macOS/Linux you must call `./gradlew`. This launcher picks the
 * right one for the current OS so the same `npm run build:android*` commands work
 * everywhere.
 *
 * Usage (from package.json scripts):
 *   node scripts/gradle.js <task> [moreTasks/flags...]
 *   e.g. node scripts/gradle.js bundleRelease
 *        node scripts/gradle.js assembleDebug
 *
 * Always runs from the android/ directory and forwards stdio + the exit code, so
 * a Gradle failure fails the npm script.
 */
const path = require('path');
const { spawnSync } = require('child_process');

const ANDROID_DIR = path.join(__dirname, '..', 'android');
const isWindows = process.platform === 'win32';

// Use the absolute path to the wrapper (cmd/sh won't reliably search the spawned
// cwd for a bare filename). cwd still points at android/ so Gradle locates the
// project's settings.gradle.
//
// Windows: run the .bat through cmd. POSIX: run the sh script through sh, which
// avoids relying on the executable bit (often lost on Windows-side checkouts).
const wrapper = path.join(ANDROID_DIR, isWindows ? 'gradlew.bat' : 'gradlew');
const command = isWindows ? 'cmd' : 'sh';
const baseArgs = isWindows ? ['/c', wrapper] : [wrapper];
const gradleArgs = process.argv.slice(2);

const result = spawnSync(command, [...baseArgs, ...gradleArgs], {
  cwd: ANDROID_DIR,
  stdio: 'inherit',
});

if (result.error) {
  console.error(`  gradle: failed to launch the Gradle wrapper — ${result.error.message}`);
  process.exit(1);
}

// status is null when the process was terminated by a signal; treat that as failure.
process.exit(result.status === null ? 1 : result.status);
