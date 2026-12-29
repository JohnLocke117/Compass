import { test, expect } from "@playwright/test"
import { openStory, checkAccessibility } from "./story"
test("Toast stays scoped and supports keyboard recovery and dismissal", async ({ page }) => {
  await openStory(page, "components-feedback-toast--examples")
  const dark = page.locator('.sheet[data-compass-mode="dark"]')
  const show = dark.getByRole("button", { name: "Show success" })
  await show.click()
  const undo = page.getByRole("button", { name: "Undo" })
  await expect(
    page.locator('[data-compass-mode="dark"]').getByRole("button", { name: "Undo" }),
  ).toBeVisible()
  await checkAccessibility(page)
  await undo.focus()
  await page.keyboard.press("Enter")
  await expect(dark.getByText("Restored")).toBeVisible()
  await show.click()
  await undo.focus()
  await page.keyboard.press("Escape")
  await expect(undo).toBeHidden()
})
test("Feedback respects reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" })
  for (const name of ["spinner", "progressbar"]) {
    await openStory(page, "components-feedback-" + name + "--examples")
    expect(
      await page
        .locator(".examples")
        .first()
        .evaluate((el) => el.getAnimations({ subtree: true }).length),
    ).toBe(0)
  }
})
