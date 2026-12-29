# Surfaces and Overlays

See [Phase 7.2](PHASE-7-B.md) for Disclosure.

Card is a server-compatible summary. Pass a heading and optional description, metadata and status. Children are commands in the footer. For one destination, supply href and destination instead. That form renders a single anchor and excludes children so commands cannot be nested in it.

## Interactive surfaces

Use the compound exports in a client component. Root accepts open, defaultOpen and onOpenChange. Trigger and Close each compose one child that forwards its ref and events, such as Button. Content requires a heading. The portal inherits its originating mode.

```tsx
"use client"
import { Button, Dialog, TextField } from "@johnlocke117/compass-ui"

export function Rename() {
  return (
    <Dialog.Root>
      <Dialog.Trigger><Button>Rename</Button></Dialog.Trigger>
      <Dialog.Content
        heading="Rename report"
        footer={<Dialog.Close><Button size="sm">Done</Button></Dialog.Close>}
      >
        <TextField label="Report title" defaultValue="Weekly report" />
      </Dialog.Content>
    </Dialog.Root>
  )
}
```

- Use Popover for nonmodal details, options or commands. Details show the heading and dismiss control. The compact layouts use the heading for the accessible name. Provide labelled controls inside. Use Select for a single-choice listbox. The 300px panel flips with 16px edge clearance and an 8px gap.
- Tooltip takes one focusable child and a short text label. It supports four sides and an inverse arrow. Keep the child independently named. Put actions inside Popover.
- Dialog centers a 424px panel with 16px viewport clearance. The footer stacks in narrow content areas up to 320px. The body scrolls between the heading and footer, yielding to whole-panel scrolling in very short viewports. Use initialFocusRef for a specific target. For confirmation, give the consequence in description and put Cancel first in the footer. Confirmation removes the corner close and blocks outside pointer dismissal. Escape still closes.
- Drawer supports left (320px), right (352px) and bottom placement. Choose bottom for brief inspections on narrow screens. The handle is decorative. Supply visible commands for completion.
- Both modal surfaces trap focus and restore it to the trigger. Mount them under the same ToastProvider as background notifications. The private dismiss button and scrim follow the Penpot Overlays sets.

## Checkpoint B review

Run `npm run storybook` and open Patterns → Checkpoint B.

1. In Export Activity, retry a failed upload, inspect files and queue four copies. Dismiss one notification and check the next appears. Check pause on hover and keyboard focus.
2. In Access Settings, open Details, dismiss it, then Edit access. Open Audience. Escape should close the list before the dialog. Queue a reminder and check that it appears after the dialog closes.
3. In Components → Surfaces, check the long form and destructive confirmation at 320px, all drawer placements, and tooltip focus. Compare both modes, keyboard order, zoom and reduced motion. Use a screen reader to review names, descriptions and announcement priority.

Reference dimensions come from the Penpot component sets. The browser baselines capture the implementation. Manual design comparison and assistive technology review remain separate.
