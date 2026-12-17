import { defineConfig } from "@playwright/test";
import { existsSync } from "node:fs";

// Windows lab machines may already have Chrome installed.
const localChrome = process.platform === "win32" &&
  existsSync(process.env.ProgramFiles + "/Google/Chrome/Application/chrome.exe");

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
    channel: process.env.TEST_CHANNEL || (localChrome ? "chrome" : undefined),
    baseURL: process.env.TEST_BASE_URL || "http://127.0.0.1:3000",
    serviceWorkers: "block",
    screenshot: "only-on-failure",
    trace: "retain-on-failure",
  },
});
