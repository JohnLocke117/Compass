import { execFileSync } from "node:child_process"
import { cpSync, copyFileSync, mkdirSync, mkdtempSync, rmSync } from "node:fs"
import { tmpdir } from "node:os"
import { basename, join, resolve } from "node:path"
import process from "node:process"
import { inspectArchive } from "./inspect.mjs"

const fixtures = import.meta.dirname
const root = resolve(fixtures, "../..")
const temp = mkdtempSync(join(tmpdir(), "compass-consumers-"))
const apps = ["vite", "next"]
const tailwind = join(temp, "tailwind")
const env = { ...process.env, NEXT_TELEMETRY_DISABLED: "1", NODE_PATH: "" }
function run(cwd, command, ...args) {
  execFileSync(command, args, { cwd, env, stdio: "inherit" })
}
function install(name) {
  const cwd = join(temp, name)
  cpSync(join(fixtures, name), cwd, {
    recursive: true,
    filter: (path) => !["node_modules", ".next", "dist", "build-server"].includes(basename(path)),
  })
  run(cwd, "npm", "ci", "--ignore-scripts", "--no-audit", "--no-fund")
}

try {
  const [pack] = JSON.parse(
    execFileSync("npm", ["pack", "-w", "packages/react", "--pack-destination", temp, "--json"], {
      cwd: root,
      encoding: "utf8",
    }),
  )
  const archive = join(temp, pack.filename)
  inspectArchive(pack, archive)
  const minimum = join(temp, "react-minimum")
  mkdirSync(minimum)
  copyFileSync(join(fixtures, "shared/verify.mjs"), join(minimum, "verify.mjs"))
  run(
    minimum,
    "npm",
    "install",
    "--prefix",
    minimum,
    "--ignore-scripts",
    "--no-save",
    "--no-audit",
    "--no-fund",
    archive,
    "react@19.0.0",
    "react-dom@19.0.0",
  )
  run(minimum, process.execPath, "verify.mjs")
  for (const name of apps) {
    const cwd = join(temp, name)
    install(name)
    cpSync(join(fixtures, "shared"), cwd, { recursive: true })
    run(
      cwd,
      "npm",
      "install",
      "--prefer-offline",
      "--ignore-scripts",
      "--no-save",
      "--no-audit",
      "--no-fund",
      archive,
    )
    run(cwd, process.execPath, "verify.mjs")
  }

  run(join(temp, "vite"), process.execPath, "measure.mjs")

  for (const mode of ["plain", "tailwind"]) {
    if (mode === "tailwind") {
      install("tailwind")
      run(
        tailwind,
        "node_modules/.bin/tailwindcss",
        "-i",
        "input.css",
        "-o",
        "output.css",
        "--minify",
      )
      for (const name of apps)
        copyFileSync(join(tailwind, "output.css"), join(temp, name, "host.css"))
    }
    for (const name of apps) run(join(temp, name), "npm", "run", "build")
    env.CONSUMER_DIR = temp
    env.CONSUMER_MODE = mode
    run(
      root,
      "node_modules/.bin/playwright",
      "test",
      "--config",
      "tests/consumers/playwright.config.ts",
    )
  }
  // Preserve the exact validated tarball for local inspection.
  mkdirSync(join(root, "dist"), { recursive: true })
  copyFileSync(archive, join(root, "dist", pack.filename))
} finally {
  rmSync(temp, { recursive: true, force: true })
}
