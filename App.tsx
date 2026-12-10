import React, { useEffect, useRef, useState } from 'react';
import { NativeModules, Platform, StatusBar, StyleSheet, View } from 'react-native';
import { WebView, WebViewMessageEvent } from 'react-native-webview';
import * as SplashScreen from 'expo-splash-screen';

// Resolves the simulation HTML for the current platform. Metro swaps in
// htmlSource.android.ts or htmlSource.ios.ts at bundle time — Android loads straight
// from android_asset, iOS unpacks the bundled copies into a cache dir. Every asset
// require() lives behind this boundary on purpose; see htmlSource.d.ts.
import { prepareHtml } from './htmlSource';

// Keep the splash screen up until the WebView signals it has painted.
SplashScreen.preventAutoHideAsync();

// Native module added by the withLiveWallpaper config plugin. Only present on Android
// dev/release builds; undefined on web and iOS, so every access is guarded.
interface LiveWallpaperModule {
  isSupported: boolean;
  openChooser(birdCount: number, quality: string, speed: number, scene: string): void;
}
const LiveWallpaper: LiveWallpaperModule | undefined =
  Platform.OS === 'android' ? (NativeModules.LiveWallpaper as LiveWallpaperModule | undefined) : undefined;

// Live wallpapers need Android 10+ (API 29) for the VirtualDisplay+WebGL path. The HTML
// reveals its "set wallpaper" button only when this flag is injected as true.
const WALLPAPER_SUPPORTED = !!LiveWallpaper?.isSupported;
const INJECTED_FLAGS = `window.__STARLINGS_WALLPAPER_SUPPORTED__ = ${WALLPAPER_SUPPORTED}; true;`;

function handleMessage(event: WebViewMessageEvent) {
  try {
    const msg = JSON.parse(event.nativeEvent.data);
    if (msg?.type === 'setLiveWallpaper' && LiveWallpaper) {
      const count = Number(msg.birdCount);
      const quality = typeof msg.quality === 'string' ? msg.quality : '';
      // 0 (or '') means "unset" for all four, so the wallpaper falls back to its own defaults
      // rather than opening at a speed the user never chose.
      const speed = Number(msg.speed);
      const scene = typeof msg.scene === 'string' ? msg.scene : '';
      LiveWallpaper.openChooser(
        Number.isFinite(count) ? count : 0,
        quality,
        Number.isFinite(speed) && speed > 0 ? speed : 0,
        scene,
      );
    }
  } catch {
    // Non-JSON messages (e.g. predator pointer events) are not for us; ignore.
  }
}

export default function App() {
  const [uri, setUri] = useState<string | null>(null);
  // WebView<{}>: react-native-webview 14 defaults its props generic to undefined, which types every prop as never.
  const webviewRef = useRef<WebView<{}>>(null);

  useEffect(() => {
    // The flags ride in on the URL because injectedJavaScriptBeforeContentLoaded is
    // unreliable with file://. ?wallpaperSupported=1 reveals the "set as live wallpaper"
    // button; ?tv=1 lets the HTML swap to D-pad remote controls on Android TV / Google TV
    // (the overlay is otherwise pointer-driven and unreachable). Platform.isTV maps to the
    // Android uiMode == 'tv'.
    const params = [WALLPAPER_SUPPORTED ? 'wallpaperSupported=1' : '', Platform.isTV ? 'tv=1' : '']
      .filter(Boolean)
      .join('&');

    prepareHtml()
      .then((base) => setUri(params ? `${base}?${params}` : base))
      .catch((err) => {
        console.error('[Starlings] Asset setup failed:', err);
      });
  }, []);

  return (
    <View style={styles.container}>
      <StatusBar hidden />
      {uri && (
        <WebView<{}>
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
