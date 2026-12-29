import assert from "node:assert/strict"

export interface Token {
  name: string
  type: string
  value: unknown
}

export function variable(name: string) {
  return "--compass-" + name.replaceAll(".", "-")
}

function fields(value: unknown, keys: string[]): Record<string, unknown> {
  assert(value && typeof value === "object" && !Array.isArray(value), "Expected composite")
  assert.deepEqual(Object.keys(value).sort(), keys.sort(), "Unexpected composite fields")
  return value as Record<string, unknown>
}

function decimal(value: unknown, min = 0, max = Infinity) {
  assert(typeof value === "string" && /^-?\d+(?:\.\d+)?$/.test(value), "Invalid number or unit")
  const n = Number(value)
  assert(Number.isFinite(n) && n >= min && n <= max, "Number out of range")
  return value
}

function px(value: unknown, signed = false) {
  return decimal(value, signed ? -Infinity : 0) + "px"
}

function typography(value: unknown) {
  const t = fields(value, [
    "fontFamily",
    "fontSize",
    "fontWeight",
    "letterSpacing",
    "lineHeight",
    "textCase",
    "textDecoration",
  ])
  assert(Array.isArray(t.fontFamily) && t.fontFamily.length > 0)
  const families = t.fontFamily.map((family: unknown) => {
    assert(typeof family === "string" && /^[A-Za-z0-9 -]+$/.test(family))
    return JSON.stringify(family)
  })
  assert(typeof t.lineHeight === "string" && t.lineHeight.endsWith("%"))
  decimal(t.lineHeight.slice(0, -1))
  assert(t.textCase === "none")
  assert(t.textDecoration === "none" || t.textDecoration === "underline")
  return {
    "font-family": families.join(", "),
    "font-size": px(t.fontSize),
    "font-weight": decimal(t.fontWeight, 1, 1000),
    "letter-spacing": px(t.letterSpacing, true),
    "line-height": t.lineHeight,
    "text-transform": t.textCase,
    "text-decoration": t.textDecoration,
  }
}

function color(value: unknown) {
  assert(typeof value === "string", "Expected color")
  if (/^#[\da-f]{6}$/i.test(value)) return value
  const rgba = /^rgba\((\d+), (\d+), (\d+), ([\d.]+)\)$/.exec(value)
  assert(rgba, "Invalid color or reference")
  for (const channel of rgba.slice(1, 4)) decimal(channel, 0, 255)
  decimal(rgba[4], 0, 1)
  return value
}

function shadow(value: unknown, reference: Reference) {
  assert(Array.isArray(value) && value.length > 0)
  return value
    .map((layer: unknown) => {
      const s = fields(layer, ["offsetX", "offsetY", "blur", "spread", "color", "inset"])
      assert(typeof s.inset === "boolean")
      const ink = reference(s.color, "color") ?? color(s.color)
      return [
        s.inset ? "inset" : "",
        px(s.offsetX, true),
        px(s.offsetY, true),
        px(s.blur),
        px(s.spread, true),
        ink,
      ]
        .filter(Boolean)
        .join(" ")
    })
    .join(", ")
}

type Reference = (value: unknown, type: string) => string | undefined

export function transform(
  { name, type, value }: Token,
  reference: Reference,
): Record<string, string> {
  if (type === "typography") return typography(value)
  const alias = reference(value, type)
  if (alias) return { "": alias }
  switch (type) {
    case "color":
      return { "": color(value) }
    case "shadow":
      return { "": shadow(value, reference) }
    case "opacity":
      return { "": decimal(value, 0, 1) }
    case "number":
      // Penpot stores both column counts and pixel breakpoints as numbers.
      if (/^layout\.(tablet|desktop)\.min$/.test(name)) return { "": px(value) }
      assert(/^layout\.(mobile|tablet|desktop)\.columns$/.test(name), "Unknown number semantics")
      return { "": decimal(value, 1) }
    case "spacing":
    case "sizing":
    case "borderRadius":
    case "borderWidth":
      return { "": px(value) }
    default:
      throw new Error("Unsupported token type: " + type)
  }
}
