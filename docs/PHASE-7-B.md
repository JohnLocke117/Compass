# Phase 7.2 · Checkpoint B

The maturity review identified two Combobox defects, nine visual differences and strict NodeNext declaration failures. The review found no universal adoption blocker. Compass now has 46 public components across seven families. The [Patterns page](https://design.penpot.app/?screen=workspace&team-id=f58314f6-2d68-802a-8009-281d3dc9986d&file-id=f58314f6-2d68-802a-8009-291c5539265f&page-id=0aca4ca7-8964-80b9-8009-291c70b7d1f2) pairs Light and Dark studies of the workspace, scheduling, error recovery and metric breakdowns. The five new library assets live on the Actions, Surfaces, Feedback and Data display pages.

## B1 · Existing controls

See [Selection](SELECTION.md) for form submission, reset, missing options and keyboard behaviour. In the kit, option size sets the inline inset to 8, 12 or 16 px. The saved row has a subtle surface and trailing check. Keyboard highlight has a leading 2 px rule and pressed surface. Select and Combobox use primary text colour on hover, focus and open, with a stronger baseline on focus and open. Text fields use a strong border colour on focus. Success and warning baselines are 2 px. Small ToggleButton and ButtonGroup labels use a 16 px line height. Focused tabs use the surface background and keep their selection underline independent.

## B2 · Contracts

Choose one owner per state for the life of a control. TypeScript rejects combinations of value and defaultValue, checked and defaultChecked, open and defaultOpen, or pressed and defaultPressed on the corresponding controls. A controlled parent must update the live prop and handle form reset. Native fields use onChange. Selection, overlay and toggle callbacks describe the requested state. Public types resolve from the package root in strict Bundler and NodeNext projects.

## B3 · Actions, disclosure and recovery

```tsx
<DropdownMenu
  menuLabel="File actions"
  trigger={<Button appearance="secondary">Actions</Button>}
  commands={[{ id: "duplicate", label: "Duplicate", onSelect: duplicate }]}
/>
<Disclosure label="Export details" defaultOpen>
  CSV / Updated today at 09:40 UTC
</Disclosure>
<EmptyState heading="No scheduled exports" action={<Button onClick={add}>Add schedule</Button>}>
  Create a schedule to run this export automatically.
</EmptyState>
```

Use one ref-forwarding button as the menu trigger. Give commands unique IDs and explicit labels. Disable the menu through its disabled prop. Empty menus stay closed. Arrow keys move between enabled commands. Escape returns focus. Use Link for navigation. SplitButton shares the command implementation and retains a distinct primary action.

Disclosure uses a button with aria-expanded and a persistent hidden panel. Keep interactive descendants in the panel. Use NavigationGroup for related routes. EmptyState is static. Set the section heading level in the surrounding page and use a separate status region for asynchronous changes.

## B4–B5 · Forms and workspace

Run `npm run storybook` and open **Patterns / Workspace**. Scheduling composes TextField, required Combobox and Select, native grouped radios and a checkbox. Hide the selected team to exercise a stale option, then restore it and reset. Keep validation rules, persistence, server errors and remote options in the application. FileInput and MultiSelect remain deferred.

Activity shows a sidebar at wide container sizes and a leading Drawer on narrow ones. Both use the same navigation model. Check focus when the drawer closes. Use real product routes in place of story state. The application owns page structure, permissions and routing. Keep current destinations distinct from Tabs and keyboard focus.

## B6 · Copy and asynchronous work

```tsx
<CodeBlock label="Command" copyable>{command}</CodeBlock>
```

Pass literal text. The labelled code region scrolls horizontally and is keyboard focusable. Copy is opt-in. It writes the original string on activation and reports success or failure through a polite status. Override copyLabel, copiedLabel and failureLabel for localization. Keep secrets out of examples. The Retry story demonstrates pending state, duplicate prevention, a recoverable failure and completion while preserving focus. Products own requests and cancellation.

## B7 · Metrics and visualization

```tsx
<Metric label="Completed exports" value="1,248">Up 12% over the last 7 days</Metric>
```

Supply a formatted value and include units and comparison periods in text. Zero is meaningful. Use a textual unavailable state for missing data. The Hierarchy example moves from a section heading to a summary and expandable definition list. Use a table for comparable rows.

| CSS custom properties | Use |
| --- | --- |
| `--compass-color-viz-series-1`, `--compass-color-viz-series-2`, `--compass-color-viz-series-3` | Ordered series colours. Pair each with a label and a distinct shape or stroke. |
| `--compass-color-viz-axis` | Axis labels and scale text |
| `--compass-color-viz-grid` | Decorative grid lines only |

Keep these roles separate from semantic success and error states. Provide an equivalent textual summary or table and keyboard access to interactive details. Halo owns rendering, scales, aggregation and chart dependencies.

## B8 · Verification and release

Run `npm run check`, `npm run test:unit`, `npm run test:release`, `npm run theme:check` and `npm run test:consumers`. Review the nested selection, document editor and workspace images on macOS and Linux. Inspect axe incomplete findings during manual acceptance. The Vite fixture compiles the packed root under strict NodeNext as well as Bundler resolution. Both isolated hosts cover SSR, hydration, portals and Tailwind coexistence.

Local acceptance includes checking all 262 Penpot definitions by ID, name, type and raw value. The checked-in visual references cover 16 scenes on each platform. The forced-colours Playwright scenario runs in Chromium only. Consumer tests run with and without Tailwind in both hosts. The archive retains the current package version until release preparation.

The combined change targets **0.2.0**. A separate 0.1.1 patch would require isolating only compatible corrections. Follow [Release](RELEASE.md) for a reviewed version PR and promotion. No product migration is required for this pre-adoption change. Remote CI and publication remain separate steps.

Checkpoint C starts with product discovery and Penpot flows. Keep manual screen reader, zoom, touch, reduced motion and high contrast review open. Before 1.0, verify real exact-version upgrades and rollback through dependency PRs in the products.
