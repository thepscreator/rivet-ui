const { getDefaultConfig, mergeConfig } = require("@react-native/metro-config");
const Metro = require("metro");
const path = require("node:path");
const config = mergeConfig(getDefaultConfig(__dirname), {
  watchFolders: [path.resolve(__dirname, "..")],
  maxWorkers: 2,
  resolver: { useWatchman: false },
  reporter: {
    update(event) {
      if (event.type === "error") console.error(event.error);
    },
  },
});
async function verify() {
  for (const platform of ["ios", "android"]) {
    const result = await Metro.runBuild(config, {
      entry: "App.tsx",
      platform,
      dev: false,
      minify: true,
    });
    if (!result.code.length) throw Error("Empty bundle");
    console.log(platform, "release bundle built");
  }
}
verify().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
