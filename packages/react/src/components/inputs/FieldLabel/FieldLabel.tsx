import type { ComponentPropsWithRef } from "react"
import styles from "./FieldLabel.module.css"
export interface FieldLabelProps extends Omit<
  ComponentPropsWithRef<"label">,
  "dangerouslySetInnerHTML"
> {
  optional?: boolean
}
export function FieldLabel({ optional = false, className, children, ...props }: FieldLabelProps) {
  return (
    <label {...props} className={[styles.label, className].filter(Boolean).join(" ")}>
      {children}
      {optional && " (optional)"}
    </label>
  )
}
