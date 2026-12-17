import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./tests/browser",
  workers: 1,
  forbidOnly: true,
  outputDir: "reports/browser-results",
  reporter: [
    ["list"],
    ["html", { outputFolder: "reports/html", open: "never" }],
    ["json", { outputFile: "reports/browser.json" }],
    ["junit", { outputFile: "reports/browser.xml" }],
  ],
  use: {
    channel: process.env.TEST_CHANNEL || undefined,
    baseURL: process.env.TEST_BASE_URL || "http://127.0.0.1:3000",
    serviceWorkers: "block",
    screenshot: "only-on-failure",
    trace: "retain-on-failure",
  },
});
