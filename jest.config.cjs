module.exports = {
  preset: "react-native",
  watchman: false,
  testMatch: ["<rootDir>/native-demo/*.test.tsx"],
  transform: {
    "^.+\\.(js|tsx?)$": [
      "babel-jest",
      { presets: ["module:@react-native/babel-preset"] },
    ],
  },
  moduleNameMapper: {
    "^@thepscreator/rivet-ui/native$": "<rootDir>/ui/dist/native.js",
  },
};
