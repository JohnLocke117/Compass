import { expect, test } from "@playwright/test"
import { openStory } from "../browser/story"

for (const pattern of ["report-settings", "search-and-filter"]) {
  test("Checkpoint A / " + pattern, async ({ page }, info) => {
    await page.setViewportSize({ width: 960, height: 1100 })
    await openStory(page, "patterns-checkpoint-a--" + pattern)
    await expect(page.locator(".examples")).toHaveCount(2)
    await page.locator(".catalogue").evaluate((el) => {
      el.style.minHeight = "auto"
    })
    const name = pattern + "-" + process.platform + ".png"
    // Keep the actual capture in CI artifacts for review on a new platform.
    const actual = await page.locator(".catalogue").screenshot({
      path: info.outputPath(name),
      animations: "disabled",
      caret: "hide",
    })
    expect(actual).toMatchSnapshot(name, { maxDiffPixels: 0, threshold: 0.01 })
  })
}
