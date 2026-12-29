# Checkpoint D · Phase 5.8

The engineering review covers all seven families in Minimal Light and Dark. The package remains private. The review makes no release or WCAG conformance claim.

## Cross-family findings

| Family | Contract and review outcome |
| --- | --- |
| [Actions](ACTIONS.md) | Buttons retain native events and refs. A disabled SplitButton or empty command list now keeps the menu closed even when open is requested. An uncontrolled menu discards its open state when unavailable. |
| [Inputs](INPUTS.md) | TextArea adds the counter after caller descriptions and feedback. A numeric zero message is rendered and associated. The count stays out of live regions to avoid interrupting typing. |
| [Selection](SELECTION.md) | Select and Combobox name the popup from the visible field label, including rich labels. Disabling either closes the popup. Disabling Combobox discards uncommitted input. A saved choice remains independent from keyboard highlight. |
| [Feedback](FEEDBACK.md) | Each Toast carries the originating mode into a shared viewport. ProgressBar keeps distinct fill and track in forced colors. Announcements and error recovery remain explicit host decisions. |
| [Surfaces](SURFACES.md) | Combobox joins the Radix layer stack. Previously the underlying dialog intercepted option clicks and Escape could dismiss the whole dialog. Focus stays on the input while the list is active. A second Escape dismisses the parent and restores its trigger. |
| [Navigation](NAVIGATION.md) | Current routes, selected panels and keyboard focus remain independent. Forced colors preserve the leading rule, selected tab underline and a border around the current page. Disabled destinations omit href. |
| [Data Display](DATA-DISPLAY.md) | Tables use captions, scoped headers and native row semantics. Keyboard focus in a later column releases the pinned column to avoid covering the control. Forced colors retain row separators. |

## API and visual migration

- Root exports, CSS entry points and server/client boundaries stay the same. Use native events for editable controls, onValueChange for committed choices and onOpenChange for overlays. Controlled owners update the corresponding value or open prop. Keep links and commands separate.
- **Type change.** Button, Link, ButtonGroup, SplitButton, field controls and labels, selection controls and ChoiceRow exclude dangerouslySetInnerHTML. These components own their markup or render void elements. Pass text or React children where supported, label and message for fields, and value or defaultValue for input content. Remove raw HTML from prop spreads.
- **Visual change.** Select and Combobox now leave 12 px between control and popup. The 03.3 / 09 Penpot examples end at y=294 and start the options at y=306. This keeps the focus outline visible. Remove compensating offsets and check short viewports. Popups can flip above their control. The nested Select images changed in both modes on macOS and Linux.
- Radix Dismissable Layer is an explicit runtime dependency shared with Dialog. Its types stay internal. The archive check rejects Radix, Floating UI and CSS Module references in declarations. The build checks that shared CSS variable references resolve to definitions.

## Review the composed flow

Run `npm run storybook` and open [Document Access](http://127.0.0.1:6006/?path=/story/patterns-checkpoint-d--document-access). The provider uses the opposite mode from its document subtree to exercise portal inheritance. Data stays in local story state.

1. Activate Edit Plan from the table. Type in Audience and press Escape. The field restores its saved choice and retains focus. Press Escape again to return to Edit Plan.
2. Reopen, choose Only me, type a note and save. Check the updated cell, focus return and notification in the document mode. Reopen to verify the saved note. Cancel should discard edits.
3. Repeat at 320 px and with touch. Review [Checkpoint A](SELECTION.md#checkpoint-a-review), [Checkpoint B](SURFACES.md#checkpoint-b-review) and [Checkpoint C](DATA-DISPLAY.md#checkpoint-c-review) for the earlier flows.

Manual review remains open for screen reader announcements and reading order, real-device touch, operating system high contrast, zoom and final visual approval. In particular, check the field label, saved and active options, counter verbosity, table headers and toast timing. Record any remaining axe incomplete findings with the browser and mode.
