import type { StorybookConfig } from "@storybook/react-vite"
import { readFile } from "node:fs/promises"
import { fileURLToPath } from "node:url"
import { mergeConfig, type Plugin } from "vite"

// Vite follows the font URLs in fonts.css but does not include their notices.
const fontNotices: Plugin = {
  name: "compass-font-notices",
  apply: "build",
  async generateBundle() {
    for (const family of ["instrument-sans", "ibm-plex-mono", "newsreader"]) {
      const fileName = family + "-LICENSE.txt"
      const source = await readFile(
        new URL("../../../packages/react/dist/files/" + fileName, import.meta.url),
      )
      this.emitFile({ type: "asset", fileName, source })
    }
  },
}

export default {
  framework: "@storybook/react-vite",
  features: { sidebarOnboardingChecklist: false, docgenServer: false },
  storySorts: [{ order: ["Introduction", "Foundations", "Components", "Patterns", "Playground"] }],
  stories: ["../src/**/*.stories.tsx", "../../../packages/react/src/**/*.stories.tsx"],
  typescript: { reactDocgen: false },
  viteFinal(config, { configType }) {
    const source = fileURLToPath(new URL("../../../packages/react/src/index.ts", import.meta.url))
    return mergeConfig(config, {
      plugins: [fontNotices],
      resolve: {
        dedupe: ["react", "react-dom"],
        alias:
          configType === "DEVELOPMENT"
            ? [{ find: /^@johnlocke117\/compass-ui$/, replacement: source }]
            : [],
      },
    })
  },
} satisfies StorybookConfig
