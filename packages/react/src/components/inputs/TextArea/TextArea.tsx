"use client"

import { useEffect, useRef, useImperativeHandle, useState, type ComponentPropsWithRef } from "react"
import { FieldFrame, useField, type FieldOptions } from "../Field"
import type { Ownership } from "../../ownership"
export type TextAreaProps = Ownership<"value", string> &
  Omit<
    ComponentPropsWithRef<"textarea">,
    "children" | "dangerouslySetInnerHTML" | "value" | "defaultValue"
  > &
  Omit<FieldOptions, "size"> & {
    appearance?: "default" | "embedded"
    hideLabel?: boolean
    autoGrow?: boolean
  }
export function TextArea({
  value,
  defaultValue,
  appearance,
  hideLabel,
  autoGrow,
  rows = 3,
  onChange,
  ref,
  ...props
}: TextAreaProps) {
  const { frame, control } = useField(props)
  const [length, setLength] = useState(defaultValue?.length ?? 0)
  const max = props.maxLength
  const element = useRef<HTMLTextAreaElement>(null)
  useImperativeHandle(ref, () => element.current!, [])
  useEffect(() => {
    const field = element.current
    const form = field?.form
    if (!field || !form || max == null || value !== undefined) return
    // Read the actual value after the browser has applied or cancelled the reset.
    const reset = () => queueMicrotask(() => setLength(field.value.length))
    form.addEventListener("reset", reset)
    return () => form.removeEventListener("reset", reset)
  }, [props.form, max, value])
  return (
    <FieldFrame
      {...frame}
      hideLabel={!!hideLabel}
      plain={appearance === "embedded"}
      counter={max == null ? null : (value?.length ?? length) + " / " + max}
    >
      <textarea
        {...control}
        data-grow={autoGrow || undefined}
        aria-describedby={
          [control["aria-describedby"], max != null && control.id + "-counter"]
            .filter(Boolean)
            .join(" ") || undefined
        }
        value={value}
        defaultValue={defaultValue}
        rows={rows}
        ref={element}
        onChange={(event) => {
          setLength(event.currentTarget.value.length)
          onChange?.(event)
        }}
      />
    </FieldFrame>
  )
}
