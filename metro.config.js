const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Allow Metro to bundle .html, .svg and .css files as binary assets (used by expo-asset on native:
// the HTML, the drop-in quality icons in assets/images/, and the precompiled vendor/tailwind.css —
// all copied beside the HTML on iOS). NB: .js is intentionally NOT added here (it is a source
// extension); the vendored JS libs are loaded from their CDNs on iOS instead (see App.tsx).
config.resolver.assetExts.push('html', 'svg', 'css');

// Let App.tsx discover the drop-in icon folder with require.context (no per-file requires).
config.transformer.unstable_allowRequireContext = true;

module.exports = config;
