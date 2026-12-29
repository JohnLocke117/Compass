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
  await expect(portal).toBeFocused()
  await page.keyboard.press("Enter")
  await expect(toggle).toBeFocused()
  await page.keyboard.press("Space")
  for (const button of [toggle, portal]) await expect(button).toHaveCSS("background-color", light)
  const opener = page.getByRole("button", { name: "Open dialog" })
  await opener.click()
  await expect(page.getByRole("dialog", { name: "Settings" })).toBeVisible()
  await page.keyboard.press("Escape")
  await expect(opener).toBeFocused()
  expect(errors).toEqual([])
})
