"use client"
import * as Menu from "@radix-ui/react-dropdown-menu"
import { useState, type ComponentPropsWithRef, type ReactNode } from "react"
import { CompassScope } from "../../../theme/Compass"
import { Button, type ButtonSize } from "../Button"
import { IconButton } from "../IconButton"
import styles from "./SplitButton.module.css"

export interface SplitButtonCommand {
  id: string
  label: string
  disabled?: boolean
  onSelect: () => void
}
export interface SplitButtonProps extends Omit<
  ComponentPropsWithRef<"button">,
  "dangerouslySetInnerHTML"
> {
  children: ReactNode
  appearance?: "primary" | "secondary" | "soft"
  size?: ButtonSize
  menuLabel: string
  commands: readonly SplitButtonCommand[]
  open?: boolean
  defaultOpen?: boolean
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
  const unavailable = disabled || !commands.length
  const [local, setLocal] = useState(!unavailable && !!defaultOpen)
  if (unavailable && local) setLocal(false)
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
      <Menu.Root
        modal={false}
        open={!unavailable && (open ?? local)}
        onOpenChange={(next) => {
          if (open === undefined) setLocal(next)
          onOpenChange?.(next)
        }}
      >
        <Menu.Trigger asChild>
          <IconButton
            size={size}
            appearance={appearance}
            className={styles.trigger}
            disabled={unavailable}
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
        </Menu.Trigger>
        <Menu.Portal>
          <CompassScope>
            <Menu.Content className={styles.menu} align="end" aria-label={menuLabel}>
              {commands.map((command) => (
                <Menu.Item
                  className={styles.item}
                  key={command.id}
                  disabled={!!command.disabled}
                  onSelect={command.onSelect}
                >
                  {command.label}
                </Menu.Item>
              ))}
            </Menu.Content>
          </CompassScope>
        </Menu.Portal>
      </Menu.Root>
    </span>
  )
}
