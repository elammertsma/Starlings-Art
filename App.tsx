import React, { useEffect, useRef, useState } from 'react';
import { StatusBar, StyleSheet, View } from 'react-native';
import { WebView } from 'react-native-webview';
import { Asset } from 'expo-asset';
import * as FileSystem from 'expo-file-system';

// Both files are unpacked to the same cache directory so the relative
// `Kinderdijk.png` reference in the HTML resolves correctly via file://.
const CACHE_DIR = FileSystem.cacheDirectory + 'starlings/';

async function prepareNativeAssets(): Promise<string> {
  await FileSystem.makeDirectoryAsync(CACHE_DIR, { intermediates: true });

  const [htmlAsset, imgAsset] = await Promise.all([
    Asset.fromModule(require('./starlings_gpu.html')).downloadAsync(),
    Asset.fromModule(require('./Kinderdijk.png')).downloadAsync(),
  ]);

  const htmlPath = CACHE_DIR + 'starlings_gpu.html';
  await Promise.all([
    FileSystem.copyAsync({ from: htmlAsset.localUri!, to: htmlPath }),
    FileSystem.copyAsync({ from: imgAsset.localUri!, to: CACHE_DIR + 'Kinderdijk.png' }),
  ]);

  return htmlPath;
}

export default function App() {
  const [uri, setUri] = useState<string | null>(null);
  const webviewRef = useRef<WebView>(null);

  useEffect(() => {
    prepareNativeAssets()
      .then(setUri)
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
          // Allow the HTML loaded via file:// to fetch sibling file:// resources.
          allowFileAccess
          allowFileAccessFromFileURLs
          allowUniversalAccessFromFileURLs
          javaScriptEnabled
          domStorageEnabled
          mediaPlaybackRequiresUserAction={false}
          originWhitelist={['*']}
          mixedContentMode="always"
          onRenderProcessGone={() => webviewRef.current?.reload()}
          webviewDebuggingEnabled={__DEV__}
          onError={(e) =>
            console.warn('[Starlings] WebView error:', e.nativeEvent.description)
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  webview: { flex: 1, backgroundColor: '#000' },
});
