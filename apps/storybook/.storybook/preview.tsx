import type { Preview } from "@storybook/react-vite"
import { CompassProvider, type CompassMode } from "@johnlocke117/compass-ui"
import "@johnlocke117/compass-ui/styles.css"
import "@johnlocke117/compass-ui/fonts.css"
import "../src/catalogue.css"

const preview: Preview = {
  parameters: {
    layout: "fullscreen",
    backgrounds: { disable: true },
  },
  globalTypes: {
    mode: {
      description: "Preview modes",
      toolbar: {
        title: "Mode",
        dynamicTitle: true,
        items: [
          { value: "both", title: "Compare" },
          { value: "light", title: "Light" },
          { value: "dark", title: "Dark" },
          { value: "system", title: "System" },
        ],
      },
    },
    theme: {
      description: "Visual theme",
      toolbar: {
        title: "Theme",
        dynamicTitle: true,
        items: [{ value: "minimal", title: "Minimal" }],
      },
    },
    accent: {
      description: "Accent",
      toolbar: {
        title: "Accent",
        dynamicTitle: true,
        items: [{ value: "vermilion", title: "Vermilion" }],
      },
    },
    motion: {
      description: "Preview motion",
      toolbar: {
        title: "Motion",
        dynamicTitle: true,
        items: [
          { value: "system", title: "System motion" },
          { value: "reduce", title: "Reduced motion" },
        ],
      },
    },
  },
  initialGlobals: { mode: "both", theme: "minimal", accent: "vermilion", motion: "system" },
  decorators: [
    (Story, { globals, parameters }) => {
      if (parameters.providerFree)
        return (
          <main className="catalogue">
            <div className="sheet">
              <Story />
            </div>
          </main>
        )
      const modes: CompassMode[] = globals.mode === "both" ? ["light", "dark"] : [globals.mode]
      return (
        <main className="catalogue" data-motion={globals.motion}>
          {modes.map((mode) => (
            <CompassProvider
              key={mode}
              className="sheet"
              theme={globals.theme}
              accent={globals.accent}
              mode={mode}
            >
              <header className="legend">
                <span>{mode}</span>Minimal / Vermilion
              </header>
              <Story />
            </CompassProvider>
          ))}
        </main>
      )
    },
  ],
}
export default preview
