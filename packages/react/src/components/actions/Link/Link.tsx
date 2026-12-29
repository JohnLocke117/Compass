import type { ComponentPropsWithRef, ReactNode } from "react"
import styles from "./Link.module.css"

export type LinkTreatment = "inline" | "prominent" | "back" | "next" | "external"
export type LinkProps = Omit<ComponentPropsWithRef<"a">, "dangerouslySetInnerHTML"> & {
  href: string
  children: ReactNode
} & (
    | { treatment?: "inline"; size?: "sm" | "md" | "lg" }
    | { treatment: Exclude<LinkTreatment, "inline">; size?: "md" }
  )

export function Link({
  treatment = "inline",
  size = "md",
  children,
  className,
  ...props
}: LinkProps) {
  const arrow =
    treatment === "back" || treatment === "next" || treatment === "external" ? (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d={treatment === "external" ? "M5 19 19 5M5 5h14v14" : "M4 12h16m-7-7 7 7-7 7"} />
      </svg>
    ) : null
  return (
    <a
      {...props}
      className={[styles.link, styles[treatment], size !== "md" && styles[size], className]
        .filter(Boolean)
        .join(" ")}
    >
      {treatment === "back" && arrow}
      {children}
      {treatment !== "back" && arrow}
    </a>
  )
}
