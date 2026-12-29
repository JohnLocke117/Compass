import { expect, test } from "@playwright/test"
import { openStory } from "../browser/story"

for (const pattern of ["export-activity", "access-settings"]) {
  test("Checkpoint B / " + pattern, async ({ page }, info) => {
    await page.setViewportSize({ width: 960, height: 1100 })
    await openStory(page, "patterns-checkpoint-b--" + pattern)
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
for (const mode of ["light", "dark"]) {
  test("Checkpoint B / nested selection " + mode, async ({ page }, info) => {
    await page.setViewportSize({ width: 960, height: 800 })
    await openStory(page, "patterns-checkpoint-b--access-settings")
    await page
      .locator('.sheet[data-compass-mode="' + mode + '"]')
      .getByRole("button", { name: "Edit access" })
      .click()
    await page.getByRole("combobox").click()
    await expect(page.getByRole("option", { name: "Only me" })).toBeFocused()
    await page.mouse.move(0, 0)
    const name = "nested-" + mode + "-" + process.platform + ".png"
    const actual = await page.screenshot({
      path: info.outputPath(name),
      animations: "disabled",
      caret: "hide",
    })
    expect(actual).toMatchSnapshot(name, { maxDiffPixels: 0, threshold: 0.01 })
  })
}
