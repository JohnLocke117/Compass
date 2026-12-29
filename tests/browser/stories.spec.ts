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
    expect(errors).toEqual([])
  })
}
