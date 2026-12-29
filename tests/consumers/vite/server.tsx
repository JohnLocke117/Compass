import { readFile, writeFile } from "node:fs/promises"
import { renderToString } from "react-dom/server"
import { Example } from "./Example"

const template = await readFile("dist/index.html", "utf8")
await writeFile(
  "dist/index.html",
  template.replace("<!--ssr-->", () => renderToString(<Example />)),
)
