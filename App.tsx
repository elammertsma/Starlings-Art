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

async function prepareNativeAssets(): Promise<string> {
  await FileSystem.makeDirectoryAsync(CACHE_DIR, { intermediates: true });

  const [htmlAsset, imgAsset] = await Promise.all([
    Asset.fromModule(require('./starlings_gpu.html')).downloadAsync(),
    Asset.fromModule(require('./Kinderdijk.webp')).downloadAsync(),
  ]);

  const htmlPath = CACHE_DIR + 'starlings_gpu.html';

  // Stamp the version label into the HTML before caching, so iOS shows the same
  // "Version X build N" as web/Android. Values come from app.config.js via expo.extra.
  const extra = Constants.expoConfig?.extra ?? {};
  const versionLabel = `Version ${extra.versionName ?? '0.0.0'} build ${extra.versionCode ?? 1}`;
  const html = (await FileSystem.readAsStringAsync(htmlAsset.localUri!)).replace(
    /Version\s+[\w.\-]+\s+build\s+\d+/i,
    versionLabel
  );

  await Promise.all([
    FileSystem.writeAsStringAsync(htmlPath, html),
    FileSystem.copyAsync({ from: imgAsset.localUri!, to: CACHE_DIR + 'Kinderdijk.webp' }),
  ]);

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
    if (Platform.OS === 'android') {
      const base = 'file:///android_asset/starlings_gpu.html';
      setUri(WALLPAPER_SUPPORTED ? `${base}?wallpaperSupported=1` : base);
      return;
    }

    // iOS: unpack the bundled HTML (+ image) into a cache dir and load from there.
    prepareNativeAssets()
      .then(setUri)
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
