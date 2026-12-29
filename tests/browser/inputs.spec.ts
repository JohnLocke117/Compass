import { test, expect } from "@playwright/test"
import { openStory } from "./story"
test("Search replaces the shortcut and clear restores focus", async ({ page }) => {
  await openStory(page, "components-inputs-searchinput--queries")
  const sheet = page.locator(".sheet").first()
  const input = sheet.getByRole("searchbox", { name: "Search", exact: true })
  const hint = sheet.locator("kbd")
  await expect(hint).toBeVisible()
  await input.fill("article")
  await expect(hint).toBeHidden()
  await sheet.getByRole("button", { name: "Clear search" }).first().click()
  await expect(input).toBeFocused()
  await expect(input).toHaveValue("")
  await expect(hint).toBeVisible()
})
test("Fields preserve error emphasis while focused without horizontal overflow", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 740 })
  await openStory(page, "components-inputs-textfield--fields")
  for (const field of await page.getByLabel("Email").all()) {
    const row = field.locator("..")
    const edge = await row.evaluate((el) => getComputedStyle(el).boxShadow)
    await field.focus()
    await expect(row).toHaveCSS("outline-style", "solid")
    await expect(row).toHaveCSS("box-shadow", edge)
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320)
})
test("Number fields support arrows and separate bounded step buttons", async ({ page }) => {
  await openStory(page, "components-inputs-numberinput--quantities")
  const spin = page.getByRole("spinbutton", { name: "Copies" }).first()
  await spin.press("ArrowUp")
  await expect(spin).toHaveValue("3")
  await page.getByRole("button", { name: "Decrease Copies" }).first().click()
  await expect(spin).toHaveValue("2")
})

test("input affixes stay on one line and the three-line textarea retains its insets", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 760 })
  await openStory(page, "components-inputs-textfield--fields")
  for (const prefix of await page.getByText("https://", { exact: true }).all())
    await expect(prefix).toHaveCSS("height", "24px")
  await openStory(page, "components-inputs-numberinput--quantities")
  for (const unit of await page.getByText("min", { exact: true }).all())
    await expect(unit).toHaveCSS("height", "24px")
  await openStory(page, "components-inputs-textarea--notes")
  for (const area of await page.getByLabel("Description", { exact: true }).all()) {
    await expect(area).toHaveCSS("padding-top", "8px")
    await expect(area).toHaveCSS("resize", "vertical")
  }
})
test("registration shows an associated error and returns focus to the password", async ({
  page,
}) => {
  await openStory(page, "patterns-registration--validation")
  const form = page.locator("form").first()
  await form.getByLabel("Email address").fill("reader@example.org")
  const password = form.getByLabel("Password", { exact: true })
  await password.fill("short")
  await form.getByText("Create account", { exact: true }).click()
  await expect(password).toBeFocused()
  await expect(password).toHaveAccessibleDescription("Password must contain at least 12 characters")
  await form.getByRole("button", { name: "Show password" }).click()
  await expect(password).toHaveAttribute("type", "text")
  await password.fill("a longer example")
  await form.getByText("Create account", { exact: true }).click()
  await expect(form.getByRole("status")).toHaveText("Registration example complete")
})
