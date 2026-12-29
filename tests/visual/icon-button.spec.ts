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
    // Linux runners differ by up to two channel levels at a rounded corner.
    // Retain zero allowed mismatched pixels after the color comparison.
    await expect(group).toHaveScreenshot(`icon-button-${mode}-${process.platform}.png`, {
      threshold: mode === "light" && process.platform === "linux" ? 0.01 : 0,
    })
  })
}
