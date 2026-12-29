# Compass roadmap

**29 December 2026 · Phase 4.7 complete · Phase 4.8 in review**

Take Minimal Light and Dark with Vermilion through a complete software release. The first milestone is a verified `compass-ui` Button consumed by two applications. Stable 1.0 follows broader adoption and review of the public contract.

## Milestones

| Phase | Outcome | Status |
| --- | --- | --- |
| 1 · Discovery | Product context and visual direction | Complete |
| 2 · Foundations | Colour, typography, rhythm, sizing, geometry and elevation | Complete |
| 3 · Component design | Seven Penpot families and cross-family consolidation | Complete |
| 4 · Engineering foundations | Build, test, distribute and pilot Button | 4.8 in review |
| 5 · Component implementation | Ship seven component families in usable batches | Planned |
| 6 · Distribution and automation | Make versioning, publishing and consumer updates repeatable | Planned |
| 7 · Adoption and stability | Redesign product flows and release 1.0 | Planned |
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
| 4.8 | Inspect the packed ESM package, declarations, styles, assets and exports. Install the same archive in isolated Vite and Next.js fixtures. Test production builds, SSR, hydration and optional Tailwind coexistence. |
| 4.9 | Pilot that archive in Xenon and Project Halo. Capture build and runtime evidence. Keep product-specific work inside those repositories. |
| 4.10 | Confirm release rights and publish an approved 0.1.0. Install the registry version in both products, deploy independently and verify a real patch upgrade and rollback. |

## Release and adoption gates

- [ ] Confirm that the owner can publish the unscoped name `compass-ui`. Check npm ownership and availability again immediately before release. If unavailable, bring the conflict back to the owner. Public npm and MIT remain proposals. Confirm distribution rights for fonts, icons and bundled assets.
- [ ] Use Changesets to prepare a reviewed version PR and changelog. Build the approved revision, inspect the exact archive and validate clean consumers. Keep release authority out of PR jobs.
- [ ] For the initial release, verify the npm bootstrap process. Staging a new name can create a public placeholder. Obtain explicit authorization before staging. Use maintainer approval with 2FA. Configure stage-only OIDC trusted publishing on GitHub-hosted runners when the package supports it. Verify [trusted publishing](https://docs.npmjs.com/trusted-publishers/) and [staging requirements](https://docs.npmjs.com/staged-publishing/) before setup.
- [ ] Verify the installed registry version against the approved artifact. Record the tag, release notes, lockfile changes and deployment evidence. Keep the Storybook site workflow separate. Start local, then consider internal `compass.home.arpa` and a public stable catalogue.
- [ ] Use exact versions and dependency PRs in each product. Validate a compatible patch, roll back one consumer to the previous known-good version and verify recovery. Do not manufacture a meaningless patch just to complete the exercise.

### Pilot candidates

| Product | Low-risk action | Deployment work to verify |
| --- | --- | --- |
| Xenon | Add New Configuration with a leading icon and existing dialog action | Next.js production build and hydration, GHCR, GitOps and Argo CD. Recheck the former Project-Halo-Deployments reference against Deployments. |
| Project Halo | Inventory Refresh with pending state and dense sizing | Vite production build and real refresh. Confirm or establish the console deployment path. Earlier review found CI only. |

Reinspect current branches and workflows before integration. Product controls are replaceable. Preserve an independent package contract and verify compatibility in clean fixtures even when product deployments are blocked.

## Phases 5–7

Indicative release sequence, adjustable to actual readiness:

| Version | Coverage |
| --- | --- |
| 0.1 | Button, foundations, working distribution |
| 0.2 | Remaining Actions |
| 0.3 | Inputs |
| 0.4 | Selection |
| 0.5 | Feedback and Status |
| 0.6 | Surfaces and Overlays |
| 0.7 | Navigation |
| 0.8 | Data Display |
| 0.9 | Consolidation, API and migration review |
| 1.0 | Stable, adopted public contract |

For each batch apply the component checklist in [AGENTS.md](../AGENTS.md). Use patch releases for compatible fixes. During 0.x, flag breaking changes in a minor release with migration notes. After 1.0 apply SemVer to supported code, interaction and visual guarantees.

Begin deeper adoption with Xenon provider configuration and Halo workloads and deployments. Refactor forms, navigation, tables, status and overlays around Compass. Stabilize after real product use, accessibility review, documented upgrade paths, repeatable releases and successful rollback. Revisit ASCII only after the Minimal delivery path is proven.
