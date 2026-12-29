import { test, expect } from "@playwright/test"
import { openStory } from "./story"
test("ToggleButton retains its name, width and focus across keyboard activation", async ({
  page,
}) => {
  await openStory(page, "components-actions-togglebutton--options")
  for (const sheet of await page.locator(".sheet").all()) {
    const pin = sheet.getByRole("button", { name: "Pin", exact: true }).nth(1)
    const width = await pin.evaluate((el) => el.clientWidth)
    await pin.focus()
    await page.keyboard.press("Space")
    await expect(pin).toHaveAttribute("aria-pressed", "true")
    await expect(pin).toBeFocused()
    expect(await pin.evaluate((el) => el.clientWidth)).toBe(width)
    await page.keyboard.press("Enter")
    await expect(pin).toHaveAttribute("aria-pressed", "false")
  }
})
test("Link keeps inline wrapping and native Enter navigation", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 740 })
  await openStory(page, "components-actions-link--destinations")
  const link = page.getByRole("link", { name: /examples for/ }).first()
  expect(await link.evaluate((el) => el.getClientRects().length)).toBeGreaterThan(1)
  await link.focus()
  await page.keyboard.press("Enter")
  await expect(page).toHaveURL(/#examples$/)
})
