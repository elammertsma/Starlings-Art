import React, { useEffect, useRef, useState } from 'react';
import { NativeModules, Platform, StatusBar, StyleSheet, View } from 'react-native';
import { WebView, WebViewMessageEvent } from 'react-native-webview';
import { Asset } from 'expo-asset';
import * as FileSystem from 'expo-file-system';
import * as SplashScreen from 'expo-splash-screen';

// Keep the splash screen up until the WebView signals it has painted.
SplashScreen.preventAutoHideAsync();

// Native module added by the withLiveWallpaper config plugin. Only present on Android
// dev/release builds; undefined on web and iOS, so every access is guarded.
interface LiveWallpaperModule {
  isSupported: boolean;
  openChooser(birdCount: number): void;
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
  await Promise.all([
    FileSystem.copyAsync({ from: htmlAsset.localUri!, to: htmlPath }),
    FileSystem.copyAsync({ from: imgAsset.localUri!, to: CACHE_DIR + 'Kinderdijk.webp' }),
  ]);

  return htmlPath;
}

function handleMessage(event: WebViewMessageEvent) {
  try {
    const msg = JSON.parse(event.nativeEvent.data);
    if (msg?.type === 'setLiveWallpaper' && LiveWallpaper) {
      const count = Number(msg.birdCount);
      LiveWallpaper.openChooser(Number.isFinite(count) ? count : 0);
    }
  } catch {
    // Non-JSON messages (e.g. predator pointer events) are not for us; ignore.
  }
}

export default function App() {
  const [uri, setUri] = useState<string | null>(null);
  const webviewRef = useRef<WebView>(null);

  useEffect(() => {
    prepareNativeAssets()
      // Pass support as a URL param too — Android's injectedJavaScriptBeforeContentLoaded
      // is unreliable with file://, but URLSearchParams is always available at load.
      .then((htmlPath) => setUri(WALLPAPER_SUPPORTED ? `${htmlPath}?wallpaperSupported=1` : htmlPath))
      .catch((err) => {
        console.error('[Starlings] Asset setup failed:', err);
        // Fallback to the live site if local setup fails.
        setUri('https://www.unleashing.tech/starlings_gpu.html');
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
