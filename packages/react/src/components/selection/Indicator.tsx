import type { ComponentPropsWithRef } from "react"
import type { ButtonSize } from "../actions/Button"
import styles from "./Indicator.module.css"

import type { Ownership } from "../ownership"
export type IndicatorProps = Ownership<"checked", boolean> & IndicatorOptions
interface IndicatorOptions extends Omit<
  ComponentPropsWithRef<"input">,
  "size" | "children" | "dangerouslySetInnerHTML" | "checked" | "defaultChecked" | "type" | "role"
> {
  size?: ButtonSize
}

export function Indicator({
  kind,
  size = "md",
  className,
  ...props
}: IndicatorProps & { kind: "checkbox" | "radio" | "switch" }) {
  return (
    <span className={styles.target} data-size={size} data-kind={kind}>
      <input
        {...props}
        type={kind === "radio" ? "radio" : "checkbox"}
        role={kind === "switch" ? "switch" : undefined}
        className={[styles.input, className].filter(Boolean).join(" ")}
      />
      <span className={styles.mark} aria-hidden="true">
        {kind === "checkbox" && (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m5 12 5 5 9-10" />
            <path d="M5 12h14" />
          </svg>
        )}
      </span>
    </span>
  )
}
