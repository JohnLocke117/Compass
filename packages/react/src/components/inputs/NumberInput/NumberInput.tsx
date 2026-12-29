"use client"
import type { ComponentPropsWithRef } from "react"
import { FieldFrame, useField, type FieldOptions } from "../Field"
import { IconButton } from "../../actions/IconButton"
import field from "../Field.module.css"
import styles from "./NumberInput.module.css"
import type { Ownership } from "../../ownership"
export type NumberInputProps = Ownership<"value", number | string> & NumberInputOptions
interface NumberInputOptions
  extends
    Omit<
      ComponentPropsWithRef<"input">,
      "size" | "type" | "children" | "dangerouslySetInnerHTML" | "value" | "defaultValue"
    >,
    FieldOptions {
  unit?: string
  stepper?: boolean
}
export function NumberInput({
  unit,
  stepper = false,
  value,
  defaultValue,
  className,
  ...props
}: NumberInputProps) {
  const { frame, control } = useField(props)
  const buttons = stepper && props.step !== "any"
  return (
    <FieldFrame {...frame}>
      <input
        {...control}
        type="number"
        value={value}
        defaultValue={defaultValue}
        className={[buttons && styles.stepped, className].filter(Boolean).join(" ")}
        aria-describedby={
          [control["aria-describedby"], unit && control.id + "-unit"].filter(Boolean).join(" ") ||
          undefined
        }
      />
      {unit && (
        <span className={field.affix} id={control.id + "-unit"}>
          {unit}
        </span>
      )}
      {buttons &&
        (["Decrease", "Increase"] as const).map((action, i) => (
          <IconButton
            key={action}
            size={frame.size}
            aria-controls={control.id}
            aria-label={action + (typeof props.label === "string" ? " " + props.label : "")}
            disabled={props.disabled || props.readOnly}
            onClick={(event) => {
              const input = event.currentTarget.parentElement?.querySelector("input")
              if (!input) return
              const previous = input.value
              if (i) input.stepUp()
              else input.stepDown()
              if (input.value !== previous)
                input.dispatchEvent(new Event("input", { bubbles: true }))
            }}
            icon={
              <svg viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.75">
                <path d={i ? "M5 12h14M12 5v14" : "M5 12h14"} />
              </svg>
            }
          />
        ))}
    </FieldFrame>
  )
}
