import { expect, test } from "@playwright/test"
import { openStory, checkAccessibility } from "./story"
const story = "patterns-checkpoint-d--document-access"
test("Escape closes the active popup before its dialog", async ({ page }) => {
  await openStory(page, story)
  const edit = page.getByRole("button", { name: "Edit Plan" }).first()
  await edit.press("Enter")
  const input = page.getByRole("combobox", { name: "Audience" })
  await input.fill("Only")
  await expect(page.getByRole("listbox")).toBeVisible()
  await input.press("Escape")
  await expect(input).toBeFocused()
  await expect(input).toHaveValue("Team")
  await expect(page.getByRole("listbox")).toHaveCount(0)
  await input.press("Escape")
  await expect(edit).toBeFocused()
})
test("pointer selection works in a modal and saved feedback follows the originating scope", async ({
  page,
}) => {
  await openStory(page, story)
  for (const mode of ["dark", "light"]) {
    const scope = page.locator('.sheet[data-compass-mode="' + mode + '"]')
    const edit = scope.getByRole("button", { name: "Edit Plan" })
    await edit.click()
    const input = page.getByRole("combobox", { name: "Audience" })
    await input.click()
    await expect(page.getByRole("listbox")).toBeVisible()
    await checkAccessibility(page)
    await page.getByRole("option", { name: "Only me" }).click()
    await expect(input).toHaveValue("Only me")
    await page.getByRole("textbox", { name: "Note" }).fill("OK")
    await expect(page.getByRole("textbox", { name: "Note" })).toHaveAccessibleDescription(
      "Visible to editors 2 / 80",
    )
    await page.getByRole("button", { name: "Save" }).click()
    await expect(edit).toBeFocused()
    await expect(scope.getByRole("cell", { name: "Only me" })).toBeVisible()
    const notice = page.getByText("Plan saved", { exact: true }).first()
    await expect(notice).toBeVisible()
    expect(
      await notice.evaluate((el) =>
        el.closest("[data-compass-mode]")?.getAttribute("data-compass-mode"),
      ),
    ).toBe(mode)
    await page.getByRole("button", { name: "Dismiss" }).click()
  }
})

test.describe("touch", () => {
  test.use({ hasTouch: true, viewport: { width: 320, height: 740 } })
  test("a narrow table and modal keep touch targets reachable", async ({ page }) => {
    await openStory(page, story)
    await page.getByRole("button", { name: "Edit Plan" }).first().tap()
    await page.getByRole("combobox").tap()
    await page.getByRole("option", { name: "Only me" }).tap()
    await expect(page.getByRole("combobox")).toHaveValue("Only me")
    await page.getByRole("button", { name: "Cancel" }).tap()
    await expect(page.getByRole("cell", { name: "Team" })).toHaveCount(2)
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320)
  })
})
test("forced colors retain position, selection and progress cues", async ({
  page,
  browserName,
}) => {
  test.skip(browserName !== "chromium", "Use Chromium forced-colors emulation")
  await page.emulateMedia({ forcedColors: "active" })
  await openStory(page, "patterns-checkpoint-c--collection-browser")
  const route = page.getByRole("link", { name: "Reports" }).first()
  expect(await route.evaluate((el) => getComputedStyle(el, "::before").backgroundColor)).not.toBe(
    await route.evaluate((el) => getComputedStyle(el).backgroundColor),
  )
  await expect(page.getByRole("tab", { selected: true }).first()).toHaveCSS(
    "text-decoration-line",
    "underline",
  )
  await openStory(page, "patterns-checkpoint-c--queue-directory")
  await expect(page.getByRole("link", { name: "Page 1" }).first()).toHaveCSS(
    "border-top-width",
    "2px",
  )
  await openStory(page, "components-feedback-progressbar--examples")
  const progress = page.getByRole("progressbar", { name: "Uploading" }).first()
  const [bar, track] = await progress.evaluate((el) => {
    const segment = el.firstElementChild!
    return [
      getComputedStyle(segment.firstElementChild!).backgroundColor,
      getComputedStyle(segment, "::after").backgroundColor,
    ]
  })
  expect(bar).not.toEqual(track)
})

test("the pinned column releases for keyboard focus in a later cell", async ({ page }) => {
  await openStory(page, story)
  const sheet = page.locator(".sheet").first()
  const header = sheet.getByRole("columnheader", { name: "Document" })
  await expect(header).toHaveCSS("position", "sticky")
  await sheet.getByRole("region", { name: "Shared documents" }).press("Tab")
  await expect(sheet.getByRole("button", { name: "Edit Plan" })).toBeFocused()
  await expect(header).toHaveCSS("position", "static")
})
