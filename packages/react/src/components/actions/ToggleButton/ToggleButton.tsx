"use client"
import { useState, type ComponentPropsWithRef, type ReactElement, type ReactNode } from "react"
import type { ButtonSize } from "../Button"
import styles from "./ToggleButton.module.css"

import type { Ownership } from "../../ownership"
export type ToggleButtonProps = Ownership<"pressed", boolean> &
  Omit<ComponentPropsWithRef<"button">, "aria-pressed" | "children" | "dangerouslySetInnerHTML"> & {
    size?: ButtonSize
    onPressedChange?: (pressed: boolean) => void
  } & (
    | { children: ReactNode; leadingIcon?: ReactElement; icon?: never }
    | ({ icon: ReactElement; children?: never; leadingIcon?: never } & (
        { "aria-label": string } | { "aria-labelledby": string }
      ))
  )

export function ToggleButton({
  size = "md",
  pressed,
  defaultPressed = false,
  onPressedChange,
  onClick,
  children,
  icon,
  leadingIcon,
  className,
  type = "button",
  ...props
}: ToggleButtonProps) {
  const [local, setLocal] = useState(defaultPressed)
  const active = pressed ?? local
  return (
    <button
      {...props}
      type={type}
      aria-pressed={active}
      className={[styles.toggle, size !== "md" && styles[size], icon && styles.square, className]
        .filter(Boolean)
        .join(" ")}
      onClick={(event) => {
        onClick?.(event)
        if (event.defaultPrevented) return
        if (pressed === undefined) setLocal(!active)
        onPressedChange?.(!active)
      }}
    >
      <span className={styles.glyph} aria-hidden="true">
        {icon ?? leadingIcon ?? (
          <svg
            visibility={active ? "visible" : "hidden"}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m4 12 5 5L20 6" />
          </svg>
        )}
      </span>
      {children}
    </button>
  )
}
