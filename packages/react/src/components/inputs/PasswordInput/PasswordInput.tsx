"use client"
import { useState, type ComponentPropsWithRef } from "react"
import { FieldFrame, useField, type FieldOptions } from "../Field"
import { IconButton } from "../../actions/IconButton"
import type { Ownership } from "../../ownership"
export type PasswordInputProps = Ownership<"value", number | string> & PasswordInputOptions
interface PasswordInputOptions
  extends
    Omit<
      ComponentPropsWithRef<"input">,
      "size" | "type" | "children" | "dangerouslySetInnerHTML" | "value" | "defaultValue"
    >,
    Omit<FieldOptions, "size"> {
  size?: "sm" | "md"
}
export function PasswordInput(props: PasswordInputProps) {
  const { frame, control } = useField(props)
  const [visible, setVisible] = useState(false)
  return (
    <FieldFrame {...frame}>
      <input {...control} type={visible ? "text" : "password"} />
      <IconButton
        disabled={props.disabled}
        size={frame.size}
        aria-label={visible ? "Hide password" : "Show password"}
        aria-controls={control.id}
        onClick={() => setVisible(!visible)}
        icon={
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
            <path d="M2 12Q12 -4 22 12Q12 28 2 12Z" />
            <circle cx="12" cy="12" r="3" />
            {visible && <path d="M3 3L21 21" />}
          </svg>
        }
      />
    </FieldFrame>
  )
}
