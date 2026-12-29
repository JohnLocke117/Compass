import catalog from "../../../packages/tokens/source/penpot/catalog.json"

export function names(set: string, type?: string) {
  const source = catalog.sets.find((s) => s.name === set)
  if (!source) throw new Error("Missing token set " + set)
  return source.tokens.filter((t) => !type || t.type === type).map((t) => t.name)
}
export function variable(name: string) {
  return "--compass-" + name.replaceAll(".", "-")
}
export function css(name: string) {
  return `var(${variable(name)})`
}

export const typeNames = names("core/typography")
export function typeStyle(name: string) {
  return {
    fontFamily: css(name + ".font-family"),
    fontSize: css(name + ".font-size"),
    fontWeight: css(name + ".font-weight"),
    lineHeight: css(name + ".line-height"),
    letterSpacing: css(name + ".letter-spacing"),
    textDecoration: css(name + ".text-decoration"),
    "--case": css(name + ".text-transform"),
  }
}
