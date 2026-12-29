import assert from "node:assert/strict"
import { createHash } from "node:crypto"
import { readFileSync, readdirSync, writeFileSync } from "node:fs"
import { execFileSync } from "node:child_process"
import { setTimeout as delay } from "node:timers/promises"
import process from "node:process"
import { log } from "node:console"
import manifest from "../packages/react/package.json" with { type: "json" }

const { name, version } = manifest
assert.equal(name, "@johnlocke117/compass-ui")
assert.match(version, /^\d+\.\d+\.\d+$/)
const filename = `./dist/johnlocke117-compass-ui-${version}.tgz`
const bytes = readFileSync(filename)
const integrity = "sha512-" + createHash("sha512").update(bytes).digest("base64")
const packed = JSON.parse(execFileSync("tar", ["-xOf", filename, "package/package.json"]))
assert.deepEqual(packed, manifest)
const changelog = readFileSync("packages/react/CHANGELOG.md", "utf8")
const notes = changelog.split(/^## /m)[1]
assert.ok(
  notes?.startsWith(version + "\n") && notes.slice(version.length).trim(),
  "Missing release notes",
)
assert.deepEqual(
  readdirSync(".changeset").filter((file) => file.endsWith(".md") && file !== "README.md"),
  [],
  "Run npm run release:version before promoting dev",
)
writeFileSync(
  "dist/release.md",
  notes.slice(version.length).trim() + "\n\nSHA-512 integrity: `" + integrity + "`\n",
)
log(name, version, integrity)

async function registryVersion() {
  const result = await globalThis.fetch(
    `https://registry.npmjs.org/@johnlocke117%2fcompass-ui/${version}`,
    {
      signal: globalThis.AbortSignal.timeout(15000),
    },
  )
  if (result.status === 404) return false
  assert.equal(result.status, 200, "Registry lookup failed")
  const published = await result.json()
  assert.equal(published.name, name)
  assert.equal(published.version, version)
  assert.equal(
    published.dist.integrity,
    integrity,
    "Registry version differs from the approved archive",
  )
  return true
}

const mode = process.argv[2]
assert.ok(["check", "publish", "verify"].includes(mode))
if (mode === "check" && process.argv[3]) {
  const previous = JSON.parse(readFileSync(process.argv[3], "utf8")).version
  const parts = previous.split(".").map(Number)
  const target = version.split(".").map(Number)
  const changed = target.findIndex((part, index) => part !== parts[index])
  assert.ok(
    changed >= 0 && target[changed] > parts[changed],
    "Promote a newer version than " + previous,
  )
}
if (mode === "publish" && !(await registryVersion())) {
  assert.equal(process.env.GITHUB_REPOSITORY, "JohnLocke117/Compass")
  assert.equal(process.env.GITHUB_REF, "refs/heads/main")
  assert.equal(process.env.GITHUB_EVENT_NAME, "push")
  execFileSync(
    "npm",
    ["publish", filename, "--access", "public", "--ignore-scripts", "--provenance"],
    { stdio: "inherit" },
  )
}
if (mode !== "check") {
  for (let attempt = 0; !(await registryVersion()); attempt++) {
    assert.ok(attempt < 12, "Release is missing from npm")
    await delay(5000)
  }
  log("Verified published integrity")
}
