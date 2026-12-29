import type { ComponentPropsWithRef } from "react"
import s from "./Spinner.module.css"
export type SpinnerProps = Omit<
  ComponentPropsWithRef<"svg">,
  "role" | "children" | "aria-hidden" | "dangerouslySetInnerHTML"
> & { size?: "sm" | "md" | "lg"; surface?: "default" | "inverse" }
export function Spinner({ size = "md", surface = "default", className, ...props }: SpinnerProps) {
  const named = Boolean(props["aria-label"] || props["aria-labelledby"])
  return (
    <svg
      {...props}
      role={named ? "status" : undefined}
      aria-hidden={!named}
      viewBox="0 0 20 20"
      className={[s.root, s[size], surface === "inverse" && s.inverse, className]
        .filter(Boolean)
        .join(" ")}
    >
      <circle
        cx="10"
        cy="10"
        r="7.5"
        stroke="currentColor"
        fill="none"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeDasharray="35 13"
      />
    </svg>
  )
}
