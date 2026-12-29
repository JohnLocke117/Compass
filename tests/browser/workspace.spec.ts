import { expect, test } from "@playwright/test"
import { openStory, checkAccessibility } from "./story"

test("query text cannot satisfy required and Tab skips a disappearing clear button", async ({
  page,
}) => {
  await openStory(page, "patterns-workspace--scheduling")
  const sheet = page.locator(".sheet").first()
  const input = sheet.getByRole("combobox", { name: "Team" })
  const owner = sheet.getByRole("combobox", { name: "Owner" })
  const form = sheet.locator("form")
  const data = () => form.evaluate((el) => Object.fromEntries(new FormData(el as HTMLFormElement)))
  await input.fill("North")
  await expect(input).toHaveJSProperty("validationMessage", "Choose an option.")
  expect((await data()).team).toBe("")
  await input.press("Tab")
  await expect(owner).toBeFocused()
  await expect(input).toHaveValue("")
  await input.fill("No results")
  await input.press("Shift+Tab")
  await expect(sheet.getByLabel("Schedule name")).toBeFocused()
  await input.fill("Nor")
  await input.press("ArrowDown")
  await input.press("Enter")
  await expect(input).toHaveJSProperty("validationMessage", "")
  await input.fill("")
  expect((await data()).team).toBe("north")
  await expect(input).toHaveJSProperty("validationMessage", "")
  await input.press("Escape")
  await sheet.getByRole("button", { name: "Schedule", exact: true }).click()
  await expect(sheet.getByRole("status")).toHaveText("Scheduled for north · Weekly")
  await sheet.getByLabel("Hide North").check()
  await expect(input).toHaveValue("")
  await expect(owner).toHaveText("Select…")
  await expect.poll(data).toMatchObject({ team: "", owner: "" })
  await sheet.getByLabel("Hide North").uncheck()
  await expect(input).toHaveValue("North")
  await expect(owner).toHaveText("North")
  await sheet.getByRole("button", { name: "Reset" }).click()
  await expect(input).toHaveValue("")
})
test("menu commands skip disabled items, close and return focus", async ({ page }) => {
  await openStory(page, "components-actions-dropdownmenu--overview")
  for (const sheet of await page.locator(".sheet").all()) {
    const trigger = sheet.getByRole("button", { name: "Export actions" })
    await trigger.press("ArrowDown")
    await expect(page.getByRole("menuitem", { name: "Download" })).toBeFocused()
    await checkAccessibility(page)
    await page.keyboard.press("End")
    await expect(page.getByRole("menuitem", { name: "Rename" })).toBeFocused()
    await page.keyboard.press("Enter")
    await expect(trigger).toBeFocused()
    await expect(sheet.getByRole("status")).toHaveText("Rename")
  }
})
test("disclosure and narrow workspace navigation", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 760 })
  await openStory(page, "patterns-workspace--activity")
  const sheet = page.locator(".sheet").first()
  const details = sheet.getByRole("button", { name: "Export details" })
  await details.press("Space")
  await expect(details).toHaveAttribute("aria-expanded", "false")
  const trigger = sheet.getByRole("button", { name: "Library" })
  await trigger.click()
  await page.getByRole("dialog").getByRole("link", { name: "Reports" }).click()
  await expect(trigger).toBeFocused()
  await expect(sheet.getByText("No reports")).toBeVisible()
})
test("copy sends exact source to the clipboard and reports success", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", {
      value: {
        writeText: async (text: string) => {
          document.body.dataset.copied = text
        },
      },
    })
  })
  await openStory(page, "components-data-display-codeblock--overview")
  const sheet = page.locator(".sheet").first()
  await sheet.getByRole("button", { name: "Copy" }).click()
  await expect(page.locator("body")).toHaveAttribute("data-copied", "export --format csv")
  await expect(sheet.getByRole("status")).toHaveText("Copied")
})
test("retry announces failure and completion", async ({ page }) => {
  await openStory(page, "patterns-workspace--retry")
  const sheet = page.locator(".sheet").first()
  const run = sheet.getByRole("button")
  await run.click()
  await expect(run).toHaveAttribute("aria-busy", "true")
  await expect(sheet.getByRole("status")).toContainText("Connection lost")
  await run.click()
  await expect(sheet.getByRole("status")).toContainText("Export complete")
})

test("small actions, field baselines and focused tabs follow the kit", async ({ page }) => {
  await openStory(page, "components-actions-togglebutton--options")
  // WebKit rounds the percentage to 133% before computing the line box.
  const height = (label: string) =>
    page
      .getByRole("button", { name: label, exact: true })
      .first()
      .evaluate((el) => parseFloat(getComputedStyle(el).lineHeight))
  expect(await height("Pin")).toBeCloseTo(16, 1)
  await openStory(page, "components-actions-buttongroup--groups")
  expect(await height("Bold")).toBeCloseTo(16, 1)
  await openStory(page, "components-inputs-textfield--fields")
  for (const sheet of await page.locator(".sheet").all()) {
    for (const label of ["Alias", "Display name"]) {
      const row = sheet.getByLabel(label).locator("..")
      await expect(row).toHaveCSS("box-shadow", /-2px/)
    }
    const field = sheet.getByLabel("Workspace")
    await field.focus()
    expect(
      await field.evaluate((el) => {
        const style = getComputedStyle(el.parentElement!)
        return (
          style.getPropertyValue("--_baseline").trim() ===
          style.getPropertyValue("--compass-color-border-strong").trim()
        )
      }),
    ).toBe(true)
  }
  await openStory(page, "components-navigation-tabs--examples")
  const tab = page.getByRole("tab", { name: "Overview" }).first()
  await tab.press("ArrowRight")
  const focused = page.getByRole("tab", { name: "Metrics" }).first()
  await expect(focused).toBeFocused()
  await expect(focused).toHaveCSS("background-color", "rgb(255, 255, 255)")
})
