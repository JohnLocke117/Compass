import { readdir, readFile, writeFile } from "node:fs/promises"
import { dirname, join } from "node:path"

// Bundler resolution accepts extensionless source paths. NodeNext consumers
// need explicit ESM specifiers, including index files, throughout the type graph.
const files = new Set(
  (await readdir("dist", { recursive: true })).filter((f) => f.endsWith(".d.ts")),
)
for (const file of files) {
  const path = join("dist", file)
  const source = await readFile(path, "utf8")
  const output = source.replace(/(from |import\()"([.]{1,2}\/[^"]+)"/g, (match, prefix, name) => {
    if (name.endsWith(".js")) return match
    const target = join(dirname(file), name)
    for (const suffix of ["", "/index"]) {
      if (files.has(target + suffix + ".d.ts")) return prefix + '"' + name + suffix + '.js"'
    }
    throw new Error("Unresolved declaration in " + file + ": " + name)
  })
  if (output !== source) await writeFile(path, output)
}
