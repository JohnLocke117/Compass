import { expect, test } from "@playwright/test"
import { openStory } from "../browser/story"

for (const mode of ["light", "dark"]) {
  test("Button variants in " + mode, async ({ page }) => {
    await openStory(page, "components-actions-button--variants")
    const sheet = page.locator(`.sheet[data-compass-mode="${mode}"]`)
    await expect(sheet.getByRole("button")).toHaveCount(36)
    await expect(sheet).toHaveScreenshot(`button-${mode}-${process.platform}.png`)
  })
}
