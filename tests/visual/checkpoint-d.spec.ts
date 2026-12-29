import { test, expect } from "@playwright/test"
import { openStory } from "../browser/story"

for (const mode of ["light", "dark"]) {
  test("Checkpoint D / scoped document editor " + mode, async ({ page }, info) => {
    await page.setViewportSize({ width: 960, height: 800 })
    await openStory(page, "patterns-checkpoint-d--document-access")
    await page
      .locator('.sheet[data-compass-mode="' + mode + '"]')
      .getByRole("button", { name: "Edit Plan" })
      .click()
    const input = page.getByRole("combobox", { name: "Audience" })
    await input.press("ArrowDown")
    await input.press("ArrowDown")
    const option = page.getByRole("option", { name: "Only me" })
    await expect(option).toBeVisible()
    await expect(input).toHaveAttribute("aria-activedescendant", (await option.getAttribute("id"))!)
    await page.mouse.move(0, 0)
    await page.evaluate(async () => {
      await document.fonts.ready
    })
    const name = "document-editor-" + mode + "-" + process.platform + ".png"
    const image = await page.screenshot({
      path: info.outputPath(name),
      animations: "disabled",
      caret: "hide",
    })
    // Linux rasterizes the crossing strokes of the clear icon up to four
    // channel levels apart. Keep the zero-pixel mismatch budget.
    expect(image).toMatchSnapshot(name, {
      maxDiffPixels: 0,
      threshold: process.platform === "linux" ? 0.016 : 0.01,
    })
  })
}
