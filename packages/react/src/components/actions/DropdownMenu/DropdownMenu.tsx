"use client"
import * as Menu from "@radix-ui/react-dropdown-menu"
import { useState, type ReactElement, type Ref } from "react"
import { CompassScope } from "../../../theme/Compass"
import type { Ownership } from "../../ownership"
import styles from "./DropdownMenu.module.css"
export interface DropdownMenuCommand {
  id: string
  label: string
  disabled?: boolean
  onSelect: () => void
}

export type DropdownMenuProps = Ownership<"open", boolean> & {
  trigger: ReactElement
  menuLabel: string
  commands: readonly DropdownMenuCommand[]
  disabled?: boolean
  align?: "start" | "center" | "end"
  onOpenChange?: (open: boolean) => void
  ref?: Ref<HTMLDivElement>
  className?: string
}
export function DropdownMenu({
  trigger,
  menuLabel,
  commands,
  disabled,
  align = "end",
  open,
  defaultOpen,
  onOpenChange,
  ref,
  className,
}: DropdownMenuProps) {
  const unavailable = !!disabled || !commands.length
  const [local, setLocal] = useState(!unavailable && !!defaultOpen)
  if (unavailable && local) setLocal(false)
  return (
    <Menu.Root
      modal={false}
      open={!unavailable && (open ?? local)}
      onOpenChange={(next) => {
        if (open === undefined) setLocal(next)
        onOpenChange?.(next)
      }}
    >
      <Menu.Trigger asChild disabled={unavailable || undefined}>
        {trigger}
      </Menu.Trigger>
      <Menu.Portal>
        <CompassScope>
          <Menu.Content
            className={[styles.menu, className].filter(Boolean).join(" ")}
            align={align}
            ref={ref}
            sideOffset={4}
            aria-label={menuLabel}
          >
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
  )
}
