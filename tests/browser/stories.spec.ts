import { readFileSync } from "node:fs"
import { test, expect } from "@playwright/test"
import { openStory, checkAccessibility } from "./story"

const index: { entries: Record<string, { type: string; id: string }> } = JSON.parse(
  readFileSync("apps/storybook/storybook-static/index.json", "utf8"),
)
const stories = Object.values(index.entries).filter((entry) => entry.type === "story")
if (!stories.length) throw new Error("Build Storybook before running the browser suite")

for (const { id } of stories) {
  test("Storybook and axe / " + id, async ({ page }) => {
    const errors: string[] = []
    page.on("pageerror", (error) => errors.push(error.message))
    await openStory(page, id)
    if (id === "components-theme--provider-free") {
      await page.emulateMedia({ colorScheme: "dark" })
      await expect(page.getByText("Your system is using dark mode.")).toBeVisible()
      await checkAccessibility(page)
      await page.emulateMedia({ colorScheme: "light" })
      await expect(page.getByText("Your system is using light mode.")).toBeVisible()
    } else {
      for (const mode of ["light", "dark"]) {
        await expect(page.locator(`.sheet[data-compass-mode="${mode}"]`)).toBeVisible()
      }
    }
    await checkAccessibility(page)
    if (/^(components|patterns)-/.test(id)) {
      await page.setViewportSize({ width: 320, height: 760 })
      await expect
        .poll(() => page.evaluate(() => document.documentElement.scrollWidth))
        .toBeLessThanOrEqual(320)
      const conflicts = await page.locator(".sheet").evaluateAll((sheets) => {
        const ids = new Set<string>()
        const failures: string[] = []
        for (const sheet of sheets) {
          for (const node of sheet.querySelectorAll(
            "[id], [aria-describedby], [aria-labelledby], [aria-controls]",
          )) {
            if (node.id && ids.has(node.id)) failures.push("Duplicate id " + node.id)
            if (node.id) ids.add(node.id)
            for (const attr of ["aria-describedby", "aria-labelledby", "aria-controls"]) {
              for (const ref of node.getAttribute(attr)?.trim().split(/\s+/) ?? []) {
                if (!document.getElementById(ref))
                  failures.push(attr + " references missing " + ref)
              }
            }
          }
        }
        return failures
      })
      expect(conflicts).toEqual([])
      await expect(
        page.locator(".sheet :is(button, a[href]) :is(button, a[href], input, textarea, select)"),
      ).toHaveCount(0)
    }
    expect(errors).toEqual([])
  })
}
