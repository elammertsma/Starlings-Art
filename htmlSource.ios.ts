/**
 * iOS: unpack the bundled simulation into a cache directory and load it from there.
 *
 * Unlike Android (which stages everything into android_asset at prebuild — see
 * htmlSource.android.ts), iOS gets its copies through Metro: the files below are
 * `require()`d as assets, bundled into the app, then written side by side into one
 * cache directory so the HTML's relative references (the scene photos `Kinderdijk.webp`
 * and `waddenzee.webp`, `vendor/tailwind.css`, `images/…`) resolve over file://.
 *
 * Every asset require() in the project belongs in THIS file. Metro resolves
 * require() statically, so anything reachable from a shared module is copied into
 * the Android build too — where it is pure dead weight, because Android already
 * ships its own copy. See htmlSource.d.ts for the full explanation.
 */
import { Asset } from 'expo-asset';
import Constants from 'expo-constants';
import * as FileSystem from 'expo-file-system/legacy';

// Everything is unpacked to the same cache directory so the relative scene photo
// references in the HTML (`Kinderdijk.webp`, `waddenzee.webp`) resolve correctly via file://.
const CACHE_DIR = FileSystem.cacheDirectory + 'starlings/';

// The HTML ships referencing its engine as a local `vendor/<file>` path (served from our own
// origin on web, staged into android_asset on Android). On iOS we unpack into a cache dir, but
// Metro can't bundle .js files as copyable assets (.js is a source extension), so the engine is
// loaded over the network here, as the three r128 files were from their CDNs: no offline
// regression. three.js no longer publishes a script that defines a global THREE, so there is no
// CDN copy to point at: the one this project builds (scripts/build-three.js) is served by the
// website, and iOS loads that. The file name carries the three.js release, so a new release is a
// new address. Tailwind ships as a precompiled .css asset and is staged locally below.
const IOS_VENDOR_CDN: Record<string, string> = {
  'vendor/three.r188.js': 'https://starlingsart.com/vendor/three.r188.js',
};

// Drop-in quality icons live in assets/images/. require.context (enabled in metro.config.js)
// discovers every file there with no per-file requires, so adding an icon needs no code change.
// They're copied to CACHE_DIR/images/ below; the HTML references them as images/<file>.
// @ts-ignore - require.context is provided by Metro (transformer.unstable_allowRequireContext)
const ICON_CONTEXT = (require as any).context('./assets/images', false, /\.(svg|png|jpe?g|gif|webp)$/);

export async function prepareHtml(): Promise<string> {
  await FileSystem.makeDirectoryAsync(CACHE_DIR, { intermediates: true });
  await FileSystem.makeDirectoryAsync(CACHE_DIR + 'vendor/', { intermediates: true });

  const [htmlAsset, imgAsset, waddenAsset, tailwindAsset] = await Promise.all([
    Asset.fromModule(require('./starlings_gpu.html')).downloadAsync(),
    Asset.fromModule(require('./Kinderdijk.webp')).downloadAsync(),
    Asset.fromModule(require('./waddenzee.webp')).downloadAsync(),
    Asset.fromModule(require('./assets/vendor/tailwind.css')).downloadAsync(),
  ]);

  const htmlPath = CACHE_DIR + 'starlings_gpu.html';

  // Stamp the version label into the HTML before caching, so iOS shows the same
  // "Version X build N" as web/Android. Values come from app.config.js via expo.extra.
  const extra = Constants.expoConfig?.extra ?? {};
  const versionLabel = `Version ${extra.versionName ?? '0.0.0'} build ${extra.versionCode ?? 1}`;
  let html = (await FileSystem.readAsStringAsync(htmlAsset.localUri!)).replace(
    /Version\s+[\w.\-]+\s+build\s+\d+/i,
    versionLabel
  );

  // Point the local vendor JS paths at their CDNs for iOS (see IOS_VENDOR_CDN above). This also
  // updates the matching <link rel="preload"> hints. vendor/tailwind.css is left local (staged next).
  for (const [local, cdn] of Object.entries(IOS_VENDOR_CDN)) {
    html = html.split(local).join(cdn);
  }

  await Promise.all([
    FileSystem.writeAsStringAsync(htmlPath, html),
    FileSystem.copyAsync({ from: imgAsset.localUri!, to: CACHE_DIR + 'Kinderdijk.webp' }),
    FileSystem.copyAsync({ from: waddenAsset.localUri!, to: CACHE_DIR + 'waddenzee.webp' }),
    FileSystem.copyAsync({ from: tailwindAsset.localUri!, to: CACHE_DIR + 'vendor/tailwind.css' }),
  ]);

  // Copy the drop-in icons into CACHE_DIR/images/ (referenced as images/<file> by the HTML).
  // Best-effort: a failure here must not block the simulation from loading.
  try {
    const imagesDir = CACHE_DIR + 'images/';
    await FileSystem.makeDirectoryAsync(imagesDir, { intermediates: true });
    await Promise.all(
      ICON_CONTEXT.keys().map(async (key: string) => {
        const asset = await Asset.fromModule(ICON_CONTEXT(key)).downloadAsync();
        const fileName = key.replace(/^\.\//, '');
        await FileSystem.copyAsync({ from: asset.localUri!, to: imagesDir + fileName });
      })
    );
  } catch (err) {
    console.warn('[Starlings] Icon copy failed (quality icons may be missing):', err);
  }

  return htmlPath;
}
