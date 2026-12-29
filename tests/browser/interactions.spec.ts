import { test, expect } from "@playwright/test"
import { openStory, checkAccessibility } from "./story"

test("each preview persists its own mode", async ({ page }) => {
  await openStory(page, "components-theme--provider")
  const choices = page.getByRole("combobox", { name: "Mode preference" })
  await expect(choices).toHaveCount(2)
  await choices.first().selectOption("dark")
  await choices.last().selectOption("light")
  await page.reload()
  await expect(choices.first()).toHaveValue("dark")
  await expect(choices.last()).toHaveValue("light")
})

for (const mode of ["light", "dark"]) {
  test(mode + " portal announces its heading and restores keyboard focus", async ({ page }) => {
    await openStory(page, "patterns--scoped-portal")
    const trigger = page
      .locator(`.sheet[data-compass-mode="${mode}"]`)
      .getByRole("button", { name: "Open dialog" })
    await trigger.focus()
    await page.keyboard.press("Enter")
    const dialog = page.getByRole("dialog")
    await expect(dialog).toHaveAccessibleName(mode + " mode")
    await expect(dialog.getByRole("button", { name: "Close dialog" })).toBeFocused()
    await expect(page.locator(".portal:has(dialog[open])")).toHaveAttribute(
      "data-compass-mode",
      mode,
    )
    await checkAccessibility(page)
    await page.keyboard.press("Escape")
    await expect(dialog).toBeHidden()
    await expect(trigger).toBeFocused()
  })
}

test("the narrow preview stacks both modes and respects reduced motion", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 720 })
  await openStory(page, "introduction--overview")
  const [light, dark] = await page
    .locator(".sheet")
    .evaluateAll((sheets) => sheets.map((sheet) => sheet.getBoundingClientRect().top))
  expect(light).toBe(0)
  expect(dark).toBeGreaterThan(0)
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320)
  await expect(page.locator(".dial").first()).toHaveCSS("animation-name", "none")
})

test.describe("touch", () => {
  test.use({ hasTouch: true, viewport: { width: 390, height: 844 } })
  test("the portal can be opened and dismissed by touch", async ({ page }) => {
    await openStory(page, "patterns--scoped-portal")
    await page.getByRole("button", { name: "Open dialog" }).first().tap()
    const dialog = page.getByRole("dialog")
    await expect(dialog).toBeVisible()
    await dialog.getByRole("button", { name: "Close dialog" }).tap()
    await expect(dialog).toBeHidden()
  })
})
