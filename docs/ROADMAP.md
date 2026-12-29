# Compass roadmap

**Phase 5 engineering complete · Checkpoint D manual review pending**

Build Compass independently as the source of truth for shared UI. The first milestone is complete. The same packed `compass-ui` Button works in isolated Vite and Next.js consumers. All seven families are implemented in Minimal Light and Dark with Vermilion. See the [Checkpoint D review](CHECKPOINT-D.md) for migration notes and remaining manual checks.

## Milestones

| Phase | Outcome | Status |
| --- | --- | --- |
| 1 · Discovery | Product context and visual direction | Complete |
| 2 · Foundations | Colour, typography, rhythm, sizing, geometry and elevation | Complete |
| 3 · Component design | Seven Penpot families and cross-family consolidation | Complete |
| 4 · Engineering foundations | Build and verify the packed Button in isolated consumers | Complete |
| 5 · Component implementation | Implement and review seven component families | Engineering complete |
| 6 · Distribution and automation | Make versioning, publishing and consumer updates repeatable | Planned |
| 7 · Adoption and stability | Rewrite both product UIs with Compass and stabilize 1.0 | Deferred until maturity |
| 8 · Additional themes | Use ASCII to validate presentation boundaries | Deferred |
| 9 · Expansion | Add patterns, components and themes from demonstrated needs | Future |

The approved [architecture](ARCHITECTURE.md) supersedes earlier proposals that placed multi-theme validation before the first release. Keep shared behaviour extensible. Defer additional accents, alternative styles, standalone icon and token packages, bidirectional design sync and large pattern libraries.

## Phase 4 execution

| Step | Deliverable and exit evidence |
| --- | --- |
| 4.1 ✓ | All three passes approved. Repository, tokens, theme, component API, quality and delivery decisions recorded. |
| 4.2 ✓ | [Scaffold workspaces](PHASE-4.2-HANDOFF.md), shared TypeScript, linting, formatting, library build and CI. Prove a clean installation builds. |
| 4.3 ✓ | Export and preserve eight Penpot sets. Validate initial 252 definitions, references, units, mode parity and deterministic generated CSS and typed output. |
| 4.4 ✓ | Implement Minimal, both modes, Vermilion, optional fonts, persistence, provider-free defaults and scoped themes. Verify first paint, system changes, hydration and portal inheritance. |
| 4.5 ✓ | Launch Storybook with Introduction, Foundations, Components, Patterns and Playground. Show both modes side by side. Include viewport, theme, accent and motion controls where supported. |
| 4.6 ✓ | Establish Vitest, RTL, Storybook browser tests, axe-core and Playwright. Demonstrate a meaningful failing case and its correction. Pin visual rendering conditions. |
| 4.7 ✓ | Implement Button against the approved set. Verify supported combinations, native form behaviour, keyboard, refs, loading, disabled, icons, long labels, focus and Radix trigger composition. Review parity before recording screenshots. |
| 4.8 ✓ | Inspect the packed ESM package, declarations, styles, assets and exports. Install the same archive in isolated Vite and Next.js fixtures. Test production builds, SSR, hydration and optional Tailwind coexistence. |
The former 4.9 pilots are retired, including local experiments in product repositories. The distribution work from 4.10 moves to Phase 6. Product adoption moves to Phase 7. Neither publication nor product changes block Phase 5.

## Phase 5 · Component implementation

| Step | Scope |
| --- | --- |
| 5.1 | [Actions](ACTIONS.md) including [IconButton](ICON-BUTTON.md) · implemented |
| 5.2 | [Inputs](INPUTS.md) · implemented |
| 5.3 | [Selection](SELECTION.md) · implemented |
| 5.4 | [Feedback and Status](FEEDBACK.md) · implemented |
| 5.5 | [Surfaces and Overlays](SURFACES.md) · implemented |
| 5.6 | [Navigation](NAVIGATION.md) · implemented |
| 5.7 | [Data Display](DATA-DISPLAY.md) · implemented |
| 5.8 | [Cross-family consistency, composition, accessibility and public API review](CHECKPOINT-D.md) · implemented |

At Checkpoint A, review the [composed Storybook patterns](SELECTION.md#checkpoint-a-review) and manual accessibility behaviour across the first three families. [Checkpoint B](SURFACES.md#checkpoint-b-review) covers 5.4–5.5, [Checkpoint C](DATA-DISPLAY.md#checkpoint-c-review) covers 5.6–5.7 and [Checkpoint D](CHECKPOINT-D.md) covers 5.8.

Apply the [component checklist](../AGENTS.md) to each batch. Demonstrate supported combinations in Storybook, review both modes, verify accessibility and interactions, and check the packed public API in the existing [isolated consumers](../tests/README.md#packed-consumers). Keep the fixtures generic. The current product layouts and styles are outside the acceptance criteria.

## Phase 6 · Distribution and automation

Choose the first release version based on the reviewed package contents. Keep publication subject to explicit approval and independent of product adoption.

- [ ] Confirm that the owner can publish the unscoped name `compass-ui`. Check npm ownership and availability again immediately before release. If unavailable, bring the conflict back to the owner. Public npm and MIT remain proposals. Confirm distribution rights for fonts, icons and bundled assets.
- [ ] Use Changesets to prepare a reviewed version PR and changelog. Build the approved revision, inspect the exact archive and validate clean consumers. Keep release authority out of PR jobs.
- [ ] For the initial release, verify the npm bootstrap process. Staging a new name can create a public placeholder. Obtain explicit authorization before staging. Use maintainer approval with 2FA. Configure stage-only OIDC trusted publishing on GitHub-hosted runners when the package supports it. Verify [trusted publishing](https://docs.npmjs.com/trusted-publishers/) and [staging requirements](https://docs.npmjs.com/staged-publishing/) before setup.
- [ ] Verify the installed registry version against the approved artifact. Record the tag, release notes, lockfile changes and deployment evidence. Keep the Storybook site workflow separate. Start local, then consider internal `compass.home.arpa` and a public stable catalogue.

## Phase 7 · Product rewrites and stability

### Compass maturity review

Review Compass against the following criteria before starting either rewrite. A version number alone does not establish readiness.

- [ ] All seven families support representative flows such as completing a form, navigating a view and acting on tabular data. Review missing components and unresolved API decisions.
- [ ] Public APIs, tokens and composition patterns are documented and consistent. Storybook examples cover both modes, common states and interactions.
- [ ] Visual and automated checks pass. Manual accessibility review covers keyboard and focus, screen readers, zoom, touch and reduced motion.
- [ ] The packed library passes production, SSR and hydration checks in the isolated consumers. Versioning, distribution and upgrade guidance are repeatable.

Once ready, plan a complete UI rewrite for each of Xenon and Project Halo. Start from user tasks and domain requirements, then compose new interfaces using Compass. Discard assumptions about the existing layouts, styling and control APIs. Keep product logic and deployment decisions in each product repository.

Use exact versions and dependency PRs in each rewritten product. Validate a real compatible patch, roll back one consumer to the previous known-good version and verify recovery. Review adoption evidence, accessibility and the public contract before declaring 1.0 stable. Revisit ASCII after the Minimal delivery path is proven.
