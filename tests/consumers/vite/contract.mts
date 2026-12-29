import type {
  ComboboxProps,
  DialogProps,
  CheckboxProps,
  ToggleButtonProps,
} from "@johnlocke117/compass-ui"
// @ts-expect-error Choose one owner for the selection.
export const pair: ComboboxProps = { label: "Region", options: [], value: "a", defaultValue: "b" }
// @ts-expect-error Open state has one owner.
export const modal: DialogProps = { children: null, open: true, defaultOpen: true }
// @ts-expect-error Checked state has one owner.
export const check: CheckboxProps = { checked: false, defaultChecked: true }
// @ts-expect-error Pressed state has one owner.
export const toggle: ToggleButtonProps = { children: "Pin", pressed: true, defaultPressed: true }
