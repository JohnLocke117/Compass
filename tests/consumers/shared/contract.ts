import type { ButtonSize } from "compass-ui"
// @ts-expect-error Only supported sizes belong in the public contract.
const invalid: ButtonSize = "xl"
void invalid
// @ts-expect-error Internal files must be blocked by the export map.
export type { ButtonProps } from "compass-ui/dist/components/actions/Button/Button"
