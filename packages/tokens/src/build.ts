import { mkdir, rm, writeFile } from "node:fs/promises"
import catalog from "../source/penpot/catalog.json" with { type: "json" }
import { generate } from "./index.ts"

const { css, ts } = generate(catalog)
const dist = new URL("../dist/", import.meta.url)
await rm(dist, { recursive: true, force: true })
await mkdir(dist, { recursive: true })
await writeFile(new URL("tokens.css", dist), css)
await writeFile(new URL("tokens.ts", dist), ts)
