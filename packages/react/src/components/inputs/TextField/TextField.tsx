import type { ComponentPropsWithRef, ReactNode } from "react"
import { FieldFrame, useField, type FieldOptions } from "../Field"
import styles from "./TextField.module.css"
import field from "../Field.module.css"

import type { Ownership } from "../../ownership"
export type TextFieldProps = Ownership<"value", number | string> & TextFieldOptions
interface TextFieldOptions
  extends
    Omit<
      ComponentPropsWithRef<"input">,
      "size" | "type" | "children" | "dangerouslySetInnerHTML" | "value" | "defaultValue"
    >,
    FieldOptions {
  type?: "text" | "email" | "url" | "tel"
  startAdornment?: ReactNode
  code?: boolean
}
export function TextField({
  type = "text",
  startAdornment,
  code,
  className,
  ...props
}: TextFieldProps) {
  const { frame, control } = useField(props)
  return (
    <FieldFrame {...frame}>
      {startAdornment != null && <span className={field.affix}>{startAdornment}</span>}
      <input
        {...control}
        type={type}
        className={[code && styles.code, className].filter(Boolean).join(" ")}
      />
    </FieldFrame>
  )
}
