# Compass

Compass is a shared UI kit for React applications. The packed library is verified in standalone Vite and Next.js apps.
Only the React workspace is publishable. See the [release procedure](docs/RELEASE.md). The local `@johnlocke117/compass-ui` entry exports Actions, Inputs, Selection, Feedback, Surfaces, Navigation, Data Display and the theme API.

## Local development

Use Node.js 26.15.0 (`.nvmrc`) and npm 11.21.3 (`packageManager` in `package.json`).
With nvm, run `nvm install` from the repository root. If needed, run
`npm install --global npm@11.21.3` for that Node installation.

Run these commands from the root using the single checked-in lockfile.

```sh
npm ci
npx playwright install --no-shell chromium
npm run check
npm test
```

| Command                     | Purpose                                                                         |
| --------------------------- | ------------------------------------------------------------------------------- |
| `npm run format`            | Format authored code, manifests, configuration and READMEs                      |
| `npm run format:check`      | Check formatting without writing                                                |
| `npm run lint`              | Lint source and tooling                                                         |
| `npm run typecheck`         | Check tokens, React and stories with strict TypeScript                          |
| `npm run check`             | Run formatting, lint, type, token and registry checks                           |
| `npm run tokens:check`      | Validate the snapshot and exercise token transforms and failure cases           |
| `npm run build`             | Compile tokens, build React ESM and declarations, then verify the local package |
| `npm run theme:check`       | Check SSR, first paint and hydration with pinned Chromium                       |
| `npm test`                  | Run unit, browser and hydration checks                                          |
| `npm run test:unit`         | Run Vitest and React Testing Library                                            |
| `npm run test:browser`      | Build Storybook and run Chromium interactions, axe and visual checks            |
| `npm run test:release`      | Build Storybook and run Chromium, Firefox and WebKit                            |
| `npm run test:consumers`    | Pack once and verify Vite and Next.js with and without Tailwind                 |
| `npm run storybook`         | Build Compass and start [Storybook](http://127.0.0.1:6006/)                     |
| `npm run storybook:pack`    | Build a checked Storybook archive with a SHA-256 checksum                       |
| `npm run storybook:preview` | Serve the built site on the loopback interface at port 6107                     |
| `npm run storybook:build`   | Build Compass and the static catalogue                                          |

CI runs the checks and Chromium tests on pull requests and pushes to dev and main. Pushes to main also exercise Firefox and WebKit. See the [testing guide](tests/README.md) for browser installation and visual review.

## Workspaces

- `packages/tokens` generates framework-independent CSS and typed values from the [Penpot snapshot](packages/tokens/README.md).
- `packages/react` owns `@johnlocke117/compass-ui`, the only npm distribution. Vite builds `dist/index.js` with React 19 and React DOM external. TypeScript then emits `dist/index.d.ts`. The smoke check resolves the local package by name and checks for private workspace references.
- `apps/storybook` hosts the [catalogue and interactive examples](apps/storybook/README.md).

Keep generated output out of Git. The [consumer fixtures](tests/README.md#packed-consumers) install the local archive outside the workspace.

## Using the theme

Import the theme CSS once. It provides Minimal with Vermilion and follows the system preference
without a provider. Only Compass custom properties are set on the document. The host owns
page styling. Add a provider for interactive mode switching.

```tsx
import { CompassProvider, CompassScope, useCompass } from "@johnlocke117/compass-ui"
import "@johnlocke117/compass-ui/styles.css"
import "@johnlocke117/compass-ui/fonts.css" // optional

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

## Button

```tsx
import { Button } from "@johnlocke117/compass-ui"
import "@johnlocke117/compass-ui/styles.css"

export function SaveButton({ saving }: { saving: boolean }) {
  return (
    <Button type="submit" intent="accent" loading={saving}>
      Save changes
    </Button>
  )
}
```

Button defaults to `type="button"`, `appearance="primary"`, `intent="default"` and `size="md"`.
Other appearances are `secondary`, `soft` and `quiet`. Choose `accent` or `destructive` for
intent and `sm` or `lg` for alternate sizes. Native attributes, handlers and the React 19 ref
reach the button, including when composed with a Radix trigger using `asChild`.

Use a visible label and pass decorative artwork through `leadingIcon` or `trailingIcon`.
Keep interactive children out of the button. Loading sets `aria-busy` and disables the native
button, taking it out of the tab order. Focus does not automatically return when loading ends.
To keep the original width and accessible name, the spinner replaces an icon or covers the label.

## Component guides

See the [Actions](docs/ACTIONS.md), [Inputs](docs/INPUTS.md), [Selection](docs/SELECTION.md), [Feedback](docs/FEEDBACK.md), [Surfaces](docs/SURFACES.md), [Navigation](docs/NAVIGATION.md) and [Data Display](docs/DATA-DISPLAY.md)
guides. Open Patterns in Storybook to review registration, report settings, search, export activity, access settings, queues and collections.
See the [Checkpoint D review and migration notes](docs/CHECKPOINT-D.md) for the seven-family Document Access flow.
See the [architecture](docs/ARCHITECTURE.md) and [roadmap](docs/ROADMAP.md) for the next phases.
