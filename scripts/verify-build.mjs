import assert from "node:assert/strict"
import { readFile, readdir } from "node:fs/promises"
import { createElement } from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { URL } from "node:url"
import manifest from "../packages/react/package.json" with { type: "json" }

const dist = new URL("../packages/react/dist/", import.meta.url)
assert.equal(import.meta.resolve("@johnlocke117/compass-ui"), new URL("index.js", dist).href)
assert.equal(manifest.types, "./dist/index.d.ts")
assert.equal(manifest.exports["."].types, manifest.types)

const files = await readdir(dist, { recursive: true })
assert(files.includes("index.d.ts"), "Missing public declarations")
for (const file of files) {
  if (!/\.(js|d\.ts)$/.test(file)) continue
  const source = await readFile(new URL(file, dist), "utf8")
  if (file === "index.d.ts") assert(source.trim(), "Empty public declarations")
  assert.doesNotMatch(source, /["']@compass\//, `Private workspace reference in ${file}`)
}
const { Button } = await import("@johnlocke117/compass-ui")
const markup = renderToStaticMarkup(createElement(Button, null, "Save"))
assert.match(markup, /^<button [^>]*type="button"/)
const classes = markup.match(/class="([^"]+)"/)?.[1].split(" ")
assert(classes?.length, "Button must include its CSS Module classes")
const styles = await readFile(new URL("styles.css", dist), "utf8")
const defined = new Set([...styles.matchAll(/(--compass-[\w-]+)\s*:/g)].map((match) => match[1]))
for (const [, token] of styles.matchAll(/var\(\s*(--compass-[\w-]+)/g)) {
  assert(defined.has(token), "Undefined Compass token: " + token)
}
for (const name of classes) assert(styles.includes("." + name), "Missing Button CSS: " + name)
assert(!files.some((file) => /\.(stories|test)\./.test(file)), "Tests or stories leaked into dist")

const entry = await readFile(new URL("index.js", dist), "utf8")
const theme = await readFile(new URL("theme.js", dist), "utf8")
assert.doesNotMatch(entry, /^["']use client["']/)
assert.match(entry, /from ["'].\/theme\.js["']/)
assert.match(theme, /^["']use client["']/)
for (const name of ["styles.css", "fonts.css"]) {
  assert.equal(import.meta.resolve("@johnlocke117/compass-ui/" + name), new URL(name, dist).href)
}
const fonts = await readFile(new URL("fonts.css", dist), "utf8")
const assets = [...fonts.matchAll(/url\((\.\/files\/[\w-]+\.woff2)\)/g)]
assert.equal(assets.length, 7)
for (const [, path] of assets) assert((await readFile(new URL(path, dist))).length > 0)
assert.equal(files.filter((file) => file.endsWith("-LICENSE.txt")).length, 3)
