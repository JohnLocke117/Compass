import type { ReactElement } from "react"
import { Button, type ButtonProps } from "../Button"
import styles from "./IconButton.module.css"

export type IconButtonProps = Omit<
  ButtonProps,
  "children" | "leadingIcon" | "trailingIcon" | "dangerouslySetInnerHTML"
> & {
  icon: ReactElement
  children?: never
} & ({ "aria-label": string } | { "aria-labelledby": string })

export function IconButton({ icon, appearance = "quiet", className, ...props }: IconButtonProps) {
  return (
    <Button
      {...props}
      appearance={appearance}
      leadingIcon={icon}
      className={[styles.square, className].filter(Boolean).join(" ")}
    />
  )
}
