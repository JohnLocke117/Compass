import { test, expect } from "@playwright/test"
import { openStory } from "../browser/story"
test("Workspace activity in both modes", async ({ page }, info) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await openStory(page, "patterns-workspace--activity")
  const name = "workspace-" + process.platform + ".png"
  const actual = await page
    .locator(".catalogue")
    .screenshot({ path: info.outputPath(name), animations: "disabled", caret: "hide" })
  expect(actual).toMatchSnapshot(name, { threshold: 0.01, maxDiffPixels: 0 })
})
