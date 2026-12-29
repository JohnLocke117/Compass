import assert from "node:assert/strict"
import { transform, variable, type Token } from "./values.ts"

export interface Catalog {
  baseline: string
  exportedAt: string
  fileId: string
  sets: { name: string; tokens: Token[] }[]
  themes: { group: string; name: string; activeSets: string[] }[]
}

const baseline = {
  "core/color": 62,
  "core/typography": 21,
  "core/spacing": 20,
  "core/sizing": 18,
  "core/geometry": 10,
  "accent/vermilion": 15,
  "minimal/light": 58,
  "minimal/dark": 58,
}

function select(catalog: Catalog, mode: "Light" | "Dark") {
  function membership(group: string, name: string) {
    const matches = catalog.themes.filter((t) => t.group === group && t.name === name)
    const [theme] = matches
    assert(theme && matches.length === 1, "Expected one theme: " + name)
    return theme.activeSets
  }
  const core = Object.keys(baseline).filter((key) => key.startsWith("core/"))
  const modeSets = membership("Minimal mode", mode)
  const accent = membership("Accent", "Vermilion")
  assert.deepEqual(
    [...modeSets].sort(),
    [...core, "minimal/" + mode.toLowerCase()].sort(),
    mode + " theme membership",
  )
  assert.deepEqual(accent, ["accent/vermilion"], "Accent theme membership")
  const active = [...modeSets, ...accent]
  const tokens = new Map<string, Token>()
  for (const set of catalog.sets) {
    if (!active.includes(set.name)) continue
    for (const token of set.tokens) {
      assert(/^[a-z0-9-]+(?:\.[a-z0-9-]+)*$/.test(token.name), "Invalid token name: " + token.name)
      assert(!tokens.has(token.name), "Duplicate token: " + token.name)
      tokens.set(token.name, token)
    }
  }
  assert.equal(tokens.get("type.link.compact-medium")?.type, "typography")
  assert.equal(tokens.get("color.accent.surface-hover")?.type, "color")
  return tokens
}

function compile(tokens: Map<string, Token>) {
  const output = new Map<string, string>()
  const visiting = new Set<string>()
  const done = new Set<string>()
  function visit(token: Token) {
    const { name } = token
    if (done.has(name)) return
    assert(!visiting.has(name), "Reference cycle: " + [...visiting, name].join(" → "))
    visiting.add(name)
    const values = transform(token, (value, type) => {
      if (typeof value !== "string") return
      const target = /^\{([^{}]+)\}$/.exec(value)?.[1]
      if (!target) return
      const other = tokens.get(target)
      assert(other, "Missing reference: " + target)
      assert.equal(other.type, type, "Incompatible reference: " + target)
      visit(other)
      return "var(" + variable(target) + ")"
    })
    for (const [field, value] of Object.entries(values)) {
      const key = name + (field ? "." + field : "")
      const css = variable(key)
      assert(!output.has(css), "CSS name collision: " + css)
      output.set(css, value)
    }
    visiting.delete(name)
    done.add(name)
  }
  for (const token of tokens.values()) {
    try {
      visit(token)
    } catch (error) {
      throw new Error(token.name + ": " + String(error), { cause: error })
    }
  }
  return Object.fromEntries([...output.keys()].sort().map((key) => [key, output.get(key)!]))
}

export function generate(catalog: Catalog) {
  assert.equal(
    catalog.fileId,
    "f58314f6-2d68-802a-8009-291c5539265f",
    "Expected Compass Design Kit",
  )
  assert(
    catalog.baseline && Number.isFinite(Date.parse(catalog.exportedAt)),
    "Missing snapshot provenance",
  )
  assert.equal(catalog.sets.length, Object.keys(baseline).length)
  assert.deepEqual(
    Object.fromEntries(catalog.sets.map((s) => [s.name, s.tokens.length])),
    baseline,
    "Review Penpot baseline counts",
  )
  const light = select(catalog, "Light")
  const dark = select(catalog, "Dark")
  for (const [name, token] of light)
    assert.equal(dark.get(name)?.type, token.type, "Mode mismatch: " + name)
  const modes = { light: compile(light), dark: compile(dark) }
  const css =
    Object.entries(modes)
      .map(([mode, values]) => {
        const declarations = Object.entries(values).map(
          ([key, value]) => "  " + key + ": " + value + ";",
        )
        return [`[data-compass-mode="${mode}"] {`, ...declarations, "}"].join("\n")
      })
      .join("\n\n") + "\n"
  const ts =
    "export const tokens = " +
    JSON.stringify(modes, null, 2) +
    " as const\n" +
    "export type TokenMode = keyof typeof tokens\n" +
    "export type TokenVariable = keyof (typeof tokens)[TokenMode]\n"
  return { css, ts }
}
