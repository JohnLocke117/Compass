# Compass

Compass is a shared UI kit for React applications. Phase 4.5 adds the Storybook catalogue.
All workspaces are private. The local `compass-ui` entry exports the theme API.

## Local development

Use Node.js 26.15.0 (`.nvmrc`) and npm 11.21.3 (`packageManager` in `package.json`).
With nvm, run `nvm install` from the repository root. If needed, run
`npm install --global npm@11.21.3` for that Node installation.

Run these commands from the root using the single checked-in lockfile.

```sh
npm ci
npm run check
npm run build
npm run theme:check
```

| Command                   | Purpose                                                                         |
| ------------------------- | ------------------------------------------------------------------------------- |
| `npm run format`          | Format authored code, manifests, configuration and READMEs                      |
| `npm run format:check`    | Check formatting without writing                                                |
| `npm run lint`            | Lint source and tooling                                                         |
| `npm run typecheck`       | Check tokens, React and stories with strict TypeScript                          |
| `npm run check`           | Run formatting, lint, type and token checks                                     |
| `npm run tokens:check`    | Validate the snapshot and exercise token transforms and failure cases           |
| `npm run build`           | Compile tokens, build React ESM and declarations, then verify the local package |
| `npm run theme:check`     | Run the built package in installed Google Chrome using Playwright Core          |
| `npm run storybook`       | Build Compass and start [Storybook](http://127.0.0.1:6006/)                     |
| `npm run storybook:build` | Build Compass and the static catalogue                                          |

CI runs the clean install, checks, library build, Chrome verification and static catalogue build on pull requests and pushes to dev and main.

## Workspaces

- `packages/tokens` generates framework-independent CSS and typed values from the [Penpot snapshot](packages/tokens/README.md).
- `packages/react` owns `compass-ui`, the only planned distribution. Vite builds `dist/index.js` with React 19 and React DOM external. TypeScript then emits `dist/index.d.ts`. The smoke check resolves the local package by name and checks for private workspace references.
- `apps/storybook` hosts the [catalogue and interactive examples](apps/storybook/README.md).

Keep generated output out of Git. Future consumer fixtures will live outside the workspace list and install the local archive.

## Using the theme

Import the theme CSS once. It provides Minimal with Vermilion and follows the system preference
without a provider. Only Compass custom properties are set on the document. The host owns
page styling. Add a provider for interactive mode switching.

```tsx
import { CompassProvider, CompassScope, useCompass } from "compass-ui"
import "compass-ui/styles.css"
import "compass-ui/fonts.css" // optional

function ModeSwitch() {
  const { mode, resolvedMode, setMode } = useCompass()
  return (
    <button type="button" onClick={() => setMode(resolvedMode === "light" ? "dark" : "light")}>
      Current preference is {mode}
    </button>
  )
}

export function App() {
  return (
    <CompassProvider theme="minimal" accent="vermilion" defaultMode="system" storageKey="app.mode">
      <ModeSwitch />
      <CompassScope mode="dark">Dark preview</CompassScope>
    </CompassProvider>
  )
}
```

- Set the preference to `light`, `dark` or `system`. The hook reports a resolved Light or Dark mode.
  System preference listeners are removed when the preference changes or the boundary unmounts.
- Persistence is opt-in. A nonempty `storageKey` enables local storage and a pre-paint script
  inside the provider. Pass a CSP `nonce` when required. Blocked storage falls back to memory.
  CSS applies system colors before hydration. Server-rendered hook text uses a Light fallback
  for system mode, so avoid relying on it for first-paint content.
- For a controlled provider, use `mode` and `onModeChange`. Supply the same initial mode on server
  and client. The host handles persistence. Outside a provider and in fixed scopes, the hook is
  read-only and `setMode` has no effect.
- Each provider or scope renders a div with theme, resolved mode and accent data attributes.
  For a portal, wrap its contents **inside** the portal with an inheriting scope, for example
  `createPortal(<CompassScope>{children}</CompassScope>, container)`. This copies the originating
  React context to the portal DOM boundary. An explicit scope mode overrides that preference.
- The optional stylesheet self-hosts normal Latin faces for Instrument Sans (400/500/600),
  Newsreader (400/500) and IBM Plex Mono (400/500). The Fontsource WOFF2 files and their
  [SIL Open Font License](https://openfontlicense.org/open-font-license-official-text/) notices
  ship together in `dist/files`. Keep the notices with redistributed fonts.

## Phase 4.6 handoff

Add Vitest, React Testing Library, Storybook browser interactions, axe-core and Playwright
coverage. Demonstrate a failing case and its correction. Pin visual rendering conditions
before reviewing screenshots.

See the [architecture](docs/ARCHITECTURE.md), [roadmap](docs/ROADMAP.md) and
[scaffold acceptance criteria](docs/PHASE-4.2-HANDOFF.md).
