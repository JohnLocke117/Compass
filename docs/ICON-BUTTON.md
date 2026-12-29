# IconButton

Use IconButton for a single action with a familiar glyph, such as copying a link or refreshing a list. Use Button when a visible label would make the action clearer. Use a link for navigation.

```tsx
import { IconButton } from "@johnlocke117/compass-ui"
import "@johnlocke117/compass-ui/styles.css"
import { RefreshCw } from "lucide-react"

export function Refresh({ busy, onRefresh }: { busy: boolean; onRefresh: () => void }) {
  return (
    <IconButton
      aria-label="Refresh results"
      icon={<RefreshCw strokeWidth={1.75} />}
      loading={busy}
      onClick={onRefresh}
    />
  )
}
```

## API

Import `IconButtonProps` from `@johnlocke117/compass-ui`. The component renders a native button and forwards its ref, attributes, classes and handlers. It defaults to `type="button"`. Set `type="submit"` or `type="reset"` explicitly for form actions.

| Prop | Supported values | Default |
| --- | --- | --- |
| `icon` | One non-interactive React element | Required |
| `aria-label` or `aria-labelledby` | Meaningful action name or ID of a labelling element | At least one required |
| `appearance` | `quiet`, `primary`, `secondary`, `soft` | `quiet` |
| `intent` | `default`, `accent`, `destructive` | `default` |
| `size` | `sm` (32/16 px), `md` (40/20 px), `lg` (48/24 px) for control/glyph | `md` |
| `loading` | Boolean | `false` |

Use an SVG that inherits `currentColor`. The icon slot sizes a direct SVG child and hides it from assistive technology. Lucide is optional. Do not include focusable artwork or interactive descendants. A tooltip can supplement the accessible name.

## Interaction

Tab focuses the button. Enter and Space activate it. With a Radix trigger, use the trigger's `asChild` to keep one interactive element.

Loading replaces the glyph with Button's 14 px spinner, preserves the name and square size, sets `aria-busy` and disables activation. The spinner stays still with reduced motion. Both disabled and loading buttons leave the tab order. Focus does not automatically return when loading ends.

## Design coverage

The 24 Icon Button variants in Penpot 03.1 provide representative combinations. Compass extends Button's appearance, intent and interaction rules to all 36 size, appearance and intent combinations. The shared spinner supersedes the Icon Button loading placeholder. The Storybook Variants story shows the matrix in both modes. Interactions demonstrates keyboard focus, disabled and loading behaviour.
