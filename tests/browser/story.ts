import { expect, test, type Page } from "@playwright/test"
import { AxeBuilder } from "@axe-core/playwright"

export async function openStory(page: Page, id: string) {
  await page.goto("/iframe.html?viewMode=story&id=" + encodeURIComponent(id))
  await expect(page.locator("#storybook-root .catalogue")).toBeVisible()
  await expect(page.locator("body")).toHaveClass(/sb-show-main/)
  await page.evaluate(async () => {
    await document.fonts.ready
  })
}

export async function checkAccessibility(page: Page) {
  const { violations, incomplete } = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze()
  if (incomplete.length) {
    await test.info().attach("axe-manual-review", {
      body: JSON.stringify(incomplete, null, 2),
      contentType: "application/json",
    })
  }
  const failures = violations.map(({ id, helpUrl, nodes }) => ({
    id,
    helpUrl,
    nodes: nodes.map(({ target, failureSummary }) => ({ target, failureSummary })),
  }))
  expect(failures).toEqual([])
}
