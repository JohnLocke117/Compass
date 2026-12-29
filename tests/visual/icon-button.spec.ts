import { expect, test } from "@playwright/test"
import { openStory } from "../browser/story"

for (const mode of ["light", "dark"]) {
  test("IconButton states in " + mode, async ({ page }) => {
    await openStory(page, "components-actions-iconbutton--interactions")
    const group = page
      .locator('.sheet[data-compass-mode="' + mode + '"]')
      .getByRole("group", { name: "Icon button states" })
    await group.getByRole("button", { name: "Refresh" }).click()
    await page.mouse.move(0, 0)
    await group.getByRole("button", { name: "Add" }).focus()
    await page.keyboard.press("Shift+Tab")
    await expect(group.getByRole("button", { name: "Copy" })).toBeFocused()
    await expect(group).toHaveScreenshot(`icon-button-${mode}-${process.platform}.png`)
  })
}
