# Compass

Compass is a shared UI kit for React applications. Phase 4.2 establishes the engineering scaffold.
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
| `npm run check`        | Run formatting checks, lint and type checks                                     |
| `npm run build`        | Compile tokens, build React ESM and declarations, then verify the local package |

CI runs the clean install, checks and build on pull requests and pushes to dev and main.

## Workspaces

- `packages/tokens` compiles a framework-independent TypeScript entry. Design data arrives in Phase 4.3.
- `packages/react` owns `compass-ui`, the only planned distribution. Vite builds `dist/index.js` with React 19 and React DOM external. TypeScript then emits `dist/index.d.ts`. The smoke check resolves the local package by name and checks for private workspace references.
- `apps/storybook` reserves the catalogue workspace for Phase 4.5.

Keep generated output out of Git. Future consumer fixtures will live outside the workspace list and install the local archive.

## Phase 4.3 handoff

Export the eight reviewed Penpot sets with theme metadata into `packages/tokens/source/penpot/`.
Check the 252-definition baseline and evaluate transform compatibility with real references,
typography, shadows, colours and units before choosing transforms. CI must use the saved snapshot.

See the [architecture](docs/ARCHITECTURE.md), [roadmap](docs/ROADMAP.md) and
[scaffold acceptance criteria](docs/PHASE-4.2-HANDOFF.md).
