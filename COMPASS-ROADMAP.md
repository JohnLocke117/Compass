# Compass — Project Overview & Roadmap

**Status:** Initiation · Phase 1 planned  
**Last updated:** 2026-12-26  
**Documentation:** Atlas

## 1. Overview

Compass is a reusable design system for building visually consistent, accessible and customizable user interfaces across personal projects, starting with Xenon and Project Halo.

It will define a common design language and provide a versioned UI component library that applications can consume as an npm package. Applications should be able to adopt different visual styles without rewriting their UI logic.

### Objectives

- Establish a recognizable, consistent visual identity across products.
- Reduce duplicated UI design and implementation work.
- Support substantially different visual themes, as well as light and dark color schemes.
- Separate reusable component behavior from visual presentation.
- Maintain a documented, independently testable and versioned system.

**Non-goal:** Build a universal UI framework or replace existing accessible interaction primitives.

## 2. Project scope

| Area | Scope |
| --- | --- |
| Design foundations | Color, typography, spacing, sizing, shape, elevation, layout, motion and iconography |
| Design guidelines | Global usability and accessibility principles, plus theme-specific visual rules |
| Design tokens | Named, reusable visual values, including semantic roles and theme overrides |
| Component library | Reusable web UI components, initially targeting React and TypeScript |
| Themes | Minimal first; ASCII as an architectural validation theme; additional styles later |
| Patterns | Reusable compositions and interaction patterns where actual applications need them |
| Documentation | Guidelines, architecture, decisions and usage in Atlas; visual references in Figma; live component examples in Storybook |
| Distribution | Versioned npm package, with automated build, testing and publishing once mature |

Native mobile components, application-specific features, a custom interaction framework and a comprehensive set of themes are outside the initial scope.

### Proposed workflow

| Workspace | Responsibility |
| --- | --- |
| Figma | Exploration, foundations, component designs and prototypes |
| Compass repository | Tokens, component implementations, tests and package source |
| Storybook | Isolated development, live component documentation and testing |
| Atlas | Design guide, architecture, roadmap and decision records |

React, TypeScript, CSS-based theming and existing accessible primitives are proposed starting points. Exact dependencies, package boundaries and token tooling will be finalized during engineering setup.

## 3. Roadmap

| Phase | Objective | Status |
| --- | --- | --- |
| 1. Discovery & design foundations | Establish design direction, reference systems and the first theme's foundations | Planned |
| 2. Engineering foundations | Initialize the repository, token architecture, theme provider, Storybook and package build | Planned |
| 3. Core components | Design and implement essential UI primitives, states and variants | Planned |
| 4. Multi-theme validation | Prototype an ASCII theme to test token, styling and rendering boundaries | Planned |
| 5. Distribution & adoption | Publish the package, automate delivery and migrate selected Xenon components | Planned |
| 6. Expansion | Add themes, composed components, patterns and support for future applications | Planned |

Phases are milestones, not fixed schedules. Design and implementation can feed back into earlier decisions.

## 4. Phase 1 — Discovery & design foundations

### Goal

Establish a practical visual and conceptual foundation for Compass before committing to its component implementation or package architecture.

The first visual style will be **Minimal**, informed by Xenon's existing aesthetic. Explore other styles without implementing them yet.

### Workstreams

- [ ] **Project setup:** Establish the Compass section in Atlas and a Figma workspace for inspiration, audit, foundations and explorations.
- [ ] **Learning and references:** Study visual hierarchy, spacing, typography, color, component anatomy, states, accessibility and design tokens. Use Material Design 3 as the primary guideline reference, with Geist, Carbon, Apple HIG and shadcn/ui as supplementary references.
- [ ] **Visual exploration:** Create a moodboard of preferred interfaces, individual components and potential themes.
- [ ] **Xenon audit:** Inventory existing reusable components, colors, typography, spacing, radii, patterns and inconsistencies.
- [ ] **Design Guide v0.1:** Define global principles, usability and accessibility rules, interaction conventions and the distinction between global and theme-specific guidelines. Adapt reference principles rather than copying their visual identity.
- [ ] **Minimal theme foundations:** Explore and define the initial palette, semantic color roles, typography, spacing and sizing scales, shapes, borders and elevation. Establish dark and light schemes in Figma; record unresolved decisions in Atlas.
- [ ] **Token conventions:** Draft primitive and semantic token naming and theme boundaries. Defer implementation-specific tooling and unnecessary component tokens to Phase 2.

### Deliverables and completion criteria

- [ ] Compass overview, roadmap and initial design guide recorded in Atlas.
- [ ] Figma inspiration board and Minimal foundation board created.
- [ ] Xenon audit recorded with reusable elements and inconsistencies identified.
- [ ] Initial foundations and token conventions documented, including the light/dark color roles.
- [ ] Representative card and button explorations validate the foundations in a real UI context.
- [ ] Open questions and decisions captured for Phase 2.

### Out of scope for Phase 1

Production component implementation, full Figma component library, Storybook setup, npm publishing, CI/CD, application migration and implementation of additional themes.

## 5. Guiding principles

1. **One conceptual API, multiple visual expressions.** Share behavior and accessibility; allow theme-specific tokens, styles and, only where justified, rendering overrides.
2. **Prefer composition over inheritance.** Avoid duplicating component implementations for every theme.
3. **Design for actual products.** Validate decisions against Xenon and Halo rather than anticipating every possible use case.
4. **Document decisions as they evolve.** Keep Atlas authoritative for guidelines and architectural rationale; keep implementation details alongside the code and live examples in Storybook.
5. **Start small.** Build one coherent theme and a small core library before expanding.

