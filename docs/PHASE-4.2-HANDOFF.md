# Compass · Phase 4.2 Codex handoff

**Start here.** Phase 4.1 is complete. Implement only the engineering scaffold in [JohnLocke117/Compass](https://github.com/JohnLocke117/Compass). The React package is named `@johnlocke117/compass-ui`. The first eventual release is 0.1.0. No registry action is part of this task.

## Prompt for Codex

> Work in the Compass repository. Read AGENTS.md, ARCHITECTURE.md, ROADMAP.md and this handoff. Inspect the current checkout and implement Phase 4.2 only. Set up the three npm workspaces, strict TypeScript, linting, formatting, a minimal ESM library build with declarations, and GitHub Actions checks. Validate a clean build locally, explain any unverified CI results and stop with a Phase 4.3 handoff. Preserve existing work. Do not publish, deploy or change Penpot or consumer repositories.

## 1. Reconcile the checkout

- Place these four documents at repository root. If names already exist, compare and merge relevant guidance. Preserve existing repository instructions and unrelated changes.
- Check `git status --short --branch`, `git branch -avv`, `git remote -v`, existing manifests, workflows and the README. The last review saw an additional `COMPASS-ROADMAP.md` on dev. Recheck current state. Preserve useful history and point outdated guidance to the new roadmap.
- Prefer a feature branch such as `feat/engineering-foundations` based on current dev when consistent with the user's checkout and workflow. Avoid destructive resets or unrelated branch reconciliation.
- Inspect available Node and npm versions. Select compatible supported versions, record them for local work and CI, and commit one root npm lockfile. Avoid inheriting tool versions solely from product applications.

## 2. Scaffold the three workspaces

| Path | Initial responsibility |
| --- | --- |
| Repository root | Private orchestrator, explicit workspace list, shared configs, scripts and README |
| `packages/tokens` | Private framework-independent TypeScript workspace. Establish the build boundary without fabricated Penpot data. |
| `packages/react` | Private during scaffolding, named `@johnlocke117/compass-ui`, ESM library entry, React 19 peers, development dependencies and declarations |
| `apps/storybook` | Private workspace manifest and purpose. Full Storybook setup comes in 4.5. |

Use the explicit workspace paths above. Future isolated consumer fixtures stay outside them. Use private names distinct from `@johnlocke117/compass-ui` for the root and internal workspaces. An initial private version such as `0.0.0` is fine. Never fetch a public package named `@johnlocke117/compass-ui` to stand in for the local workspace.

## 3. Establish a real build

1. Add shared strict TypeScript settings from [the architecture](ARCHITECTURE.md), workspace overrides and a declarations-only library configuration. Exclude stories and tests from distribution.
2. Configure ESLint and Prettier. Ignore dependencies, build output, coverage, generated files and reports. Keep package manifests and authored source covered.
3. Set up a real tokens workspace type or compilation check. An empty module boundary is acceptable until 4.3. Do not introduce placeholder design values.
4. Set up Vite Library Mode, ESM output and external React runtime imports. Build a minimal entry without inventing a public component. Emit declarations after Vite cleans its output. Align `exports`, `types` and `files` with actual files. Do not advertise missing CSS or font files.
5. Add a smoke check that resolves the built workspace by its package name and checks emitted declarations. Reject accidental private package imports. Full archive installation tests come in 4.8.
6. Update the README with prerequisites, workspace responsibilities, commands and the current phase. Clearly distinguish working commands from planned ones.

## 4. Commands and CI

The root should expose these working commands by the end of 4.2.

| Command | Result |
| --- | --- |
| `npm ci` | Reproduces installation from the root lockfile |
| `npm run format` | Formats authored files locally |
| `npm run format:check` | Reports formatting drift without editing |
| `npm run lint` | Checks authored code and tooling |
| `npm run typecheck` | Validates implemented workspaces |
| `npm run check` | Aggregates formatting check, lint and type checking |
| `npm run build` | Builds implemented workspaces in dependency order and verifies library entry and declarations |

Configure `.github/workflows/ci.yml` for pull requests and pushes to dev/main. Grant read-only contents access, select the documented Node/npm toolchain and cache npm downloads against the root lockfile. Run clean install, checks and build. Use no publishing credentials. Add real test commands as later phases deliver them. Do not add no-op tests, release workflows or deployment jobs.

## 5. Acceptance and report

- [ ] Workspaces resolve locally, the root lockfile is committed or included in the diff, and all packages remain private.
- [ ] Clean installation, checks and build succeed from a clean temporary copy or equivalent isolated worktree with no pre-existing output.
- [ ] A second build preserves the expected ESM and declaration files. Import resolution works and generated files stay out of Git.
- [ ] CI is configured. Report remote results only when observed. If a push or PR is outside the assignment, leave changes ready for review.
- [ ] Report the branch, changed files, tool versions, commands and outcomes, remaining risks and exact next step.

**Stop after scaffolding.** Phase 4.3 begins with a real export of the eight Penpot sets and a transform compatibility check. Leave theme implementation, Storybook installation, Button, publishing, product changes and deployments for their planned phases.
