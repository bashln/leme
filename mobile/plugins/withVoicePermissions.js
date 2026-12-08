// Ensures the microphone survives the manifest merge.
//
// Several dependencies manage android.permission.RECORD_AUDIO and one of them
// emits a `tools:node="remove"` entry, which wins at manifest-merge time and
// leaves the app without the microphone. This plugin runs last: it keeps the
// permission declared and strips any removal entry for it.
const { withAndroidManifest } = require("expo/config-plugins");

const MIC = "android.permission.RECORD_AUDIO";

module.exports = function withVoicePermissions(config) {
  return withAndroidManifest(config, (config) => {
    const manifest = config.modResults.manifest;
    const permissions = manifest["uses-permission"] ?? [];
    manifest["uses-permission"] = permissions.filter(
      (entry) => entry.$?.["android:name"] !== MIC,
    );
    manifest["uses-permission"].push({ $: { "android:name": MIC } });
    return config;
  });
};
