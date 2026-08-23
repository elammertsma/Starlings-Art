/**
 * Shared contract for the platform-specific HTML resolvers.
 *
 * Metro picks the implementation by platform at bundle time:
 *   Android -> htmlSource.android.ts   (loads from android_asset; requires NOTHING)
 *   iOS     -> htmlSource.ios.ts       (require()s the master files and unpacks them)
 *
 * TypeScript doesn't understand Metro's platform extensions, so this declaration is
 * what `import { prepareHtml } from './htmlSource'` type-checks against. Metro never
 * resolves a `.d.ts`, so it has no effect on either bundle.
 *
 * WHY THE SPLIT MATTERS (this is a size fix, not just tidiness):
 * Metro walks `require()` calls statically, so any `require('./Kinderdijk.webp')`
 * reachable from the entry point is copied into EVERY platform's build — even one
 * that never executes it. Android already ships those files itself, staged into
 * android_asset by plugins/withLiveWallpaper.js, so keeping the iOS require()s in a
 * shared module made Android carry a second copy of the photo, the HTML, the icons
 * and the CSS (~3.9 MB of dead weight). Splitting the module keeps them out of the
 * Android graph entirely. Keep every asset require() in the .ios.ts file.
 */

/**
 * Prepares the simulation HTML for this platform and resolves to the `file://` URI
 * the WebView should load (no query string — the caller appends its own params).
 */
export function prepareHtml(): Promise<string>;
