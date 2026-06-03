const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Allow Metro to bundle .html and .svg files as binary assets (used by expo-asset on native:
// the HTML, and the drop-in quality icons in assets/images/ copied beside the HTML on iOS).
config.resolver.assetExts.push('html', 'svg');

// Let App.tsx discover the drop-in icon folder with require.context (no per-file requires).
config.transformer.unstable_allowRequireContext = true;

module.exports = config;
