"use client"
import type { Ownership } from "../../ownership"
import { DropdownMenu, type DropdownMenuCommand } from "../DropdownMenu"
import { type ComponentPropsWithRef, type ReactNode } from "react"
import { Button, type ButtonSize } from "../Button"
import { IconButton } from "../IconButton"
import styles from "./SplitButton.module.css"

export type SplitButtonCommand = DropdownMenuCommand
export type SplitButtonProps = Ownership<"open", boolean> & SplitButtonOptions
interface SplitButtonOptions extends Omit<
  ComponentPropsWithRef<"button">,
  "dangerouslySetInnerHTML"
> {
  children: ReactNode
  appearance?: "primary" | "secondary" | "soft"
  size?: ButtonSize
  menuLabel: string
  commands: readonly SplitButtonCommand[]
  onOpenChange?: (open: boolean) => void
}

export function SplitButton({
  children,
  appearance = "primary",
  size = "md",
  menuLabel,
  commands,
  open,
  defaultOpen,
  onOpenChange,
  disabled,
  className,
  ...action
}: SplitButtonProps) {
  return (
    <span className={styles.split} data-tone={appearance}>
      <Button
        {...action}
        size={size}
        disabled={disabled}
        appearance={appearance}
        className={[styles.action, className].filter(Boolean).join(" ")}
      >
        {children}
      </Button>
      <DropdownMenu
        menuLabel={menuLabel}
        commands={commands}
        disabled={!!disabled}
        {...(open === undefined ? { defaultOpen: !!defaultOpen } : { open })}
        onOpenChange={(next) => onOpenChange?.(next)}
        trigger={
          <IconButton
            size={size}
            appearance={appearance}
            className={styles.trigger}
            aria-label={menuLabel}
            icon={
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            }
          />
        }
      />
    </span>
  )
}
