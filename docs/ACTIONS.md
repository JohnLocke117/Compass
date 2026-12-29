# Actions

Import from `compass-ui` and load `compass-ui/styles.css` once. See [IconButton](ICON-BUTTON.md) for icon-only commands.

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
