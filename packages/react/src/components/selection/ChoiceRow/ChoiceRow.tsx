import type { ComponentPropsWithRef, ReactElement, ReactNode } from "react"
import styles from "./ChoiceRow.module.css"
export interface ChoiceRowProps extends Omit<
  ComponentPropsWithRef<"label">,
  "children" | "dangerouslySetInnerHTML" | "htmlFor"
> {
  control: ReactElement
  children: ReactNode
}
export function ChoiceRow({ control, children, className, ...props }: ChoiceRowProps) {
  return (
    <label {...props} className={[styles.row, className].filter(Boolean).join(" ")}>
      {control}
      <span>{children}</span>
    </label>
  )
}
