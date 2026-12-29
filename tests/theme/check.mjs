import assert from "node:assert/strict"
import { createElement } from "react"
import { renderToString } from "react-dom/server"
import { chromium } from "playwright-core"
import { build } from "vite"
import { App } from "./app.mjs"
import { URL, fileURLToPath } from "node:url"

const html = renderToString(createElement(App))
const result = await build({
  configFile: false,
  build: {
    write: false,
    minify: false,
    rolldownOptions: {
      checks: { moduleLevelDirective: false },
      input: fileURLToPath(new URL("./client.mjs", import.meta.url)),
    },
  },
})
const files = result.output
const css = files.find((f) => f.fileName.endsWith(".css")).source
const js = files.find((f) => f.type === "chunk" && f.isEntry).code
const browser = await chromium.launch({ channel: "chromium" })
const light = "rgb(250, 250, 250)",
  dark = "rgb(23, 23, 23)"
try {
  for (const stored of ["light", "dark", "system", "blocked", "invalid"]) {
    const errors = []
    const page = await browser.newPage({ colorScheme: "dark" })
    page.on("pageerror", (error) => errors.push(error.message))
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text())
    })
    await page.addInitScript((value) => {
      if (value === "blocked") {
        Object.defineProperty(window, "localStorage", {
          get() {
            throw new Error("disabled")
          },
        })
      } else localStorage.setItem("example", value)
      const media = window.matchMedia.bind(window)
      window.subscriptions = 0
      window.matchMedia = (query) => {
        const list = media(query)
        const add = list.addEventListener.bind(list),
          remove = list.removeEventListener.bind(list)
        list.addEventListener = (...args) => {
          window.subscriptions++
          add(...args)
        }
        list.removeEventListener = (...args) => {
          window.subscriptions--
          remove(...args)
        }
        return list
      }
    }, stored)
    await page.route("**/*", (route) => {
      const path = new URL(route.request().url()).pathname
      if (path === "/")
        return route.fulfill({
          contentType: "text/html",
          body: `<!doctype html><style>${css}button{background:var(--compass-color-bg-canvas)}</style><div id="root">${html}</div>`,
        })
      if (path === "/client.js") return route.fulfill({ contentType: "text/javascript", body: js })
      const asset = files.find((f) => "/" + f.fileName === path)
      return asset
        ? route.fulfill({ body: asset.source, contentType: "font/woff2" })
        : route.fulfill({ status: 204 })
    })
    await page.goto("http://compass.test/")
    const color = (id) =>
      page.locator("#" + id).evaluate((el) => getComputedStyle(el).backgroundColor)
    const expectMode = (id, value) =>
      page.waitForFunction(
        ([id, value]) => document.getElementById(id)?.textContent === value,
        [id, value],
        { timeout: 3000 },
      )
    assert.equal(await page.locator('script[nonce="test"]').count(), 1)
    const expected = stored === "light" ? light : dark
    assert.equal(await color("outside"), dark)
    assert.equal(await color("saved"), expected)
    assert.equal(await color("preview"), light)
    assert.equal(await color("night"), dark)
    await page.addScriptTag({ type: "module", url: "/client.js" })
    await page.locator("#portal").waitFor({ timeout: 5000 })
    await page.locator('script[nonce="test"]').waitFor({ state: "detached", timeout: 3000 })
    assert.equal(await color("portal"), light)
    assert.equal(await color("saved"), expected)
    const fixed = stored === "light" || stored === "dark" ? stored + "/" + stored : null
    await expectMode("saved", fixed ?? "system/dark")
    assert.equal(await color("livePortal"), expected)
    await page.emulateMedia({ colorScheme: "light" })
    await expectMode("outside", "system/light")
    await expectMode("saved", fixed ?? "system/light")
    assert.equal(await color("night"), dark)
    if (stored === "dark") {
      await page.click("#saved")
      await expectMode("saved", "light/light")
    }
    await page.click("#saved")
    await expectMode("saved", "dark/dark")
    assert.equal(await color("saved"), dark)
    assert.equal(await color("livePortal"), dark)
    assert.equal(await color("portal"), light)
    assert.equal(await page.evaluate(() => window.subscriptions), 1)
    await page.click("#controlled")
    assert.equal(await page.locator("output").textContent(), "dark")
    assert.equal(await color("controlled"), light)
    if (stored !== "blocked")
      assert.equal(await page.evaluate(() => localStorage.getItem("example")), "dark")
    assert.equal(
      await page.evaluate(async () => {
        await Promise.all([...document.fonts].map((face) => face.load()))
        return document.fonts.size
      }),
      7,
    )
    await page.evaluate(() => window.unmount())
    assert.equal(await page.evaluate(() => window.subscriptions), 0)
    assert.deepEqual(errors, [])
    await page.close()
    console.log("Theme verified with storage:", stored)
  }
} finally {
  await browser.close()
}
