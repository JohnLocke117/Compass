# Compass engineering architecture

**Phase 6 · React package `@johnlocke117/compass-ui`**

Compass is the source of truth for shared UI. The Compass Design Kit in Penpot records approved visual decisions. The repository defines tokens, component behaviour, public APIs and tests. Storybook demonstrates the supported combinations. Atlas records the reasoning behind decisions. Applications own routing, data, authentication and business logic.

Design components from reusable interaction needs, native web semantics, accessibility guidance and the [component checklist](../AGENTS.md). When a design leaves behaviour unclear, test the interaction, document the decision and reconcile the design and implementation before treating it as a shared contract.

Xenon and Project Halo will each receive a complete UI rewrite using Compass after the [maturity review](ROADMAP.md#compass-maturity-review). Their current screens, styles, component APIs and implementation choices impose no compatibility requirements. Exclude legacy adapters, product-specific variants and replicas of those interfaces from Compass. Evaluate future requests against shared use cases and keep product-specific code in the applications.

## 1. Repository and dependency boundaries

Use npm workspaces, one root lockfile and explicit root scripts. Keep product repositories independent. Start with three workspaces.

| Location | Responsibility | Distribution |
| --- | --- | --- |
| `packages/tokens` | Penpot snapshots, validation, transforms, CSS and typed output | Private, framework independent |
| `packages/react` | Components, theme, compiled styles, optional font assets, public types | Sole release candidate, named `@johnlocke117/compass-ui` |
| `apps/storybook` | Development server, global controls, foundations, patterns | Private workspace, static site build |
| `tests/consumers/` | Isolated Vite React and Next.js App Router fixtures | Outside workspace linking |
| `tests/browser/` and `tests/visual/` | Cross-browser journeys and visual baselines | Test only |
| `scripts/` and `.github/workflows/` | Shared checks, packaging, release automation | Repository tooling |

Tokens feed React at build time. Storybook consumes React. The published archive must resolve without unpublished workspace packages. Keep React and React DOM external, including JSX runtime subpaths. Declare React 19 peers and install development copies for tooling. Test the advertised range before release. Keep the root, tokens and Storybook private. Only the React package is configured for public distribution.

Use strict TypeScript with `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`, `verbatimModuleSyntax`, `isolatedModules` and bundler resolution. Use ESLint and Prettier consistently. npm scripts coordinate builds until measurements justify a task orchestrator.

## 2. Design token flow

The [Compass Design Kit](https://design.penpot.app/?screen=workspace&team-id=f58314f6-2d68-802a-8009-281d3dc9986d&file-id=f58314f6-2d68-802a-8009-291c5539265f&page-id=147f76d7-a6bc-8046-8009-29a501d8a556) original baseline was **Compass · 3.8 · Consolidated and verified**. Its 19 pages include Foundations, the Components directory, seven families and their playground studies. The audit recorded 49 sets, 719 variants and 252 definitions. Treat counts as migration checks, not permanent limits.

Phase 7.2 adds five visualization roles per mode. The current snapshot has 262 definitions.

| Current set | Count |
| --- | ---: |
| Core colour | 62 |
| Typography | 21 |
| Spacing | 20 |
| Sizing | 18 |
| Geometry | 10 |
| Vermilion | 15 |
| Minimal Light | 58 |
| Minimal Dark | 58 |

1. Review the visual change in Penpot. Initiate an export and preserve the raw JSON structure in `packages/tokens/source/penpot/` with file ID, baseline, export date and set selection. Retain theme metadata.
2. Normalize into a consistent token format in memory. Evaluate Style Dictionary against real aliases, composite typography, shadows, colour values and units. Keep custom transforms small and tested. Never invent values to fill gaps.
3. Fail on missing references, cycles, unsupported types, invalid units, name collisions or mismatched Light/Dark semantic keys and types. Check `type.link.compact-medium` and `color.accent.surface-hover` explicitly.
4. Generate deterministic CSS and typed definitions under ignored `dist/` directories. Compare two clean builds. Verify representative computed values against Penpot in both modes.
5. Review snapshot changes with Storybook comparisons. CI builds from Git without contacting Penpot. Never edit generated output by hand.

Primitive values feed semantic roles. Components use semantic variables and private local aliases such as `--_button-height`. Prefix shared variables with `--compass-`. Document the supported subset before exposing overrides. Preserve semantic references where runtime switching requires them.

## 3. Theme and typography

Keep visual theme, mode preference and accent independent. Initially support only `minimal`, `light | dark | system` and `vermilion`. Resolve system preference to light or dark. Render `data-compass-theme`, `data-compass-mode` and `data-compass-accent` on the theme boundary. Provide safe defaults for provider-free rendering. Use scoped CSS without a global reset, body styling or consumer Tailwind scanning.

```tsx
import { Button, CompassProvider } from "@johnlocke117/compass-ui"
import "@johnlocke117/compass-ui/styles.css"
import "@johnlocke117/compass-ui/fonts.css" // optional once redistribution is verified

<CompassProvider theme="minimal" defaultMode="system" accent="vermilion">
  <Button>Save changes</Button>
</CompassProvider>
```

The React theme API supports these behaviours.

- `CompassProvider` supports uncontrolled `defaultMode` or controlled `mode` with `onModeChange`. A controlled host owns persistence. Support configurable local persistence for uncontrolled use.
- `useCompass()` exposes `mode`, `resolvedMode` and `setMode`. Subscribe to OS changes only in system mode and clean up listeners.
- `CompassScope` overrides a subtree. Support simultaneous Light and Dark previews. Pass the originating theme to portal content through a scoped container or themed wrapper.
- Keep browser APIs out of module initialization. Support server-provided initial attributes or an early preference initializer. Check first paint, hydration, unavailable storage and system changes in a real browser. Avoid framework imports.

Use Instrument Sans for controls and body, Newsreader for editorial headings and IBM Plex Mono for numeric comparisons and identifiers. Offer self-hosted fonts through an optional stylesheet after checking redistribution rights and notices. Support a 4 px rhythm, 2 px optical adjustments and 32/40/48 px control heights.

## 4. Components and behaviour

Use native HTML for standard controls. Prefer Radix Primitives for supported interactive patterns such as Dialog, Tooltip, Switch, Select, Tabs and Dropdown Menu. Compass owns styling, names, state contracts and final accessibility. Avoid Radix Themes. Use Lucide as the default icon source and accept caller-provided nodes. Introduce dependencies as their use cases arrive.

Organize components by family under `packages/react/src/components/`. Use `actions`, `inputs`, `selection`, `feedback`, `surfaces`, `navigation` and `data-display`. Keep theme code, styles and internal utilities separate. Colocate implementation, CSS Module, tests, stories and explicit exports. Split types or CVA variants when useful. Use compound APIs such as `Dialog.Root`, `Dialog.Trigger` and `Dialog.Content` for complex layouts. Support controlled and uncontrolled state where meaningful. Enforce mutually exclusive live and default props with the shared internal Ownership type. Native inputs retain `onChange`.

### Button reference contract

```tsx
import type { ComponentPropsWithRef, ReactNode } from "react"

export type ButtonAppearance = "primary" | "secondary" | "soft" | "quiet"
export type ButtonIntent = "default" | "accent" | "destructive"
export type ButtonSize = "sm" | "md" | "lg"

export interface ButtonProps extends ComponentPropsWithRef<"button"> {
  appearance?: ButtonAppearance
  intent?: ButtonIntent
  size?: ButtonSize
  loading?: boolean
  leadingIcon?: ReactNode
  trailingIcon?: ReactNode
}
```

Default to monochrome primary, default intent, medium, idle and `type="button"`. Preserve explicit submit/reset behaviour, native attributes, handlers, accessible names, class composition and refs. A Radix trigger using `asChild` must yield one interactive element. Keep Button itself native. Use IconButton for icon-only actions and Link for navigation.

Inspect the 217 Penpot entries before implementing combinations. Map Default, hover, pressed and focus-visible to actual browser states. Ignore Deprecated default. Use native disabled semantics. Loading exposes busy state, prevents repeated activation, preserves size and accessible label, respects reduced motion and has an explicit tested focus policy. Never add artificial state props to satisfy screenshots.

Keep primary actions monochrome and Vermilion selective. Current routes use accent fill and a leading rule. Tabs use a monochrome underline. Selected rows combine a soft accent surface and checked control. Preserve independent focus, selection, hover, invalid and disabled cues. Use neutral outline Alert actions, semantic underlined Toast actions and inverse Tooltips with arrows.

## 5. Build and public surface

Use Vite Library Mode for ESM and CSS Modules, with `tsc --emitDeclarationOnly` for public types. Consider tsdown only if measured Vite output fails requirements. Build tokens before React. Normalize relative declaration specifiers to explicit ESM paths after declaration emit. Verify the packed root with strict NodeNext and Bundler resolution. Clean output once before both JS and type generation. Ensure CSS remains available when tree shaking. Start with one `styles.css` and optional `fonts.css`. Expose named imports and reviewed types at the root. Block undocumented deep imports. Preserve client directives at interactive boundaries and keep static components server-compatible. Test the resulting artifact in Next.js.

Development Storybook uses workspace source for quick feedback. Production verification runs `npm pack` on the React workspace and installs that exact archive outside workspace resolution. Inspect JS, declarations, CSS, fonts, licences and metadata. Exclude source snapshots, private dependencies, stories, tests and tooling. Track compressed size and unused imports before setting budgets.

Interactive exports go through the explicit client entry. The server-compatible root re-exports that entry without bundling it into static code. Shared code stays server-compatible. Radix Dialog, Dismissable Layer, Dropdown Menu, Popover, Select, Tabs, Toast, Tooltip and Floating UI React DOM are external runtime dependencies. The archive checks verify the exact dependency list, emitted entries and client directives.

## 6. Quality and distribution

Use Vitest and React Testing Library for behaviour, Storybook browser interactions and axe-core for accessible scenarios, and Playwright for visual comparisons and application flows. Target WCAG 2.2 AA. Manually check keyboard, focus restoration, screen readers, zoom, motion and touch. Review browser fidelity against Penpot before recording stable screenshot baselines. Pin fonts, browser, OS, viewport, pixel ratio and animation policy. Upload expected, actual and diff images on failure.

Use Storybook and the isolated consumers as the validation environments during independent development. Reproduce package defects in a clean supported host. Component acceptance and package releases can proceed without a product checkout, pilot or deployment.

Run Chromium on PRs and add Firefox and WebKit for releases. Verify the archive in clean Vite and Next.js consumers without required Tailwind, then test Tailwind coexistence. Verify CSS, assets, types, React identity, SSR, hydration, portals, both modes and keyboard behaviour.

Keep CI, package release and static Storybook deployment independent. Use Changesets for consumer-facing changes. During 0.x use patches for compatible fixes and minors for additions or breaking changes with migration notes. From 1.0 use SemVer including documented visual guarantees. Use public npm and MIT for `@johnlocke117/compass-ui`. The reviewed dev-to-main merge triggers release CI and automatic publication. Verify npm ownership independently from GitHub. See [release procedure](RELEASE.md). See [the roadmap](ROADMAP.md) for release gates and the criteria for starting product rewrites.
