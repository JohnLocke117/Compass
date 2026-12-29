"use client"
import type { ReactElement, ComponentPropsWithRef } from "react"
import * as T from "@radix-ui/react-tooltip"
import { CompassScope } from "../../../theme/Compass"
import s from "./Tooltip.module.css"
import type { Ownership } from "../../ownership"
export type TooltipProps = Ownership<"open", boolean> &
  Omit<ComponentPropsWithRef<"div">, "children" | "role" | "dangerouslySetInnerHTML"> & {
    children: ReactElement
    label: string
    side?: "top" | "right" | "bottom" | "left"
    delay?: number
    onOpenChange?: (open: boolean) => void
  }
export function Tooltip({
  label,
  children,
  side = "top",
  className,
  delay,
  open,
  defaultOpen,
  onOpenChange,
  ...props
}: TooltipProps) {
  return (
    <T.Provider delayDuration={delay}>
      <T.Root open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
        <T.Trigger asChild>{children}</T.Trigger>
        <T.Portal>
          <CompassScope>
            <T.Content
              {...props}
              side={side}
              collisionPadding={16}
              sideOffset={4}
              className={[s.hint, className].filter(Boolean).join(" ")}
            >
              {label}
              <T.Arrow className={s.arrow} width={12} height={6} />
            </T.Content>
          </CompassScope>
        </T.Portal>
      </T.Root>
    </T.Provider>
  )
}
