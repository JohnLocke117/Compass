import { test, expect } from "@playwright/test"

const mode = process.env.CONSUMER_MODE
const light = "rgb(25, 25, 25)"
const dark = "rgb(240, 236, 232)"

test.describe(mode + " server render", () => {
  test.use({ javaScriptEnabled: false })
  test("ships styled HTML before hydration", async ({ page }) => {
    const response = await page.goto("/")
    expect(response?.status()).toBe(200)
    await expect(page.getByRole("button", { name: "Server rendered" })).toBeDisabled()
    await expect(page.getByRole("button", { name: "Pin", pressed: true })).toBeDisabled()
    await expect(page.getByRole("link", { name: "Details" })).toHaveAttribute("href", "#details")
    await expect(page.getByLabel("Title")).toHaveValue("Draft")
    await expect(page.getByRole("spinbutton", { name: "Quantity" })).toHaveValue("1")
    await expect(page.getByRole("searchbox")).toHaveCSS("height", "40px")
    await expect(page.getByRole("combobox", { name: "Format" })).toHaveText("Text")
    await expect(page.getByRole("combobox", { name: "Locale" })).toHaveValue("French")
    await expect(page.getByRole("progressbar", { name: "Upload" })).toHaveAttribute(
      "aria-valuenow",
      "60",
    )
    await expect(page.getByText("Version history")).toBeVisible()
    await expect(page.getByRole("link", { name: "Overview" })).toHaveAttribute(
      "aria-current",
      "page",
    )
    await expect(page.getByRole("table", { name: "Activity" }).getByRole("cell")).toHaveCSS(
      "text-align",
      "end",
    )
    await expect(page.getByRole("definition")).toHaveText("East")
    await expect(page.getByRole("listitem").filter({ hasText: "December" })).toBeVisible()
    await expect(page.getByText("No files")).toBeVisible()
    await expect(page.getByRole("figure", { name: "Completed exports" })).toContainText("0")
    const add = page.getByRole("button", { name: "Add" })
    await expect(add).toBeDisabled()
    await expect(add).toHaveCSS("width", "40px")
    await expect(add.locator("svg")).toHaveCSS("height", "20px")
    const toggle = page.getByRole("button", { name: "Switch mode" })
    await expect(toggle).toHaveCSS("background-color", light)
    await expect(toggle).toHaveCSS("height", "40px")
    await expect(page.locator("main")).toHaveCSS(
      "padding-top",
      mode === "tailwind" ? "24px" : "0px",
    )
    await expect(page.getByRole("button", { name: "Return focus" })).toHaveCount(0)
  })
})

test(mode + " hydration, keyboard and portal inheritance", async ({ page }) => {
  const errors: string[] = []
  page.on("pageerror", (error) => errors.push(error.message))
  page.on("console", (message) => {
    if (message.type() === "error" || /hydrat/i.test(message.text())) errors.push(message.text())
  })
  await page.goto("/")
  const toggle = page.getByRole("button", { name: "Switch mode" })
  const portal = page
    .locator("body > [data-compass-mode]")
    .getByRole("button", { name: "Return focus" })
  await expect(portal).toHaveCSS("background-color", light)
  await expect(toggle).toHaveCSS("font-family", /Instrument Sans/)
  expect(
    await page.evaluate(async () => {
      const faces = await document.fonts.load('600 14px "Instrument Sans"')
      return faces.some((face) => face.status === "loaded")
    }),
  ).toBe(true)
  await page.keyboard.press("Tab")
  await expect(toggle).toBeFocused()
  await page.keyboard.press("Enter")
  for (const button of [toggle, portal]) await expect(button).toHaveCSS("background-color", dark)
  await page.keyboard.press("Tab")
  await expect(page.getByRole("region", { name: "Activity" })).toBeFocused()
  await page.keyboard.press("Tab")
  await expect(page.getByRole("button", { name: "File details" })).toBeFocused()
  await page.keyboard.press("Tab")
  await expect(portal).toBeFocused()
  await page.keyboard.press("Enter")
  await expect(toggle).toBeFocused()
  await page.keyboard.press("Space")
  for (const button of [toggle, portal]) await expect(button).toHaveCSS("background-color", light)
  const opener = page.getByRole("button", { name: "Open dialog" })
  await opener.click()
  await expect(page.getByRole("dialog", { name: "Settings" })).toBeVisible()
  const region = page.getByRole("combobox", { name: "Region preference" })
  await region.fill("We")
  await expect(page.getByRole("option", { name: "West" })).toBeVisible()
  await region.press("Escape")
  await expect(region).toBeFocused()
  await expect(region).toHaveValue("East")
  await region.click()
  await page.getByRole("option", { name: "West" }).click()
  await expect(region).toHaveValue("West")
  await page.keyboard.press("Escape")
  await expect(opener).toBeFocused()
  await page.getByRole("tab", { name: "Summary" }).press("End")
  await expect(page.getByRole("tab", { name: "History" })).toBeFocused()
  await page.keyboard.press("Enter")
  await expect(page.getByRole("tabpanel")).toHaveText("Recent changes")
  await page.getByRole("button", { name: "File details" }).press("Enter")
  await expect(page.getByRole("region", { name: "File name" })).toHaveText("plan.txt")
  await page.getByRole("button", { name: "File actions" }).press("ArrowDown")
  await page.getByRole("menuitem", { name: "Use dark mode" }).press("Enter")
  await expect(toggle).toHaveCSS("background-color", dark)
  expect(errors).toEqual([])
})
