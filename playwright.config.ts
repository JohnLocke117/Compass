import { defineConfig } from "@playwright/test"
import { mkdirSync } from "node:fs"
import { resolve } from "node:path"

// macOS 27 can deny access to Firefox's shared app data even with a temporary profile.
// Give only the test browser a separate home, outside the uploaded reports.
function firefoxOptions() {
  if (process.platform !== "darwin") return {}
  const home = resolve("node_modules/.cache/compass-firefox")
  mkdirSync(resolve(home, "Library/Application Support/Firefox/Profiles"), { recursive: true })
  return { env: { HOME: home, CFFIXED_USER_HOME: home } }
}

const baseURL = "http://127.0.0.1:6107"
export default defineConfig({
  testDir: "./tests",
  testMatch: ["browser/**/*.spec.ts", "visual/**/*.spec.ts"],
  snapshotPathTemplate: "{testDir}/visual/baselines/{arg}{ext}",
  updateSnapshots: "none",
  forbidOnly: true,
  workers: 2,
  reporter: [["list"], ["html", { open: "never" }]],
  webServer: {
    command: "npm run preview -w apps/storybook",
    url: baseURL + "/index.json",
  },
  use: {
    baseURL,
    viewport: { width: 1280, height: 800 },
    deviceScaleFactor: 1,
    colorScheme: "light",
    locale: "en-US",
    timezoneId: "UTC",
    reducedMotion: "reduce",
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
  },
  expect: {
    toHaveScreenshot: { animations: "disabled", caret: "hide", maxDiffPixels: 0, threshold: 0 },
  },
  projects: [
    { name: "chromium", use: { browserName: "chromium", channel: "chromium" } },
    {
      name: "firefox",
      use: { browserName: "firefox", launchOptions: firefoxOptions() },
      testIgnore: "**/visual/**",
    },
    { name: "webkit", use: { browserName: "webkit" }, testIgnore: "**/visual/**" },
  ],
})
