import assert from "node:assert/strict"
import { readFile, readdir } from "node:fs/promises"
import { URL } from "node:url"
import manifest from "../packages/react/package.json" with { type: "json" }

const dist = new URL("../packages/react/dist/", import.meta.url)
assert.equal(import.meta.resolve("compass-ui"), new URL("index.js", dist).href)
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
await import("compass-ui")
