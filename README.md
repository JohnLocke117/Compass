# Compass

Compass is a shared UI kit for React applications. Phase 4.3 adds the Penpot token pipeline.
All workspaces are private. The local `compass-ui` entry intentionally exports no components yet.

## Local development

Use Node.js 26.15.0 (`.nvmrc`) and npm 11.21.3 (`packageManager` in `package.json`).
With nvm, run `nvm install` from the repository root. If needed, run
`npm install --global npm@11.21.3` for that Node installation.

Run these commands from the root using the single checked-in lockfile.

```sh
npm ci
npm run check
npm run build
```

| Command                | Purpose                                                                         |
| ---------------------- | ------------------------------------------------------------------------------- |
| `npm run format`       | Format authored code, manifests, configuration and READMEs                      |
| `npm run format:check` | Check formatting without writing                                                |
| `npm run lint`         | Lint source and tooling                                                         |
| `npm run typecheck`    | Check tokens and React with strict TypeScript                                   |
| `npm run check`        | Run formatting, lint, type and token checks                                     |
| `npm run tokens:check` | Validate the snapshot and exercise token transforms and failure cases           |
| `npm run build`        | Compile tokens, build React ESM and declarations, then verify the local package |

CI runs the clean install, checks and build on pull requests and pushes to dev and main.

## Workspaces

- `packages/tokens` generates framework-independent CSS and typed values from the [Penpot snapshot](packages/tokens/README.md).
- `packages/react` owns `compass-ui`, the only planned distribution. Vite builds `dist/index.js` with React 19 and React DOM external. TypeScript then emits `dist/index.d.ts`. The smoke check resolves the local package by name and checks for private workspace references.
- `apps/storybook` reserves the catalogue workspace for Phase 4.5.

Keep generated output out of Git. Future consumer fixtures will live outside the workspace list and install the local archive.

## Phase 4.4 handoff

Use the generated token CSS during the React build. Implement Minimal with Vermilion,
Light, Dark and system preferences, provider-free defaults and scoped mode boundaries.
Verify first paint, hydration, persistence and portal inheritance. Review font redistribution
rights before including assets.

See the [architecture](docs/ARCHITECTURE.md), [roadmap](docs/ROADMAP.md) and
[scaffold acceptance criteria](docs/PHASE-4.2-HANDOFF.md).
