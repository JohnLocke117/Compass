import type { ComponentPropsWithRef } from "react"
import styles from "./FieldMessage.module.css"
export type FieldFeedback = "helper" | "error" | "warning" | "success" | "checking" | "counter"
export interface FieldMessageProps extends Omit<
  ComponentPropsWithRef<"span">,
  "dangerouslySetInnerHTML"
> {
  feedback?: FieldFeedback
}
const paths = {
  error: "M8 4v5m0 2v1M8 1a7 7 0 1 0 .01 0",
  warning: "M8 1 1 14h14ZM8 6v3m0 2v1",
  success: "M2 8l4 4 8-9",
  checking: "M8 1a7 7 0 1 0 .01 0M8 4v4l3 2",
}
export function FieldMessage({
  feedback = "helper",
  className,
  children,
  ...props
}: FieldMessageProps) {
  return (
    <span
      {...props}
      data-feedback={feedback}
      className={[styles.message, className].filter(Boolean).join(" ")}
    >
      {feedback !== "helper" && feedback !== "counter" && (
        <svg
          aria-hidden="true"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path d={paths[feedback]} />
        </svg>
      )}
      {children}
    </span>
  )
}
