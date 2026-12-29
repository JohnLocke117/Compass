import { addons } from "storybook/manager-api"
import { create } from "storybook/theming/create"

addons.setConfig({
  sidebar: { showRoots: false },
  layoutCustomisations: {
    showPanel: (state, defaultValue) =>
      state.storyId?.startsWith("introduction--") ||
      state.storyId?.startsWith("foundations--") ||
      state.storyId?.startsWith("patterns--") ||
      state.storyId?.startsWith("components-theme--")
        ? false
        : defaultValue,
  },
  theme: create({
    base: "light",
    brandTitle: "Compass",
    colorSecondary: "#C9361F",
    colorPrimary: "#C9361F",
  }),
})
