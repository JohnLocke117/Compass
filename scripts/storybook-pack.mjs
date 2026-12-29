import assert from "node:assert/strict"
import { execFileSync } from "node:child_process"
import { log } from "node:console"
import { createHash } from "node:crypto"
import { copyFileSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs"
import { join, resolve } from "node:path"

const site = "apps/storybook/storybook-static"
const git = (...args) => execFileSync("git", args, { encoding: "utf8" }).trim()
const revision = git("rev-parse", "HEAD")
const { name, version } = JSON.parse(readFileSync("packages/react/package.json"))
const dirty = Boolean(git("status", "--porcelain"))
const tag = "v" + version
const tagged = !dirty && git("tag", "--points-at", "HEAD").split("\n").includes(tag)
const id = tagged ? tag : version + "-" + revision.slice(0, 12) + (dirty ? "-dirty" : "")
const read = (path) => readFileSync(join(site, path), "utf8")
for (const path of ["index.html", "iframe.html"]) assert.match(read(path), /<html/i)
const stories = Object.values(JSON.parse(read("index.json")).entries).filter(
  (e) => e.type === "story",
)
for (const family of [
  "Actions",
  "Inputs",
  "Selection",
  "Feedback",
  "Surfaces",
  "Navigation",
  "Data Display",
]) {
  assert.ok(
    stories.some((e) => e.title.startsWith("Components/" + family + "/")),
    "Missing " + family,
  )
}
assert.ok(stories.some((e) => e.id === "introduction--overview"))
for (const family of ["instrument-sans", "newsreader", "ibm-plex-mono"]) {
  assert.match(read(family + "-LICENSE.txt"), /SIL OPEN FONT LICENSE/i)
}
assert.equal(readdirSync(join(site, "assets")).filter((path) => path.endsWith(".woff2")).length, 7)
copyFileSync("packages/react/LICENSE", join(site, "LICENSE"))
copyFileSync("node_modules/lucide-react/LICENSE", join(site, "lucide-LICENSE.txt"))
const metadata = {
  name,
  version,
  revision,
  dirty,
  tag: tagged ? tag : null,
  stories: stories.length,
}
writeFileSync(join(site, "compass.json"), JSON.stringify(metadata, null, 2) + "\n")
mkdirSync("dist", { recursive: true })
const filename = "compass-storybook-" + id + ".tar.gz"
const output = resolve("dist", filename)
execFileSync("tar", ["-czf", output, "-C", site, "."])
const sha = createHash("sha256").update(readFileSync(output)).digest("hex")
writeFileSync(output + ".sha256", sha + "  " + filename + "\n")
log(metadata, filename, sha)
