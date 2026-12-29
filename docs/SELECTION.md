# Selection

Import the components and the SelectionOption type from `@johnlocke117/compass-ui`. Load `@johnlocke117/compass-ui/styles.css` once.

## Native indicators

Use Checkbox for independent choices, Radio with a shared name for one choice per group, and Switch for immediate on/off settings. Each forwards its ref and native input attributes. Use checked with onChange for controlled values, or defaultChecked for uncontrolled controls. The sm, md and lg sizes use 32, 40 and 48 px target heights.

```tsx
<ChoiceRow control={<Checkbox name="include" value="notes" defaultChecked />}>
  Include notes
</ChoiceRow>
<fieldset>
  <legend>Frequency</legend>
  <ChoiceRow control={<Radio name="frequency" value="daily" defaultChecked />}>Daily</ChoiceRow>
  <ChoiceRow control={<Radio name="frequency" value="weekly" />}>Weekly</ChoiceRow>
</fieldset>
<ChoiceRow control={<Switch checked={preview} onChange={event => setPreview(event.target.checked)} />}>
  Preview changes
</ChoiceRow>
```

ChoiceRow wraps a single control and its text in a native label. Keep other controls and links outside the label. For standalone indicators supply a label or an accessible name. Place a radio group's error after the options and associate it using aria-describedby.

Checkbox accepts indeterminate for mixed selection. Derive it from the child choices. This sets the native indeterminate property after hydration. The checked value determines submission.

## Select and Combobox

Select offers a fixed list. Combobox accepts a search query and commits an option. Both use the [field label and feedback conventions](INPUTS.md). Give each option a unique nonempty string value and a descriptive label. Use an empty string for no selection.

```tsx
const options = [
  { label: "Draft", value: "draft" },
  { label: "Published", value: "published" },
  { label: "Archived", value: "archived", disabled: true },
]

<Select label="State" name="state" options={options} defaultValue="draft" />
<Combobox label="Filter by state" options={options} value={filter} onValueChange={setFilter} />
```

The Selection Option design is shared by both lists. Consumers supply data through `SelectionOption`. Compass owns the option markup, active edge, saved checkmark, disabled state and scoped portal. The listbox uses the visible field label as its name and stays within the available viewport height. Both lists use a 12 px gap. Disabling the control closes its list and discards temporary search text.

- Select forwards a button ref. Enter or Space opens the Radix list. Arrows skip disabled choices. Enter selects and Escape dismisses. The background is inert while the modal list is open.
- Combobox forwards an input ref. Type to filter by label, use arrows to highlight and Enter to choose. Escape or blur discards a pending query. Deleting query text brings back all options. Clear selection removes the saved value. A query without a saved choice has a pointer clear action and Escape for keyboard dismissal. Tab continues to the next control. Required validation uses the resolved selection, even during a query. Override the browser prompt with `requiredMessage`.

For both controls, a key absent from the current options displays the empty state, contributes an empty string to form data and fails required validation. Keep the key so a temporary refresh can restore it. Refreshing options alone does not emit a selection change. Clear a permanently removed key in the owning form.

- For Combobox, the native onChange event describes typing. onValueChange reports a committed value.
- A named control submits the saved value. Reset restores the initial uncontrolled value. Controlled owners handle reset in their form.
- Options are local data. Applications own fetching and persistence.

## Checkpoint A review

Run `npm run storybook` and open Patterns. Registration demonstrates validation and password visibility. Checkpoint A / Report Settings combines fields, selection, a split action and form reset. Search and Filter combines a controlled search field, a single-choice group and a pressed button. These examples run locally and do not submit data to a service.

Check both modes at desktop and narrow widths, keyboard order, zoom, touch and screen reader output. Verify selection and focus remain distinguishable in open lists. Review the [Actions](ACTIONS.md) and [Inputs](INPUTS.md) guides alongside the stories.
