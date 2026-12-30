# Compass roadmap

**Phase 7 · Checkpoint B · Implementation and local verification**

Build Compass independently as the source of truth for shared UI. The first milestone is complete. The same packed `@johnlocke117/compass-ui` Button works in isolated Vite and Next.js consumers. All seven families are implemented in Minimal Light and Dark with Vermilion. See the [Checkpoint D review](CHECKPOINT-D.md) for migration notes and remaining manual checks.

## Milestones

| Phase | Outcome | Status |
| --- | --- | --- |
| 1 · Discovery | Product context and visual direction | Complete |
| 2 · Foundations | Colour, typography, rhythm, sizing, geometry and elevation | Complete |
| 3 · Component design | Seven Penpot families and cross-family consolidation | Complete |
| 4 · Engineering foundations | Build and verify the packed Button in isolated consumers | Complete |
| 5 · Component implementation | Implement and review seven component families | Engineering complete |
| 6 · Distribution and automation | Make versioning, publishing and consumer updates repeatable | Complete |
| 7 · Adoption and stability | Rewrite both product UIs with Compass and stabilize 1.0 | In progress |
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

Published [@johnlocke117/compass-ui 0.1.0](https://www.npmjs.com/package/@johnlocke117/compass-ui/v/0.1.0) on public npm under MIT. Keep the library on 0.x until the Xenon and Halo adoption review. See [the release procedure](RELEASE.md).

- [x] Scope the package, document installation and include the MIT licence and font notices. Configure Changesets and generate the initial changelog.
- [x] Prepare releases on feature branches. Check PRs and dev. Run full CI on main before publishing the tested archive. Keep release authority out of PR jobs.
- [x] Verify npm scope ownership, maintainer 2FA and initial registration. Configure the trusted publisher for direct publication from main.
- [x] Verify the first published version, integrity, GitHub release and consumer installation. Record the run and confirm the release changes are in dev.
- [x] Build and test [versioned Storybook archives](../apps/storybook/README.md#distributing-the-catalogue) independently of npm. Keep local preview available. Internal hosting at `compass.home.arpa` and a public site remain separate deployment decisions.

## Phase 7 · Product rewrites and stability

### Checkpoint sequence

| Checkpoint | Scope | Status |
| --- | --- | --- |
| A · 7.1 | Review 41 components, seven families and representative workflows | Conditionally ready for adoption |
| B · 7.2 | [Corrections, five additions, patterns and distribution checks](PHASE-7-B.md) | Published in 0.2.0 |
| C | Discover product tasks and design the flows in Penpot | [Xenon design handoff](PHASE-7-C.md), Halo deferred |
| D | Rebuild Xenon using the shared package | Pending |
| E | Rebuild Project Halo, including chart rendering | Pending |
| F | Collect upgrade, rollback and accessibility evidence and review 1.0 | Pending |

Do not block Xenon on hypothetical Halo requirements. Keep FileInput and MultiSelect deferred. Manual acceptance remains open and does not gate the engineering work in B.

### Compass maturity review

Review Compass against the following criteria before starting either rewrite. A version number alone does not establish readiness.

- [x] All seven families support representative flows such as completing a form, navigating a view and acting on tabular data. Review missing components and unresolved API decisions.
- [x] Public APIs, tokens and composition patterns are documented and consistent. Storybook examples cover both modes, common states and interactions.
- [x] Visual and automated checks pass locally.
- [ ] Manual accessibility review covers keyboard and focus, screen readers, zoom, touch and reduced motion.
- [x] The packed library passes production, SSR and hydration checks in the isolated consumers. Versioning, distribution and upgrade guidance are repeatable.

Once ready, plan a complete UI rewrite for each of Xenon and Project Halo. Start from user tasks and domain requirements, then compose new interfaces using Compass. Discard assumptions about the existing layouts, styling and control APIs. Keep product logic and deployment decisions in each product repository.

Use exact versions and dependency PRs in each rewritten product. Validate a real compatible patch, roll back one consumer to the previous known-good version and verify recovery. Review adoption evidence, accessibility and the public contract before declaring 1.0 stable. Revisit ASCII after the Minimal delivery path is proven.
