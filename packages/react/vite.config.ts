import { defineConfig } from "vite"

export default defineConfig({
  build: {
    lib: {
      entry: { index: "src/index.ts", theme: "src/theme/Compass.tsx" },
      cssFileName: "styles",
      formats: ["es"],
    },
    rolldownOptions: {
      external: [/^react(-dom)?(\/|$)/],
      // The built entry directive is verified by scripts/verify-build.mjs.
      checks: { moduleLevelDirective: false },
      output: {
        entryFileNames: "[name].js",
      },
    },
  },
})
