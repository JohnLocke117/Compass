import assert from "node:assert/strict"
import { test } from "node:test"
import catalog from "../source/penpot/catalog.json" with { type: "json" }
import { generate, type Catalog } from "./index.ts"

test("the reviewed snapshot produces stable, matching mode keys", () => {
  const { css, ts } = generate(catalog)
  const reordered = structuredClone(catalog)
  for (const set of reordered.sets) set.tokens.reverse()
  assert.deepEqual(generate(reordered), { css, ts })
  const [light, dark] = css.trim().split("\n\n")
  assert(light && dark)
  const keys = (block: string) => block.match(/--compass-[\w-]+:/g)
  assert.equal(keys(light)?.length, 330)
  assert.deepEqual(keys(light), keys(dark))
  assert.match(light, /--compass-color-accent-surface-hover: #FADFD9;/)
  assert.match(dark, /--compass-color-accent-surface-hover: #422D27;/)
  assert.match(
    light,
    /--compass-color-accent-solid: var\(--compass-color-choice-accent-light-solid\);/,
  )
  assert.match(
    dark,
    /--compass-color-accent-solid: var\(--compass-color-choice-accent-dark-solid\);/,
  )
  assert(light.includes("--compass-color-viz-series-2: var(--compass-color-palette-info-700)"))
  assert(dark.includes("--compass-color-viz-series-2: var(--compass-color-palette-info-300)"))
  assert.match(light, /--compass-opacity-scrim: 0\.32;/)
  assert.match(dark, /--compass-opacity-scrim: 0\.56;/)
})

test("Penpot dimensions, typography and layered shadows preserve their CSS semantics", () => {
  const { css } = generate(catalog)
  for (const declaration of [
    "size-control-md: 40px",
    "layout-tablet-min: 640px",
    "layout-tablet-columns: 8",
    "layout-mobile-margin: var(--compass-space-16)",
    "space-16: 16px",
    'type-link-compact-medium-font-family: "Instrument Sans"',
    "type-link-compact-medium-font-size: 14px",
    "type-link-compact-medium-font-weight: 500",
    "type-link-compact-medium-line-height: 142.85714285714286%",
    "type-link-compact-medium-text-decoration: underline",
    "type-heading-page-letter-spacing: -0.6px",
    "focus-ring: 0px 0px 0px 4px var(--compass-color-border-focus), 0px 0px 0px 2px var(--compass-color-bg-canvas)",
    "elevation-low: 0px 1px 3px 0px rgba(0, 0, 0, 0.24)",
  ])
    assert(css.includes("--compass-" + declaration + ";"), declaration)
})

function reject(pattern: RegExp, edit: (input: Catalog) => void) {
  const input = structuredClone(catalog)
  edit(input)
  assert.throws(() => generate(input), pattern)
}
function token(input: Catalog, name: string, set?: string) {
  const found = input.sets
    .filter((s) => !set || s.name === set)
    .flatMap((s) => s.tokens)
    .find((t) => t.name === name)
  assert(found)
  return found
}
test("rejects drift in the snapshot, theme membership and mode keys or types", () => {
  reject(/baseline counts/, (c) => c.sets[0]?.tokens.pop())
  reject(/theme membership/, (c) => c.themes[0]?.activeSets.pop())
  reject(/Mode mismatch/, (c) => {
    token(c, "color.bg.canvas", "minimal/dark").name = "color.bg.other"
  })
  reject(/Mode mismatch/, (c) => {
    token(c, "color.bg.canvas").type = "shadow"
  })
  reject(/Duplicate token/, (c) => {
    token(c, "space.2").name = "space.4"
  })
  reject(/CSS name collision/, (c) => {
    token(c, "space.2").name = "space-4"
  })
})
test("rejects broken references, including shadow colors and multi-hop cycles", () => {
  reject(/Missing reference/, (c) => {
    token(c, "focus.ring").value = [
      { offsetX: "0", offsetY: "0", blur: "0", spread: "4", color: "{missing}", inset: false },
    ]
  })
  reject(/Incompatible reference/, (c) => {
    token(c, "color.bg.canvas").value = "{space.4}"
  })
  reject(/Reference cycle/, (c) => {
    token(c, "space.16").value = "{layout.mobile.margin}"
  })
})
test("rejects unsupported types, invalid units, colors and opacity", () => {
  reject(/Unsupported token type/, (c) => {
    token(c, "space.2").type = "unknown"
  })
  reject(/Invalid number or unit/, (c) => {
    token(c, "space.2").value = "2rem"
  })
  reject(/Invalid color/, (c) => {
    token(c, "color.bg.canvas").value = "#GGGGGG"
  })
  reject(/out of range/, (c) => {
    token(c, "opacity.scrim").value = "1.1"
  })
})
