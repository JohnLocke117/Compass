import { test, expect } from "@playwright/test"
import { openStory, checkAccessibility } from "./story"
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

test("single selection follows arrow keys and multiple choices toggle independently", async ({
  page,
}) => {
  await openStory(page, "components-actions-buttongroup--groups")
  const group = page.getByRole("radiogroup", { name: "Period joined" }).first()
  await group.getByRole("radio", { name: "Week" }).focus()
  await page.keyboard.press("ArrowRight")
  await expect(group.getByRole("radio", { name: "Year" })).toBeChecked()
  const formats = page.getByRole("group", { name: "Formats" }).first()
  await formats.getByText("Bold").click()
  await formats.getByText("Italic").click()
  await expect(formats.getByRole("button", { pressed: true })).toHaveCount(2)
})
test("split actions, portalled commands and focus restoration in both modes", async ({ page }) => {
  await openStory(page, "components-actions-splitbutton--commands")
  for (const mode of ["light", "dark"]) {
    const sheet = page.locator('.sheet[data-compass-mode="' + mode + '"]')
    await sheet.getByText("Export PDF").first().click()
    await expect(sheet.getByRole("status")).toHaveText("PDF")
    const trigger = sheet.getByRole("button", { name: "Export options" }).first()
    await trigger.focus()
    await page.keyboard.press("Enter")
    const menu = page.getByRole("menu")
    await expect(menu).toBeVisible()
    expect(
      await menu.evaluate((el) =>
        el.closest("[data-compass-mode]")?.getAttribute("data-compass-mode"),
      ),
    ).toBe(mode)
    await checkAccessibility(page)
    await page.keyboard.press("Escape")
    await expect(trigger).toBeFocused()
    await page.keyboard.press("Space")
    await page.getByRole("menuitem", { name: "Markdown" }).click()
    await expect(sheet.getByRole("status")).toHaveText("Markdown")
  }
})
