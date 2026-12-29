import { defineConfig } from "vite"

export default defineConfig({
  build: {
    lib: {
      entry: { client: "src/client.ts", index: "src/index.ts", theme: "src/theme/Compass.tsx" },
      cssFileName: "styles",
      formats: ["es"],
    },
    rolldownOptions: {
      // Keep the client entry intact when re-exporting it from the server-safe root.
      external: [
        "@radix-ui/react-tabs",
        "@radix-ui/react-dialog",
        "@radix-ui/react-dismissable-layer",
        "@radix-ui/react-popover",
        "@radix-ui/react-tooltip",
        "@floating-ui/react-dom",
        "@radix-ui/react-select",
        "@radix-ui/react-toast",
        "@radix-ui/react-dropdown-menu",
        "./client.js",
        /^react(-dom)?(\/|$)/,
      ],
      // The built entry directive is verified by scripts/verify-build.mjs.
      checks: { moduleLevelDirective: false },
      output: {
        entryFileNames: "[name].js",
        chunkFileNames: "shared.js",
      },
    },
  },
})
