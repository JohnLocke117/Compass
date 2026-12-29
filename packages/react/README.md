# Compass

React 19 components for actions, inputs, selection, feedback, surfaces, navigation and data display.

```sh
npm install --save-exact @johnlocke117/compass-ui
```

Load the stylesheet once at your application root. Import the optional fonts to self-host Instrument Sans, Newsreader and IBM Plex Mono. No Tailwind configuration is required.

```tsx
import "@johnlocke117/compass-ui/styles.css"
import "@johnlocke117/compass-ui/fonts.css"
import { Button, CompassProvider } from "@johnlocke117/compass-ui"

export function App() {
  return (
    <CompassProvider defaultMode="system">
      <Button>Save changes</Button>
    </CompassProvider>
  )
}
```

Install matching React and React DOM 19 versions. Use client components for hooks and event handlers. Use `CompassScope` for a local light or dark override.

## Workspace controls

Use DropdownMenu for commands, Disclosure to reveal details and EmptyState for recovery actions. CodeBlock renders literal text with optional clipboard support. Metric displays a formatted value and context. See the [component and pattern guide](https://github.com/JohnLocke117/Compass/blob/main/docs/PHASE-7-B.md).

Choose a controlled prop or its default counterpart per state. Select and Combobox submit only choices represented in their options. A required Combobox needs a committed choice even when the query matches an option exactly.

Review the [changelog](https://github.com/JohnLocke117/Compass/blob/main/packages/react/CHANGELOG.md) before upgrading. During 0.x, minor releases can include breaking changes.

Compass code is MIT licensed. Each bundled font family retains its SIL Open Font License in `dist/files`.
