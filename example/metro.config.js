const path = require("path");
const { getDefaultConfig } = require("expo/metro-config");
const { withMetroConfig } = require("react-native-monorepo-config");

/**
 * Metro configuration
 * https://docs.expo.dev/versions/latest/config/metro/
 *
 * @type {import('expo/metro-config').MetroConfig}
 */
module.exports = withMetroConfig(getDefaultConfig(__dirname), {
  root: path.resolve(__dirname, ".."),
  dirname: __dirname,
});
