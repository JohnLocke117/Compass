"use client"
import * as Menu from "@radix-ui/react-dropdown-menu"
import { Fragment, useState, type ReactElement, type Ref } from "react"
import { CompassScope } from "../../../theme/Compass"
import type { Ownership } from "../../ownership"
import styles from "./DropdownMenu.module.css"
export interface DropdownMenuCommand {
  icon?: ReactElement
  intent?: "default" | "destructive"
  separatorBefore?: boolean
  id: string
  label: string
  disabled?: boolean
  onSelect: () => void
}

export type DropdownMenuProps = Ownership<"open", boolean> & {
  trigger: ReactElement
  menuLabel: string
  heading?: string
  commands: readonly DropdownMenuCommand[]
  disabled?: boolean
  side?: "top" | "bottom" | "left" | "right"
  align?: "start" | "center" | "end"
  onOpenChange?: (open: boolean) => void
  ref?: Ref<HTMLDivElement>
  className?: string
}
export function DropdownMenu({
  trigger,
  menuLabel,
  heading,
  commands,
  disabled,
  side = "bottom",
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
            side={side}
            ref={ref}
            sideOffset={4}
            aria-label={menuLabel}
          >
            {heading && (
              <>
                <Menu.Label className={styles.heading}>{heading}</Menu.Label>
                <Menu.Separator className={styles.separator} />
              </>
            )}
            {commands.map((command, index) => (
              <Fragment key={command.id}>
                {index > 0 && command.separatorBefore && (
                  <Menu.Separator className={styles.separator} />
                )}
                <Menu.Item
                  className={styles.item}
                  data-intent={command.intent}
                  textValue={command.label}
                  disabled={!!command.disabled}
                  onSelect={command.onSelect}
                >
                  {command.icon && (
                    <span aria-hidden="true" className={styles.icon}>
                      {command.icon}
                    </span>
                  )}
                  {command.label}
                </Menu.Item>
              </Fragment>
            ))}
          </Menu.Content>
        </CompassScope>
      </Menu.Portal>
    </Menu.Root>
  )
}
