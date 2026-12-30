# Phase 7 · Xenon design handoff

[Product flows](https://design.penpot.app/?screen=workspace&team-id=f58314f6-2d68-802a-8009-281d3dc9986d&file-id=af0d4999-2a12-80e9-8009-2c319fcf0194&page-id=af0d4999-2a12-80e9-8009-2c319fcf0195) cover the current web client. Halo follows Xenon. Keep routes, messages, authentication, configuration identities, markdown rendering and streaming state in the application.

## Adoption map

Use the exact 0.4.0 package and documented CSS exports. Keep Minimal, Vermilion and Light, Dark and System preferences. See Patterns / Composition / Compact in Storybook for a working keyboard example.

| Surface | Compass controls and behaviour |
| --- | --- |
| 01–08C, 29, 31 | Compose an embedded TextArea, quiet Select and named IconButtons inside the product layout. Use CodeBlock for fenced code and Alert for failures. Preserve drafts, branch identity and partial output. |
| 09–10, 33–36 | Dialog, SearchInput, Tabs, centered EmptyState and Button. Keep the query while retrying and restore focus on close. |
| 11, 13 | DropdownMenu with command icons and optional heading. Use right/start for the conversation trigger. Separate destructive actions. Allow collision handling on narrow screens. |
| 14 | Use Select with a Box leadingIcon, top/end placement and panelWidth of 224. Display model IDs and submit configuration IDs. Disambiguate duplicate labels with configuration names when necessary. Retain blocked, loading and error handling outside the list. |
| 15–28, 32, 39–40 | NavigationItem, Dialog, TextField, PasswordInput, NumberInput, Select, Combobox, Status, Alert and Button. Preserve immutable providers and one-time token disclosure. |
| 30, 37–38 | Share navigation destinations across the sidebar and leading Drawer. Use Skeleton during loading and a retry action on failure. |

## Composition contract

DropdownMenu accepts side, align and heading. Command icons are decorative. Use separatorBefore and destructive intent independently. Give the trigger and menu accessible names.

Select supports quiet appearance, leadingIcon, side, align and panelWidth (a CSS width constrained by available space). TextArea supports embedded appearance and autoGrow. Browsers supporting field-sizing grow to six medium control heights and then scroll. Other browsers retain native rows and manual resizing. Both controls require a label even with hideLabel. Keep the parent surface and its positioning in application CSS using semantic tokens.

## C4 visual reference

Use [Compact controls](https://design.penpot.app/?screen=workspace&team-id=f58314f6-2d68-802a-8009-281d3dc9986d&file-id=f58314f6-2d68-802a-8009-291c5539265f&page-id=1615bda9-1b41-80e2-8009-2c8e8303c858) with the Patterns / Composition / Compact story. Version 0.4.0 changes the following visual defaults. Check wrapping and overlay placement when upgrading.

- DropdownMenu uses medium corners, surface colour and 14 px medium labels. At the default type scale the icon menu starts at 224 px wide and the headed menu at 240 px. Longer content and viewport collision handling can change their bounds.
- Quiet Select uses an intrinsic trigger with a 16 px leading icon and strong 14 px label. Use medium size for a 40 px control. Selected options use the Vermilion surface and checkmark. Focus remains independently visible. The form Select and Combobox retain their existing list styling.
- The embedded TextArea uses secondary placeholder text. The application owns the editor layout. Use a single initial row, a right-aligned toolbar and a named square IconButton. The example is 112 px tall before growth.
- For 35 and 36 use EmptyState with `layout="centered"` for a 24 px Newsreader heading and inline 20 px icon. For 04A and 39 use `layout="onboarding"` for a 32 px heading and 40 px icon above it. Both use 16 px body text. Let translated copy wrap and size the application slot for the available space.

The cross-browser regression checks in `tests/browser/compact-parity.spec.ts` measure the rendered geometry and colours in both modes. They include keyboard and accessibility checks. Reference dimensions assume the sample copy and root font size.

EmptyState accepts a decorative icon. Keep actions independently focusable. Existing default presentations remain supported.

Before shipping the web rewrite, review real keyboard and screen reader behaviour, touch, zoom, high contrast, reduced motion and Light/Dark parity. Include narrow and wide layouts, long identifiers, modal focus restoration, duplicate model labels and interrupted requests. Run real dependency upgrade and rollback exercises before 1.0.
