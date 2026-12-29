import { copyFile, mkdir, readFile, writeFile } from "node:fs/promises"
import { URL } from "node:url"

const css = await readFile("../tokens/dist/tokens.css", "utf8")
// Declare only custom properties on the document. Explicit scopes always win.
const root = ":root:not([data-compass-mode])"
const light = '[data-compass-mode="light"]'
const dark = '[data-compass-mode="dark"]'
if (!css.startsWith(light) || !css.includes(dark)) throw new Error("Expected both token scopes")
const darkBlock = css.slice(css.indexOf(dark))
const styles =
  css.replace(light, root + ", " + light) +
  "\n@media (prefers-color-scheme: dark) {\n" +
  darkBlock.replace(dark, root + ', [data-compass-preference="system"]') +
  "}\n"
// Vite has already emitted the component CSS Modules into the public stylesheet.
const components = await readFile("dist/styles.css", "utf8")
await writeFile("dist/styles.css", styles + components)

const families = {
  "instrument-sans": [400, 500, 600],
  newsreader: [400, 500],
  "ibm-plex-mono": [400, 500],
}
await mkdir("dist/files", { recursive: true })
const faces = []
for (const [family, weights] of Object.entries(families)) {
  const dir = new URL("./", import.meta.resolve("@fontsource/" + family + "/latin-400.css"))
  await copyFile(new URL("LICENSE", dir), "dist/files/" + family + "-LICENSE.txt")
  for (const weight of weights) {
    const file = family + "-latin-" + weight + "-normal.woff2"
    await copyFile(new URL("files/" + file, dir), "dist/files/" + file)
    faces.push(await readFile(new URL("latin-" + weight + ".css", dir), "utf8"))
  }
}
await writeFile("dist/fonts.css", faces.join("\n"))
