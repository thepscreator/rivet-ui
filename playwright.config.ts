import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "tests",
  use: {
    baseURL: "http://127.0.0.1:5188",
    launchOptions: { executablePath: process.env.CHROMIUM_PATH },
  },
  webServer: [
    {
      command:
        "node_modules/.bin/vite preview docs --port 5188 --strictPort --host 127.0.0.1",
      url: "http://127.0.0.1:5188",
    },
    {
      command:
        "node_modules/.bin/next start next-demo --port 3188 --hostname 127.0.0.1",
      url: "http://127.0.0.1:3188",
    },
  ],
});
