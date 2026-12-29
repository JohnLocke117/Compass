import { expect, test } from "@playwright/test"
import { checkAccessibility, openStory } from "./story"

const buttonStory = "components-actions-button--"

test("all Button combinations have the expected geometry and native pointer states", async ({
  page,
}) => {
  await openStory(page, buttonStory + "variants")
  for (const sheet of await page.locator(".sheet").all()) {
    for (const [size, height, padding, gap] of [
      ["sm", 32, 12, 4],
      ["md", 40, 16, 8],
      ["lg", 48, 20, 8],
    ] as const) {
      const buttons = sheet.locator(`[data-size="${size}"] button`)
      await expect(buttons).toHaveCount(12)
      const dimensions = await buttons.evaluateAll((nodes) =>
        nodes.map((node) => {
          const style = getComputedStyle(node)
          return [
            node.clientHeight,
            parseFloat(style.paddingInlineStart),
            parseFloat(style.columnGap),
            parseFloat(style.borderRadius),
          ]
        }),
      )
      expect(dimensions).toEqual(Array(12).fill([height, padding, gap, 2]))
    }
    const primary = sheet.getByRole("button", { name: "Primary" }).nth(1)
    const background = () => primary.evaluate((el) => getComputedStyle(el).backgroundColor)
    const idle = await background()
    await primary.hover()
    const hover = await background()
    await page.mouse.down()
    const pressed = await background()
    await page.mouse.up()
    expect(new Set([idle, hover, pressed]).size).toBe(3)
  }
})

test("native keyboard focus and loading keep the label and footprint", async ({ page }) => {
  await openStory(page, buttonStory + "content")
  const sheet = page.locator(".sheet").first()
  const save = sheet.getByRole("button", { name: "Save changes", disabled: false })
  const button = sheet.getByRole("button", { name: "Save changes" }).last()
  const before = await save.boundingBox()
  await sheet.getByRole("button", { name: "Save configuration and continue" }).focus()
  await page.keyboard.press("Tab")
  await expect(save).toBeFocused()
  await expect(save).toHaveCSS("outline-style", "solid")
  await page.keyboard.press("Space")
  await expect(button).toBeDisabled()
  await expect(button).toHaveAttribute("aria-busy", "true")
  expect(await button.boundingBox()).toEqual(before)
  await expect(button.locator("svg")).toHaveCSS("animation-name", "none")
  await page.keyboard.press("Tab")
  const finish = sheet.getByRole("button", { name: "Finish saving" })
  await expect(finish).toBeFocused()
  await page.keyboard.press("Enter")
  await expect(button).toBeEnabled()
  await expect(finish).toBeFocused()
  await page.emulateMedia({ reducedMotion: "no-preference" })
  await expect(sheet.getByRole("button", { name: "Saving…" }).first().locator("svg")).not.toHaveCSS(
    "animation-name",
    "none",
  )
})

test("long labels wrap with their icons at a narrow width", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 720 })
  await openStory(page, buttonStory + "content")
  const buttons = page.getByRole("button", { name: "Save configuration and continue" })
  await expect(buttons).toHaveCount(2)
  for (const button of await buttons.all()) {
    await expect(button.locator('[aria-hidden="true"] > svg')).toHaveCount(2)
    const metrics = await button.evaluate((el) => [
      el.scrollWidth <= el.clientWidth,
      el.clientHeight > 40,
    ])
    expect(metrics).toEqual([true, true])
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320)
})

for (const mode of ["light", "dark"]) {
  test(mode + " Radix trigger opens one scoped dialog and restores focus", async ({ page }) => {
    await openStory(page, buttonStory + "dialog-trigger")
    const trigger = page
      .locator(`.sheet[data-compass-mode="${mode}"]`)
      .getByRole("button", { name: "Open details" })
    await trigger.focus()
    await page.keyboard.press("Enter")
    const dialog = page.getByRole("dialog", { name: "Details" })
    await expect(dialog).toBeVisible()
    await expect(dialog.getByRole("button", { name: "Close" })).toBeFocused()
    expect(
      await dialog.evaluate((el) =>
        el.closest("[data-compass-mode]")?.getAttribute("data-compass-mode"),
      ),
    ).toBe(mode)
    await checkAccessibility(page)
    await page.keyboard.press("Escape")
    await expect(trigger).toBeFocused()
  })
}
