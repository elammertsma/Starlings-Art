import React, { useEffect, useRef, useState } from 'react';
import { NativeModules, Platform, StatusBar, StyleSheet, View } from 'react-native';
import { WebView, WebViewMessageEvent } from 'react-native-webview';
import { Asset } from 'expo-asset';
import Constants from 'expo-constants';
import * as FileSystem from 'expo-file-system';
import * as SplashScreen from 'expo-splash-screen';

// Keep the splash screen up until the WebView signals it has painted.
SplashScreen.preventAutoHideAsync();

// Native module added by the withLiveWallpaper config plugin. Only present on Android
// dev/release builds; undefined on web and iOS, so every access is guarded.
interface LiveWallpaperModule {
  isSupported: boolean;
  openChooser(birdCount: number, quality: string): void;
}
const LiveWallpaper: LiveWallpaperModule | undefined =
  Platform.OS === 'android' ? (NativeModules.LiveWallpaper as LiveWallpaperModule | undefined) : undefined;

// Live wallpapers need Android 10+ (API 29) for the VirtualDisplay+WebGL path. The HTML
// reveals its "set wallpaper" button only when this flag is injected as true.
const WALLPAPER_SUPPORTED = !!LiveWallpaper?.isSupported;
const INJECTED_FLAGS = `window.__STARLINGS_WALLPAPER_SUPPORTED__ = ${WALLPAPER_SUPPORTED}; true;`;

// Both files are unpacked to the same cache directory so the relative
// `Kinderdijk.webp` reference in the HTML resolves correctly via file://.
const CACHE_DIR = FileSystem.cacheDirectory + 'starlings/';

// The HTML references its libraries as local `vendor/<file>` paths (served from our own origin on
// web, staged into android_asset on Android). On iOS we unpack into a cache dir, but Metro can't
// bundle .js files as copyable assets (.js is a source extension), so the four JS libs are pointed
// back at their CDNs here — iOS's existing behavior, no offline regression. The canonical URL list
// lives in scripts/vendor.js. Tailwind ships as a precompiled .css asset and is staged locally below.
const IOS_VENDOR_CDN: Record<string, string> = {
  'vendor/three.min.js': 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js',
  'vendor/Reflector.js': 'https://unpkg.com/three@0.128.0/examples/js/objects/Reflector.js',
  'vendor/GPUComputationRenderer.js': 'https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/misc/GPUComputationRenderer.js',
  'vendor/lucide.min.js': 'https://unpkg.com/lucide@0.344.0/dist/umd/lucide.min.js',
};

// Drop-in quality icons live in assets/images/. require.context (enabled in metro.config.js)
// discovers every file there with no per-file requires, so adding an icon needs no code change.
// They're copied to CACHE_DIR/images/ below; the HTML references them as images/<file>.
// @ts-ignore - require.context is provided by Metro (transformer.unstable_allowRequireContext)
const ICON_CONTEXT = (require as any).context('./assets/images', false, /\.(svg|png|jpe?g|gif|webp)$/);

async function prepareNativeAssets(): Promise<string> {
  await FileSystem.makeDirectoryAsync(CACHE_DIR, { intermediates: true });
  await FileSystem.makeDirectoryAsync(CACHE_DIR + 'vendor/', { intermediates: true });

  const [htmlAsset, imgAsset, tailwindAsset] = await Promise.all([
    Asset.fromModule(require('./starlings_gpu.html')).downloadAsync(),
    Asset.fromModule(require('./Kinderdijk.webp')).downloadAsync(),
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

function handleMessage(event: WebViewMessageEvent) {
  try {
    const msg = JSON.parse(event.nativeEvent.data);
    if (msg?.type === 'setLiveWallpaper' && LiveWallpaper) {
      const count = Number(msg.birdCount);
      const quality = typeof msg.quality === 'string' ? msg.quality : '';
      LiveWallpaper.openChooser(Number.isFinite(count) ? count : 0, quality);
    }
  } catch {
    // Non-JSON messages (e.g. predator pointer events) are not for us; ignore.
  }
}

export default function App() {
  const [uri, setUri] = useState<string | null>(null);
  const webviewRef = useRef<WebView>(null);

  useEffect(() => {
    // Android: the withLiveWallpaper config plugin stages the HTML (with its CDN scripts
    // rewritten to locally vendored copies) plus the vendor/ and image files into android
    // assets at build time. Load it straight from there so the app runs fully offline — no
    // INTERNET permission, no network round-trip. The ?wallpaperSupported param is passed
    // via URL because injectedJavaScriptBeforeContentLoaded is unreliable with file://.
    // ?tv=1 lets the HTML swap to D-pad remote controls on Android TV / Google TV (the
    // overlay is otherwise pointer-driven and unreachable). Platform.isTV maps to the
    // Android uiMode == 'tv'.
    const tvParam = Platform.isTV ? 'tv=1' : '';

    if (Platform.OS === 'android') {
      const base = 'file:///android_asset/starlings_gpu.html';
      const params = [WALLPAPER_SUPPORTED ? 'wallpaperSupported=1' : '', tvParam].filter(Boolean);
      setUri(params.length ? `${base}?${params.join('&')}` : base);
      return;
    }

    // iOS: unpack the bundled HTML (+ image) into a cache dir and load from there.
    prepareNativeAssets()
      .then((htmlPath) => setUri(tvParam ? `${htmlPath}?${tvParam}` : htmlPath))
      .catch((err) => {
        console.error('[Starlings] Asset setup failed:', err);
      });
  }, []);

  return (
    <View style={styles.container}>
      <StatusBar hidden translucent backgroundColor="transparent" />
      {uri && (
        <WebView
          ref={webviewRef}
          source={{ uri }}
          style={styles.webview}
          onMessage={handleMessage}
          injectedJavaScriptBeforeContentLoaded={INJECTED_FLAGS}
          // Allow the HTML loaded via file:// to fetch sibling file:// resources.
          allowFileAccess
          allowFileAccessFromFileURLs
          allowUniversalAccessFromFileURLs
          javaScriptEnabled
          domStorageEnabled
          overScrollMode="never"
          mediaPlaybackRequiresUserAction={false}
          originWhitelist={['*']}
          mixedContentMode="always"
          onLoad={() => SplashScreen.hideAsync()}
          onRenderProcessGone={() => webviewRef.current?.reload()}
          webviewDebuggingEnabled={__DEV__}
          onError={(e) => {
            SplashScreen.hideAsync();
            console.warn('[Starlings] WebView error:', e.nativeEvent.description);
          }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  webview: { flex: 1, backgroundColor: '#000' },
});
