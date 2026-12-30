import { expect, test } from "@playwright/test"
import { checkAccessibility, openStory } from "./story"

// Penpot 04.1 · Compact controls, measured in CSS pixels at the default font scale.
for (const mode of ["light", "dark"] as const) {
  test("Compact control parity in " + mode, async ({ page }, info) => {
    await page.setViewportSize({ width: 1600, height: 1150 })
    await openStory(page, "patterns-composition--compact")
    const sheet = page.locator('.sheet[data-compass-mode="' + mode + '"]')
    const surface = mode === "light" ? "rgb(255, 255, 255)" : "rgb(34, 32, 31)"
    const area = sheet.getByRole("textbox", { name: "Notes" })
    await expect(area).toHaveCSS("font-size", "16px")
    await expect(area).toHaveCSS("height", "40px")
    await expect(area).toHaveCSS("background-color", "rgba(0, 0, 0, 0)")
    const editor = sheet.getByRole("group", { name: "Note editor" })
    const send = editor.getByRole("button", { name: "Submit note" })
    await expect(send).toBeDisabled()
    await expect(editor).toHaveCSS("height", "112px")
    await area.focus()
    await expect(area.locator("..")).toHaveCSS("outline-style", "solid")
    await area.fill("line\n".repeat(16))
    if (await page.evaluate(() => CSS.supports("field-sizing", "content"))) {
      await expect(area).toHaveCSS("height", "240px")
      await expect.poll(() => area.evaluate((z) => z.scrollHeight > z.clientHeight)).toBe(true)
    }
    await expect(send).toBeEnabled()
    await area.fill("")
    for (const [layout, size, icon] of [
      ["centered", 24, 20],
      ["onboarding", 32, 40],
    ] as const) {
      const state = sheet.locator('[data-layout="' + layout + '"]'),
        heading = state.locator("strong")
      await expect(heading).toHaveCSS("font-family", /Newsreader/)
      await expect(heading).toHaveCSS("font-size", size + "px")
      await expect(heading.locator("svg")).toHaveCSS("width", icon + "px")
      await expect(state).toHaveCSS("font-size", "16px")
      await expect(heading).toHaveCSS("flex-direction", layout === "centered" ? "row" : "column")
      const button = await state.getByRole("button").boundingBox(),
        bounds = await state.boundingBox()
      expect(Math.round(bounds!.height)).toBe(layout === "centered" ? 132 : 244)
      expect(Math.abs(button!.x + button!.width / 2 - bounds!.x - bounds!.width / 2)).toBeLessThan(
        1,
      )
    }
    const select = sheet.getByRole("combobox", { name: /Format/ })
    await expect(select).toHaveCSS("font-weight", "600")
    await expect(select).toHaveCSS("font-size", "14px")
    await expect(select).toHaveCSS("height", "40px")
    await expect(select.locator("svg").first()).toHaveCSS("width", "16px")
    const triggerBox = await select.boundingBox()
    const sendBox = await send.boundingBox()
    expect(triggerBox!.width).toBeLessThan(160)
    expect(Math.round(sendBox!.x - triggerBox!.x - triggerBox!.width)).toBe(12)
    expect(sendBox!.y).toBeCloseTo(triggerBox!.y, 0)
    await select.press("Enter")
    const panel = page.getByRole("listbox")
    await expect(panel).toHaveCSS("border-radius", "4px")
    await expect(panel).toHaveCSS("width", "224px")
    await expect(panel).toHaveCSS("height", "136px")
    const option = panel.getByRole("option", { name: "Plain text" })
    await expect(option).toBeFocused()
    await expect(option).toHaveCSS("font-weight", "600")
    await expect(option).toHaveCSS(
      "background-color",
      mode === "light" ? "rgb(252, 236, 232)" : "rgb(49, 35, 31)",
    )
    await expect(option).toHaveCSS(
      "color",
      mode === "light" ? "rgb(201, 54, 31)" : "rgb(255, 116, 92)",
    )
    await expect(option).toHaveCSS("width", "208px")
    if (info.project.name === "chromium")
      await panel.screenshot({ path: info.outputPath("options-" + mode + ".png") })
    await checkAccessibility(page)
    await page.keyboard.press("Escape")
    await expect(select).toBeFocused()
    for (const [name, width, height] of [
      ["Actions", 224, 148],
      ["Account", 240, 162],
    ] as const) {
      const trigger = sheet.getByRole("button", { name, exact: true })
      await trigger.press("ArrowDown")
      const menu = page.getByRole("menu")
      await expect(menu).toHaveCSS("background-color", surface)
      await expect(menu).toHaveCSS("border-radius", "4px")
      await expect(menu).toHaveCSS("width", width + "px")
      // WebKit rounds percentage line heights to fractional CSS pixels.
      expect(Math.round((await menu.boundingBox())!.height)).toBe(height)
      if (info.project.name === "chromium")
        await menu.screenshot({ path: info.outputPath(name + "-" + mode + ".png") })
      await expect(menu.getByRole("menuitem").first()).toHaveCSS("font-weight", "500")
      await page.keyboard.press("Escape")
      await expect(trigger).toBeFocused()
    }
    if (info.project.name === "chromium")
      await sheet.screenshot({ path: info.outputPath("compact-" + mode + ".png") })
  })
}
