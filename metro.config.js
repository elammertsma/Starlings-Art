const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Allow Metro to bundle .html files as binary assets (used by expo-asset on native)
config.resolver.assetExts.push('html');

module.exports = config;
