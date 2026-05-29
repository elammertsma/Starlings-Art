import React from 'react';

// On web the simulation runs as a full-viewport iframe.
// No React Native WebView needed — the HTML is served from public/.
export default function App() {
  return (
    <iframe
      src="/starlings_gpu.html"
      title="Starlings"
      allow="accelerometer; gyroscope; autoplay"
      style={{
        position: 'fixed',
        inset: 0,
        width: '100%',
        height: '100%',
        border: 'none',
        margin: 0,
        padding: 0,
        background: '#000',
      }}
    />
  );
}
