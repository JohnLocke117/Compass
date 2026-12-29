# Compass Phase 5 handoff

**Next task — Phase 5.1, audit the remaining Actions in Penpot.** Start with a read-only review. The first deliverable is a component inventory and recommended implementation order.

## Working agreement

The user handles commits, pushes, PRs and merges until further notice. Check the active branch and worktree before editing. Preserve unrelated work. For implementation, use a feature branch based on `dev` and leave verified changes unstaged for review. Report local checks separately from remote CI.

Read [AGENTS.md](../AGENTS.md), the [architecture](ARCHITECTURE.md), the [roadmap](ROADMAP.md) and the [testing guide](../tests/README.md). Keep project documentation in `docs/`.

## Starting point

Phase 4 closed at 4.8. [PR #9](https://github.com/JohnLocke117/Compass/pull/9) revised the roadmap on `dev` at `0624cb2`. The [post-merge CI run](https://github.com/JohnLocke117/Compass/actions/runs/52523285682) passed. Recheck the current checkout before relying on this baseline.

- Compass defines shared UI. Penpot records approved visuals, the repository defines the public contract and Storybook demonstrates behaviour. Use native web semantics, accessibility guidance and reusable interaction needs to resolve API questions.
- The private `@johnlocke117/compass-ui` package includes Button, CompassProvider, CompassScope and useCompass. Minimal supports Light, Dark and System with Vermilion. Import `@johnlocke117/compass-ui/styles.css` once and `@johnlocke117/compass-ui/fonts.css` optionally.
- [Button](../packages/react/src/components/actions/Button/) is the first implemented component. Review its styles, stories, tests and [root exports](../packages/react/src/index.ts). Use the [browser tests](../tests/browser/button.spec.ts) and [visual tests](../tests/visual/button.spec.ts) as examples.
- The former product pilots are retired. Leave Xenon and Project Halo untouched, including local experiments. Both UIs will be rewritten using Compass after the Phase 7 maturity review. Their existing screens, styles and APIs impose no compatibility requirements. Distribution belongs to Phase 6. No publishing is authorized.

## First session — Actions audit

1. Verify Penpot MCP connectivity and the Compass Design Kit file linked in [Architecture §2](ARCHITECTURE.md#2-design-token-flow). If the session has expired, request a fresh connection. Keep the design unchanged.
2. Inspect the Actions family, component sets, live examples, variants, token bindings and both modes. Compare against the implemented Button. Exclude Deprecated default from the supported API. Flag anything that could not be verified.
3. For each control, record its purpose, design evidence, current coverage, native element, accessible name, keyboard behaviour, supported states, proposed props and unresolved questions. Distinguish actions from navigation. Review icon-only controls and links against actual Penpot coverage.
4. Recommend an implementation order and first reviewable batch. Identify which decisions belong in Penpot and which belong in code. Avoid inventing missing values or treating every design variant as a separate React component.

## When implementation starts

Colocate component files under `packages/react/src/components/actions/<Name>/`. Use strict TypeScript, CSS Modules, semantic tokens and explicit public exports. Preserve native attributes and refs. Add client boundaries only where required. Verify both modes, focus, keyboard interaction, accessible names and composition. Review visual diffs before recording baselines.

Update the [archive checks](../tests/consumers/inspect.mjs) and [runtime export checks](../tests/consumers/shared/verify.mjs) when the supported surface changes. Exercise new exports in the generic fixtures. Keep private files excluded.

Run from the repository root with the pinned Node and npm versions. See the testing guide for browser installation.

```sh
npm ci
npm run check
npm run test:unit
npm run test:release
npm run theme:check
npm run test:consumers
```

Use `npm run storybook` for interactive review. The consumer suite packs once and tests the same local archive in isolated Vite and Next.js production builds with and without Tailwind. Report any failures, skipped checks, outstanding manual accessibility work and the next open decision.

After Actions, continue with Inputs, Selection, Feedback and Status, Surfaces and Overlays, Navigation, Data Display and the cross-family review.
