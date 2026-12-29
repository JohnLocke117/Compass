import { expect, test } from "@playwright/test"
import { checkAccessibility, openStory } from "./story"
test("sort, select, page, inspect and filter queues", async ({ page }) => {
  await openStory(page, "patterns-checkpoint-c--queue-directory")
  const scope = page.locator(".sheet").first()
  await scope.getByRole("button", { name: "Jobs" }).press("Enter")
  await expect(scope.getByRole("columnheader", { name: "Jobs" })).toHaveAttribute(
    "aria-sort",
    "ascending",
  )
  await scope.getByRole("checkbox", { name: "Select Cedar" }).press("Space")
  await scope.getByRole("link", { name: "Next page" }).press("Enter")
  await expect(scope.getByRole("link", { name: "Page 2" })).toBeFocused()
  await expect(scope.getByRole("checkbox", { name: "Select Dune" })).toBeChecked()
  const inspect = scope.getByRole("button", { name: "Inspect Dune" })
  await inspect.press("Enter")
  await expect(page.getByRole("dialog").getByText("queue-dune")).toBeVisible()
  await checkAccessibility(page)
  await page.keyboard.press("Escape")
  await expect(inspect).toBeFocused()
  await scope.getByRole("searchbox").fill("none")
  await expect(scope.getByRole("table")).toHaveCount(0)
  await scope.getByRole("button", { name: "Clear search", exact: true }).last().click()
  await expect(scope.getByRole("checkbox", { name: "Select Cedar" })).toBeChecked()
})
test("collection route preserves the selected panel at phone width", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 })
  await openStory(page, "patterns-checkpoint-c--collection-browser")
  const scope = page.locator(".sheet").last()
  await scope.getByRole("tab", { name: "Details" }).press("Enter")
  await scope.getByRole("link", { name: "Notes" }).press("Enter")
  await expect(scope.getByRole("heading", { name: "Notes" })).toBeFocused()
  await expect(scope.getByText("notes-2026-12")).toBeVisible()
  await expect(scope.getByRole("tab", { name: "Details" })).toHaveAttribute("aria-selected", "true")
  await checkAccessibility(page)
})
test("density sets row height and narrow comparisons release the pinned header", async ({
  page,
}) => {
  await openStory(page, "components-data-display-table--examples")
  const sheet = page.locator(".sheet").first()
  for (const [density, height] of [
    ["compact", 32],
    ["default", 40],
    ["touch", 48],
  ] as const) {
    const table = sheet.getByRole("table", { name: "Usage · " + density })
    await expect(table.getByRole("row").nth(1)).toHaveCSS("height", height + "px")
  }
  const worker = sheet.getByRole("columnheader", { name: "Worker" }).first()
  await expect(worker).toHaveCSS("position", "sticky")
  await page.setViewportSize({ width: 320, height: 740 })
  await expect(worker).toHaveCSS("position", "static")
  await expect(sheet.getByRole("cell", { name: "Not available" }).first()).toBeVisible()
  await expect(sheet.getByRole("cell", { name: "Loading" }).first()).toBeVisible()
})
