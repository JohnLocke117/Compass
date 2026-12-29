# Actions

See [Phase 7.2](PHASE-7-B.md) for DropdownMenu.

Import from `@johnlocke117/compass-ui` and load `@johnlocke117/compass-ui/styles.css` once. See [IconButton](ICON-BUTTON.md) for icon-only commands.

## Link

Use a destination for navigation and a Button for commands. Link forwards native anchor attributes and refs. The default inline treatment wraps in prose at sm, md or lg. Prominent, next, back and external use the medium design. Back mirrors the neutral next interaction colors. Directional arrows follow writing direction. External leaves opening a new tab to the caller.

```tsx
<Link href="/guide">Read the guide</Link>
<Link treatment="external" href="https://example.org">Reference</Link>
```

## ToggleButton

Keep the label stable as the pressed state changes. Set `defaultPressed` for local state or supply `pressed` and `onPressedChange`. A cancelled click leaves the value unchanged. The checkmark slot stays reserved on text buttons. Icon-only controls require an accessible name.

```tsx
<ToggleButton pressed={pinned} onPressedChange={setPinned}>Pin</ToggleButton>
<ToggleButton icon={<Bold />} aria-label="Bold" />
```

The native button handles Enter and Space. The inner edge signals selection and the outer ring signals keyboard focus. The Medium interaction rules apply to all three sizes.

## ButtonGroup

Give the group an accessible name. For independent commands, place Buttons inside the group and use compact or separated spacing. Each command remains a tab stop.

```tsx
<ButtonGroup
  type="single"
  name="period"
  aria-label="Period"
  defaultValue="week"
  options={[{ value: "day", label: "Day" }, { value: "week", label: "Week" }]}
/>
```

Single selection uses native radios, with joined, compact or separated layouts. Provide a unique name per group in a form or allow the generated name. Arrow keys change the selection. Multiple selection uses compact pressed buttons and string arrays for value, defaultValue and onValueChange. Each option needs a unique value and a label, including options with an icon. The label supplies the accessible name when the icon replaces the text.

## SplitButton

```tsx
<SplitButton
  menuLabel="More export formats"
  onClick={exportPDF}
  commands={[{ id: "text", label: "Plain text", onSelect: exportText }]}
>
  Export PDF
</SplitButton>
```

Native button props and the ref target the primary action. Disabled applies to both targets. The trigger is disabled when the list is empty. Disabled and empty menus stay closed even when open is requested. Tab moves between targets. Enter or Space opens the menu, arrows move between commands and Escape returns focus. Use open and onOpenChange for controlled visibility.

The menu uses Radix Dropdown Menu with a themed portal. The kit shows separate menu examples alongside the open split action. The compact command list uses existing surface, border, elevation and keyboard focus tokens. It is private to SplitButton.
