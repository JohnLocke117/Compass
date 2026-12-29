# Working in Compass

Compass defines reusable UI for multiple applications. Use the name `@johnlocke117/compass-ui` for the React package. Read [ARCHITECTURE.md](docs/ARCHITECTURE.md) for design decisions and [ROADMAP.md](docs/ROADMAP.md) for phase boundaries. For initial scaffolding follow [PHASE-4.2-HANDOFF.md](docs/PHASE-4.2-HANDOFF.md). These describe target behaviour. Inspect the current tree and scripts before assuming a feature exists.

## Before editing

1. Check the active branch, local instructions, worktree and relevant manifests. Preserve unrelated work. Follow the requested task and phase.
2. Prefer small, reviewable changes. Explain material departures from the architecture and update affected guidance. Keep implementation decisions close to code and broader design rationale in Atlas.
3. Use npm workspaces and the root lockfile. Keep clean consumer fixtures isolated. Use existing tooling before adding dependencies. Never introduce Xenon, Halo, Next.js, router, auth, Kubernetes or data-fetching dependencies into reusable components.

## Package rules

- Keep tokens framework independent. Import reviewed Penpot snapshots and regenerate outputs. Do not hand-edit generated assets or depend on live Penpot in CI.
- Only `packages/react` is intended for distribution. Externalize React, React DOM and runtime subpaths. Keep public imports rooted at `@johnlocke117/compass-ui` and documented CSS exports. Verify that private workspaces never leak into the archive.
- Write strict TypeScript. Use named exports and explicit supported prop types. Avoid implicit public re-exports of internals, Radix types that expose implementation details or private CSS classes.
- Keep static modules server-compatible. Put `"use client"` at actual client boundaries. Never read browser state at module initialization. Test directive preservation in the package.
- Prefer standard HTML and Radix Primitives as appropriate. Use CSS Modules, semantic `--compass-` variables and optional CVA. Avoid globally applied resets, consumer scanning requirements and undocumented design values.

## Component recipe

1. Check the matching Penpot family, live examples, supported combinations and both modes. Record any uncertainty instead of guessing a visual value. The Button set uses Default and retains Deprecated default only for design compatibility.
2. Place files under `packages/react/src/components/<family>/<Name>/`. Colocate `Name.tsx`, `Name.module.css`, `Name.test.tsx`, `Name.stories.tsx` and `index.ts` as each capability becomes available. Split `Name.types.ts` and `Name.variants.ts` when helpful.
3. Use PascalCase components, `NameProps`, camelCase hooks and utilities, `on…Change` callbacks and lowercase variant values. Preserve native events and form conventions. Complex components can expose compound parts.
4. Forward refs and relevant attributes. Merge classes and handlers without swallowing user events. Test composition with Radix triggers. Prevent nested interactive elements. Keep icon-only controls named and decorative icons hidden from assistive technology.
5. Use real hover, active and focus-visible states. Check keyboard activation, focus, disabled, invalid, loading, long content and motion preferences as applicable. Verify scoped portal content in Light and Dark.
6. Export only the supported API. Include usage examples and a changeset for consumer-facing changes once Changesets is configured. Explain breaking changes, including visual changes, and provide migration steps.

## Verification

Use scripts actually defined by the current checkout. During 4.2 run `npm ci`, `npm run check` and `npm run build`. Later add token checks, unit tests, browser stories, visual checks, package inspection and isolated consumer builds as defined in the roadmap. Do not add empty success scripts or report unavailable checks as passed.

For a completed component, verify approved design fidelity in both modes, accessible names and keyboard behaviour, types, representative interactions, Storybook examples and visual baselines. Review screenshot diffs before updating them. Verify exported APIs through a packed consumer when package behaviour changes.

Report changed files, checks run, failures, skipped checks and the next unresolved decision. Distinguish local validation from observed remote CI.

## Delivery

Until the user changes this arrangement, leave commits, pushes, pull requests and merges to the user. For implementation work, verify locally and leave changes unstaged. Summarize the changes, checks and any remaining risks for manual review.

Normal flow is feature branch → dev → main. Keep generated release changes synchronized back into dev. Review before publishing. An implementation task alone does not authorize npm staging, publication, tags, deployments or edits in product repositories. Never commit credentials. Verify package ownership, release authority, visibility, licence and bundled asset rights before the first registry action. Do not install an unverified public package as a substitute for the local Compass archive.
