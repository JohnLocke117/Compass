import { test, expect } from "@playwright/test"
import { openStory, checkAccessibility } from "./story"
test("ChoiceRow keyboard, mixed state and native radio exclusivity", async ({ page }) => {
  await openStory(page, "components-selection-choicerow--choices-list")
  const sheet = page.locator(".sheet").first()
  await expect(sheet.getByRole("checkbox", { name: "All sections" })).toBeChecked({
    indeterminate: true,
  })
  await sheet.getByRole("radio", { name: "Daily" }).focus()
  await page.keyboard.press("ArrowDown")
  await expect(sheet.getByRole("radio", { name: "Weekly" })).toBeChecked()
  const toggle = sheet.getByRole("switch", { name: "Show previews" })
  await toggle.focus()
  await page.keyboard.press("Space")
  await expect(toggle).toBeChecked()
})
test("Select keyboard choice, saved form value, reset and scope", async ({ page }) => {
  await openStory(page, "components-selection-select--visibility")
  for (const mode of ["light", "dark"]) {
    const sheet = page.locator('.sheet[data-compass-mode="' + mode + '"]')
    const trigger = sheet.getByRole("combobox", { name: "Visibility" })
    await trigger.focus()
    await page.keyboard.press("Enter")
    const list = page.getByRole("listbox")
    await expect(list).toBeVisible()
    expect(
      await list.evaluate((el) =>
        el.closest("[data-compass-mode]")?.getAttribute("data-compass-mode"),
      ),
    ).toBe(mode)
    await checkAccessibility(page)
    await page.keyboard.press("ArrowDown")
    await expect(page.getByRole("option", { name: "Public" })).toBeFocused()
    await page.keyboard.press("Enter")
    await expect(trigger).toHaveText("Public")
    await expect(trigger).toBeFocused()
    await expect
      .poll(() =>
        sheet
          .locator("form")
          .evaluate((form) => new FormData(form as HTMLFormElement).get("visibility")),
      )
      .toBe("public")
    await sheet.getByText("Reset").click()
    await expect(trigger).toHaveText("Draft")
  }
})
test("Combobox keeps saved and active values separate, restores on Escape and clears", async ({
  page,
}) => {
  await openStory(page, "components-selection-combobox--filter")
  for (const mode of ["light", "dark"]) {
    const sheet = page.locator('.sheet[data-compass-mode="' + mode + '"]')
    const input = sheet.getByRole("combobox", { name: "Language" })
    await input.focus()
    await input.press("ArrowDown")
    await input.press("ArrowDown")
    const list = page.getByRole("listbox")
    await expect(list).toBeVisible()
    await expect(page.getByRole("option", { selected: true })).toHaveText("English")
    await expect(input).toHaveAttribute(
      "aria-activedescendant",
      (await page.getByRole("option", { name: "French" }).getAttribute("id")) as string,
    )
    expect(
      await list.evaluate((el) =>
        el.closest("[data-compass-mode]")?.getAttribute("data-compass-mode"),
      ),
    ).toBe(mode)
    await checkAccessibility(page)
    await input.press("Escape")
    await expect(input).toHaveValue("English")
    await input.fill("zzz")
    await expect(page.getByText("No matching options")).toBeVisible()
    await input.fill("fr")
    await expect(page.getByRole("option")).toHaveCount(1)
    await input.press("ArrowDown")
    await input.press("Enter")
    await expect(input).toHaveValue("French")
    await sheet.getByRole("button", { name: "Clear selection" }).click()
    await expect(input).toBeFocused()
    await expect(input).toHaveValue("")
  }
})

test("report form submits saved keys and resets the complete selection", async ({ page }) => {
  await openStory(page, "patterns-checkpoint-a--report-settings")
  const form = page.locator("form").first()
  const recipient = form.getByRole("combobox", { name: "Recipient" })
  await recipient.fill("sam")
  await page.getByRole("option", { name: "Sam Rivera" }).click()
  await form.getByText("Download").click()
  await form.getByRole("button", { name: "Increase Copies" }).click()
  await form.getByRole("button", { name: "Prepare report" }).click()
  await expect(form.getByRole("status")).toHaveText("Prepared Weekly summary (PDF)")
  const values = await form.evaluate((el) =>
    Object.fromEntries(new FormData(el as HTMLFormElement)),
  )
  expect(values).toMatchObject({
    copies: "2",
    recipient: "sam",
    delivery: "download",
    format: "pdf",
  })
  await form.getByText("Reset").click()
  await expect(recipient).toHaveValue("Avery Chen")
  await expect(form.getByRole("radio", { name: "Email" })).toBeChecked()
  await page.setViewportSize({ width: 320, height: 760 })
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320)
})
test("search combines text and toolbar filters", async ({ page }) => {
  await openStory(page, "patterns-checkpoint-a--search-and-filter")
  const sheet = page.locator(".sheet").first()
  await sheet.getByRole("searchbox").fill("review")
  await expect(sheet.getByRole("listitem")).toHaveText("Design review")
  await sheet.getByRole("button", { name: "Starred" }).click()
  await expect(sheet.getByRole("listitem")).toHaveCount(0)
  await sheet.getByRole("button", { name: "Clear search" }).click()
  await expect(sheet.getByRole("listitem")).toHaveText("Launch notes")
})

test("option insets scale with control size and highlight stays independent of the saved mark", async ({
  page,
}) => {
  await openStory(page, "components-selection-select--visibility")
  await page.getByRole("combobox", { name: "Default access" }).first().press("Enter")
  await expect(page.getByRole("option").first()).toHaveCSS("padding-inline-start", "8px")
  await page.keyboard.press("Escape")
  await openStory(page, "components-selection-combobox--filter")
  const input = page.getByRole("combobox", { name: "Language" }).first()
  await input.press("ArrowDown")
  await input.press("ArrowDown")
  const saved = page.getByRole("option", { name: "English" })
  await expect(saved).toHaveCSS("padding-inline-start", "12px")
  await expect(saved).toHaveCSS("background-color", "rgb(245, 245, 245)")
  await expect(saved.locator("svg:last-child")).toBeVisible()
  const active = page.getByRole("option", { name: "French" })
  expect(await active.evaluate((el) => getComputedStyle(el, "::before").width)).toBe("2px")
  await input.press("Escape")
  await page.getByRole("combobox", { name: "Translation" }).first().press("ArrowDown")
  await expect(page.getByRole("option").first()).toHaveCSS("padding-inline-start", "16px")
})
