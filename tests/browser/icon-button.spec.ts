import { expect, test } from "@playwright/test"
import { openStory } from "./story"

const story = "components-actions-iconbutton--"

test("IconButton centres each glyph in a fixed square across the full matrix", async ({ page }) => {
  await openStory(page, story + "variants")
  for (const sheet of await page.locator(".sheet").all()) {
    for (const [size, side, icon] of [
      ["sm", 32, 16],
      ["md", 40, 20],
      ["lg", 48, 24],
    ] as const) {
      const buttons = sheet.locator('[data-size="' + size + '"] button')
      await expect(buttons).toHaveCount(12)
      const metrics = await buttons.evaluateAll((nodes) =>
        nodes.map((node) => {
          const box = node.getBoundingClientRect()
          const glyph = node.querySelector("svg")!.getBoundingClientRect()
          return [
            box.width,
            box.height,
            glyph.width,
            glyph.height,
            glyph.x - box.x,
            glyph.y - box.y,
          ]
        }),
      )
      const inset = (side - icon) / 2
      expect(metrics).toEqual(Array(12).fill([side, side, icon, icon, inset, inset]))
    }
  }
})

test("IconButton uses native pointer states and preserves its name and size while busy", async ({
  page,
}) => {
  await openStory(page, story + "interactions")
  for (const sheet of await page.locator(".sheet").all()) {
    const copy = sheet.getByRole("button", { name: "Copy" })
    const add = sheet.getByRole("button", { name: "Add" })
    const refresh = sheet.getByRole("button", { name: "Refresh", exact: true })
    for (const button of [copy, add]) {
      await button.scrollIntoViewIfNeeded()
      await page.mouse.move(0, 0)
      const background = () => button.evaluate((node) => getComputedStyle(node).backgroundColor)
      const idle = await background()
      await button.hover()
      const hover = await background()
      await page.mouse.down()
      const active = await background()
      await page.mouse.up()
      expect(new Set([idle, hover, active]).size).toBe(3)
    }
    await add.focus()
    await page.keyboard.press("Tab")
    await expect(refresh).toBeFocused()
    await expect(refresh).toHaveCSS("outline-style", "solid")
    const before = await refresh.boundingBox()
    await page.keyboard.press("Enter")
    await expect(refresh).toBeDisabled()
    await expect(refresh).toHaveAttribute("aria-busy", "true")
    expect(await refresh.boundingBox()).toEqual(before)
    await expect(refresh.locator("svg")).toHaveCSS("width", "14px")
    await expect(refresh.locator("svg")).toHaveCSS("animation-name", "none")
    await page.keyboard.press("Tab")
    const finish = sheet.getByRole("button", { name: "Finish refresh" })
    await expect(finish).toBeFocused()
    await page.keyboard.press("Space")
    await expect(refresh).toBeEnabled()
    await expect(finish).toBeFocused()
  }
})
