import type { ButtonSize, IconButtonProps } from "@johnlocke117/compass-ui"
// @ts-expect-error Only supported sizes belong in the public contract.
const invalid: ButtonSize = "xl"
void invalid
// @ts-expect-error Internal files must be blocked by the export map.
export type { ButtonProps } from "@johnlocke117/compass-ui/dist/components/actions/Button/Button"

declare const icon: IconButtonProps["icon"]
// @ts-expect-error An icon alone is not an accessible name.
const unnamed: IconButtonProps = { icon }
// @ts-expect-error Artwork is required.
const missingIcon: IconButtonProps = { "aria-label": "Copy" }
// @ts-expect-error Use Button for labelled content.
const labelled: IconButtonProps = { "aria-label": "Copy", icon, children: "Copy" }
void [unnamed, missingIcon, labelled]

import type {
  LinkProps,
  ToggleButtonProps,
  SelectionOption,
  SelectProps,
  ComboboxProps,
  TextFieldProps,
  ButtonGroupProps,
} from "@johnlocke117/compass-ui"
// @ts-expect-error Links require a destination.
const destination: LinkProps = { children: "Guide" }
// @ts-expect-error Icon-only toggles require an accessible name.
const toggle: ToggleButtonProps = { icon }
// @ts-expect-error Field controls require a persistent label.
const input: TextFieldProps = { placeholder: "Title" }
const group: ButtonGroupProps = {
  type: "multiple",
  "aria-label": "Topics",
  options: [],
  // @ts-expect-error Multiple selection uses an array.
  value: "one",
}
const options: readonly SelectionOption[] = [{ value: "a", label: "Alpha" }]
const fixed: SelectProps = { label: "Format", options }
const editable: ComboboxProps = { label: "Region", options }
void [destination, toggle, input, group, fixed, editable]
import type { CardProps, ProgressBarProps } from "@johnlocke117/compass-ui"
// @ts-expect-error Whole-card links cannot wrap other controls.
const nested: CardProps = { href: "/", heading: "Home", destination: "Go", children: "Invalid" }
// @ts-expect-error Unknown progress cannot report a percentage.
const unknownProgress: ProgressBarProps = {
  "aria-label": "Sync",
  state: "indeterminate",
  value: 30,
}
// @ts-expect-error A progress indicator needs an accessible name.
const unnamedProgress: ProgressBarProps = { value: 60 }
void [nested, unknownProgress, unnamedProgress]
import type {
  NavigationItemProps,
  TableHeaderCellProps,
  TableCellProps,
} from "@johnlocke117/compass-ui"
// @ts-expect-error Rail destinations require an icon.
const rail: NavigationItemProps = { layout: "rail", label: "Files", href: "/files" }
// @ts-expect-error Sortable headers need a callback.
const inert: TableHeaderCellProps = { sort: "ascending", children: "Price" }
// @ts-expect-error A missing value cannot contain a number.
const missing: TableCellProps = { kind: "missing", children: 0 }
void [rail, inert, missing]

import type {
  ButtonProps,
  CheckboxProps,
  DialogContentProps,
  TextAreaProps,
  SplitButtonProps,
} from "@johnlocke117/compass-ui"
// Component-owned markup and void controls must not accept a second content source.
type NoRawMarkup<T> = "dangerouslySetInnerHTML" extends keyof T ? never : true
const safeContent: NoRawMarkup<ButtonProps> &
  NoRawMarkup<LinkProps> &
  NoRawMarkup<SplitButtonProps> &
  NoRawMarkup<TextAreaProps> &
  NoRawMarkup<TextFieldProps> &
  NoRawMarkup<CheckboxProps> &
  NoRawMarkup<ComboboxProps> &
  NoRawMarkup<SelectProps> &
  NoRawMarkup<DialogContentProps> &
  NoRawMarkup<NavigationItemProps> &
  NoRawMarkup<TableCellProps> = true
void safeContent
