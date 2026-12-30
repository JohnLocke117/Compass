import { useId, type ReactNode } from "react"
import type { ButtonSize } from "../actions/Button"
import { FieldLabel } from "./FieldLabel"
import { FieldMessage, type FieldFeedback } from "./FieldMessage"
import styles from "./Field.module.css"

export interface FieldOptions {
  label: ReactNode
  optional?: boolean
  size?: ButtonSize
  feedback?: FieldFeedback
  message?: ReactNode
}

function hasMessage(message: ReactNode) {
  return message != null && typeof message !== "boolean" && message !== ""
}

export function useField<
  T extends FieldOptions & {
    id?: string | undefined
    "aria-describedby"?: string | undefined
    "aria-invalid"?: boolean | "true" | "false" | "grammar" | "spelling" | undefined
    required?: boolean | undefined
  },
>(props: T) {
  const generated = useId()
  const {
    id = generated,
    label,
    optional,
    size = "md",
    feedback = "helper",
    message,
    ...attrs
  } = props
  const invalid = feedback === "error" || props["aria-invalid"]
  const description =
    [props["aria-describedby"], hasMessage(message) && id + "-message"].filter(Boolean).join(" ") ||
    undefined
  return {
    frame: { id, label, size, feedback, message, optional: !!optional && !props.required },
    control: { ...attrs, id, "aria-invalid": invalid, "aria-describedby": description },
  }
}

export function FieldFrame({
  id,
  label,
  optional,
  size,
  feedback,
  message,
  children,
  counter,
  hideLabel,
  plain,
}: FieldOptions & {
  id: string
  children: ReactNode
  counter?: ReactNode
  hideLabel?: boolean
  plain?: boolean
}) {
  return (
    <div className={styles.field} data-size={size}>
      <FieldLabel
        className={hideLabel ? styles.hidden : undefined}
        id={id + "-label"}
        htmlFor={id}
        optional={!!optional}
      >
        {label}
      </FieldLabel>
      <div className={styles.row} data-plain={plain || undefined} data-feedback={feedback}>
        {children}
      </div>
      {hasMessage(message) && (
        <FieldMessage id={id + "-message"} feedback={feedback ?? "helper"}>
          {message}
        </FieldMessage>
      )}
      {counter != null && (
        <FieldMessage id={id + "-counter"} className={styles.count} feedback="counter">
          {counter}
        </FieldMessage>
      )}
    </div>
  )
}
