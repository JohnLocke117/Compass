import { expect, test } from "@playwright/test"
import { openStory } from "../browser/story"

test("Vermilion roles match both Minimal palettes", async ({ page }) => {
  await openStory(page, "foundations--colours")
  const loaded = await page.evaluate(async () => {
    const fonts = await Promise.all(
      ["Instrument Sans", "Newsreader", "IBM Plex Mono"].map((name) =>
        document.fonts.load('400 16px "' + name + '"'),
      ),
    )
    return fonts.every((faces) => faces.length > 0)
  })
  expect(loaded).toBe(true)
  for (const mode of ["light", "dark"]) {
    const strip = page
      .locator(`.sheet[data-compass-mode="${mode}"]`)
      .getByRole("img", { name: /Vermilion/ })
    await expect(strip).toHaveScreenshot("vermilion-" + mode + ".png")
  }
})
