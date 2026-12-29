import type { ComponentPropsWithRef, ReactNode } from "react"
import styles from "./Button.module.css"

export type ButtonAppearance = "primary" | "secondary" | "soft" | "quiet"
export type ButtonIntent = "default" | "accent" | "destructive"
export type ButtonSize = "sm" | "md" | "lg"

export interface ButtonProps extends Omit<
  ComponentPropsWithRef<"button">,
  "dangerouslySetInnerHTML"
> {
  appearance?: ButtonAppearance
  intent?: ButtonIntent
  size?: ButtonSize
  loading?: boolean
  leadingIcon?: ReactNode
  trailingIcon?: ReactNode
}

function Spinner() {
  // The clipped 4-unit stroke reproduces Penpot's 2-unit inner stroke.
  return (
    <svg aria-hidden="true" className={styles.spinner} viewBox="0 0 14 14" fill="none">
      <rect
        width="14"
        height="14"
        rx="7"
        stroke="currentColor"
        strokeWidth="4"
        strokeDasharray="12 12"
      />
    </svg>
  )
}

export function Button({
  appearance = "primary",
  intent = "default",
  size = "md",
  type = "button",
  loading = false,
  disabled,
  leadingIcon,
  trailingIcon,
  className,
  children,
  ...props
}: ButtonProps) {
  const classes = [
    styles.button,
    styles[appearance],
    intent !== "default" && styles[intent],
    size !== "md" && styles[size],
    loading && styles.loading,
    className,
  ]
  // Reuse an existing icon slot. Without one, overlay the label to avoid layout shift.
  const overlay = loading && !leadingIcon && !trailingIcon
  return (
    <button
      {...props}
      className={classes.filter(Boolean).join(" ")}
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || props["aria-busy"]}
    >
      {leadingIcon && (
        <span className={styles.icon} aria-hidden="true">
          {loading ? <Spinner /> : leadingIcon}
        </span>
      )}
      {children != null && (
        <span className={overlay ? styles.concealed : undefined}>{children}</span>
      )}
      {trailingIcon && (
        <span className={styles.icon} aria-hidden="true">
          {loading && !leadingIcon ? <Spinner /> : trailingIcon}
        </span>
      )}
      {overlay && <Spinner />}
    </button>
  )
}
