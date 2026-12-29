import type { ButtonSize, IconButtonProps } from "compass-ui"
// @ts-expect-error Only supported sizes belong in the public contract.
const invalid: ButtonSize = "xl"
void invalid
// @ts-expect-error Internal files must be blocked by the export map.
export type { ButtonProps } from "compass-ui/dist/components/actions/Button/Button"

declare const icon: IconButtonProps["icon"]
// @ts-expect-error An icon alone is not an accessible name.
const unnamed: IconButtonProps = { icon }
// @ts-expect-error Artwork is required.
const missingIcon: IconButtonProps = { "aria-label": "Copy" }
// @ts-expect-error Use Button for labelled content.
const labelled: IconButtonProps = { "aria-label": "Copy", icon, children: "Copy" }
void [unnamed, missingIcon, labelled]
