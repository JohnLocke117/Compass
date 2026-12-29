import type { Meta, StoryObj } from "@storybook/react-vite"
import {
  CompassProvider,
  CompassScope,
  useCompass,
  type CompassMode,
} from "@johnlocke117/compass-ui"

export default { title: "Components/Theme" } satisfies Meta

function Preference() {
  const { mode, resolvedMode, setMode } = useCompass()
  return (
    <div className="surface">
      <label>
        Mode preference{" "}
        <select
          value={mode}
          onChange={(event) => setMode(event.currentTarget.value as CompassMode)}
        >
          <option value="system">System</option>
          <option value="light">Light</option>
          <option value="dark">Dark</option>
        </select>
      </label>
      <p>
        Resolved mode <code>{resolvedMode}</code>
      </p>
    </div>
  )
}

export function Provider() {
  const { mode } = useCompass()
  const key = "compass.storybook." + mode
  return (
    <article className="guide">
      <h1>CompassProvider</h1>
      <p>
        Each preview remembers its own preference on this device. Choose System to follow the
        operating system.
      </p>
      <CompassProvider defaultMode={mode} storageKey={key}>
        <Preference />
      </CompassProvider>
      <pre>{`<CompassProvider defaultMode="${mode}" storageKey="${key}">
  <Preference />
</CompassProvider>`}</pre>
      <p>
        Read the current preference with <code>useCompass()</code>. For controlled state, pass{" "}
        <code>mode</code> and <code>onModeChange</code> to the provider.
      </p>
    </article>
  )
}

export function Scope() {
  const { resolvedMode } = useCompass()
  const other = resolvedMode === "dark" ? "light" : "dark"
  return (
    <article className="guide">
      <h1>CompassScope</h1>
      <p>The nested surface uses the opposite mode. It leaves the surrounding preview unchanged.</p>
      <CompassScope mode={other}>
        <div className="surface">This scope is {other}.</div>
      </CompassScope>
      <pre>{`<CompassScope mode="${other}">
  <Preview />
</CompassScope>`}</pre>
    </article>
  )
}

function Defaults() {
  const { resolvedMode } = useCompass()
  return (
    <article className="guide">
      <h1>Without a provider</h1>
      <p>This preview uses the system preference directly. The mode toolbar has no effect here.</p>
      <div className="surface">Your system is using {resolvedMode} mode.</div>
      <pre>{'import "@johnlocke117/compass-ui/styles.css"'}</pre>
      <p>
        The stylesheet supplies custom properties without changing the page background or resetting
        host styles.
      </p>
    </article>
  )
}

export const ProviderFree: StoryObj = {
  parameters: { providerFree: true },
  render: () => <Defaults />,
}
