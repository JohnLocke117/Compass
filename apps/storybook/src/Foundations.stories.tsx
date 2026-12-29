import type { Meta } from "@storybook/react-vite"
import { useCompass } from "@johnlocke117/compass-ui"
import { useLayoutEffect, useRef, useState } from "react"
import { names, css, typeNames, typeStyle, variable } from "./tokens"

export default { title: "Foundations" } satisfies Meta

function Value({ name }: { name: string }) {
  const ref = useRef<HTMLOutputElement>(null)
  const { resolvedMode } = useCompass()
  const [value, setValue] = useState("")
  useLayoutEffect(() => {
    if (ref.current) setValue(getComputedStyle(ref.current).getPropertyValue(variable(name)).trim())
  }, [name, resolvedMode])
  return <output ref={ref}>{value}</output>
}

export function Colours() {
  const { resolvedMode } = useCompass()
  return (
    <article className="guide">
      <h1>Colours</h1>
      <p>
        Use semantic roles for surfaces, text and actions. The palette below shows their source
        colours.
      </p>
      <div
        className="accent-strip"
        role="img"
        aria-label="Vermilion surface, hover, solid and graphic colours"
      >
        {["surface", "surface-hover", "solid", "graphic"].map((role) => (
          <span key={role} style={{ background: css("color.accent." + role) }} />
        ))}
      </div>
      {["minimal/" + resolvedMode, "accent/vermilion", "core/color"].map((set) => (
        <section key={set}>
          <h2>{set}</h2>
          {names(set, "color").map((name) => (
            <div key={name} className="row">
              <span className="chip" style={{ background: css(name) }} />
              <code>{name}</code>
              <Value name={name} />
            </div>
          ))}
        </section>
      ))}
    </article>
  )
}

export function Typography() {
  return (
    <article className="guide">
      <h1>Typography</h1>
      <p>
        Newsreader for editorial headings, Instrument Sans for controls and body copy, IBM Plex Mono
        for identifiers and numbers.
      </p>
      {typeNames.map((name) => (
        <section className="sample" key={name}>
          <code>{name}</code>
          <div style={typeStyle(name)}>
            {name.includes("mono") ? "0123456789 / Aa" : "The quick brown fox"}
          </div>
        </section>
      ))}
    </article>
  )
}

export function Dimensions() {
  return (
    <article className="guide">
      <h1>Dimensions</h1>
      <p>Bars show the actual length up to the width of the preview. Column counts are unitless.</p>
      {["core/spacing", "core/sizing", "core/geometry"].map((set) => (
        <section key={set}>
          <h2>{set}</h2>
          {names(set).map((name) => (
            <div key={name} className="measure">
              <code>{name}</code>
              <Value name={name} />
              {!name.endsWith(".columns") && <div style={{ width: css(name) }} />}
            </div>
          ))}
        </section>
      ))}
    </article>
  )
}

export function Elevation() {
  const { resolvedMode } = useCompass()
  return (
    <article className="guide">
      <h1>Elevation</h1>
      <p>Shadows and focus rings use the colours of their enclosing scope.</p>
      {names("minimal/" + resolvedMode, "shadow").map((name) => (
        <div className="raised" key={name} style={{ boxShadow: css(name) }}>
          <code>{name}</code>
        </div>
      ))}
    </article>
  )
}
