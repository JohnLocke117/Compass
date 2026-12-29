import type { Meta } from "@storybook/react-vite"
export default { title: "Introduction" } satisfies Meta

function Dial() {
  return (
    <svg
      className="dial"
      aria-hidden="true"
      viewBox="-110 -110 220 220"
      fill="none"
      stroke="currentColor"
    >
      <circle r="100" opacity=".32" />
      <circle r="70" opacity=".24" strokeDasharray="2 4" />
      {Array.from({ length: 72 }, (_, i) => (
        <path
          key={i}
          d={i % 9 ? "M0 -97v5" : "M0 -97v14"}
          transform={"rotate(" + i * 5 + ")"}
          opacity={i % 9 ? ".45" : "1"}
        />
      ))}
      <path d="M-78 0H78M0-78V78" opacity=".25" />
      <g transform="rotate(32)" stroke="none">
        <path d="M0 -85L15 0H-15Z" fill="var(--compass-color-accent-graphic)" />
        <path d="M0 85L15 0H-15Z" fill="currentColor" />
        <circle r="5" fill="var(--compass-color-bg-canvas)" />
      </g>
    </svg>
  )
}

export function Overview() {
  return (
    <article className="guide">
      <div className="hero">
        <Dial />
        <h1>Compass</h1>
        <p>A shared React design system for building interfaces across products.</p>
      </div>
      <h2>Explore the kit</h2>
      <ol className="directory">
        <li>
          <strong>Foundations</strong>Compare colour roles, type styles, spacing and elevation.
        </li>
        <li>
          <strong>Components</strong>Browse seven component families and try their theme settings.
        </li>
        <li>
          <strong>Patterns</strong>Explore registration, navigation and table interactions.
        </li>
        <li>
          <strong>Playground</strong>Try your own copy at different widths and type scales.
        </li>
      </ol>
      <h2>Getting started</h2>
      <pre>npm install --save-exact @johnlocke117/compass-ui</pre>
      <p>Load the stylesheet once. Add a provider to let users change modes.</p>
      <pre>{`import { CompassProvider } from "@johnlocke117/compass-ui"
import "@johnlocke117/compass-ui/styles.css"
import "@johnlocke117/compass-ui/fonts.css" // optional

<CompassProvider defaultMode="system">
  <App />
</CompassProvider>`}</pre>
    </article>
  )
}
