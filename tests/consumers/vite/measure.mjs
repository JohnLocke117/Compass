import { log } from "node:console"
import { gzipSync } from "node:zlib"
import { build } from "vite"

// Track what survives a Button-only import before defining size budgets.
const { output } = await build({
  configFile: false,
  build: {
    write: false,
    rolldownOptions: {
      input: "button-only.ts",
      preserveEntrySignatures: "strict",
      external: [/^react(-dom)?(\/|$)/],
      checks: { moduleLevelDirective: false },
    },
  },
})
for (const chunk of output) {
  if (chunk.type !== "chunk") continue
  log("Button-only import:", chunk.exports, gzipSync(chunk.code).length, "bytes gzip")
  for (const [id, info] of Object.entries(chunk.modules)) {
    if (id.includes("/compass-ui/"))
      log(id.split("/compass-ui/").at(-1), info.renderedLength, "bytes retained")
  }
}
