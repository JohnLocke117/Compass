"use client"
import * as P from "@radix-ui/react-popover"
import { useId, type ComponentPropsWithRef, type ReactElement, type ReactNode } from "react"
import { CompassScope } from "../../../theme/Compass"
import { Dismiss } from "../../Dismiss"
import s from "./Popover.module.css"
import type { Ownership } from "../../ownership"
export type PopoverProps = Ownership<"open", boolean> & PopoverOptions
interface PopoverOptions {
  children: ReactNode
  onOpenChange?: (open: boolean) => void
}
function Root(props: PopoverProps) {
  return <P.Root {...props} modal={false} />
}
function Trigger({ children }: { children: ReactElement }) {
  return <P.Trigger asChild>{children}</P.Trigger>
}
function Close({ children }: { children: ReactElement }) {
  return <P.Close asChild>{children}</P.Close>
}
export type PopoverContentProps = Omit<
  ComponentPropsWithRef<"div">,
  "role" | "aria-labelledby" | "dangerouslySetInnerHTML"
> & {
  heading: string
  layout?: "details" | "options" | "commands"
  side?: "top" | "right" | "bottom" | "left"
  align?: "start" | "center" | "end"
  dismissLabel?: string
  onEscapeKeyDown?: (event: KeyboardEvent) => void
}
function Content({
  heading,
  layout = "details",
  dismissLabel = "Close",
  align = "end",
  children,
  className,
  ...props
}: PopoverContentProps) {
  const titleId = useId()
  return (
    <P.Portal>
      <CompassScope>
        <P.Content
          {...props}
          align={align}
          sideOffset={8}
          collisionPadding={16}
          aria-labelledby={titleId}
          className={[s.panel, s[layout], className].filter(Boolean).join(" ")}
        >
          {layout === "details" ? (
            <header className={s.header}>
              <h2 className={s.title} id={titleId}>
                {heading}
              </h2>
              <P.Close asChild>
                <Dismiss label={dismissLabel} />
              </P.Close>
            </header>
          ) : (
            <span id={titleId} hidden>
              {heading}
            </span>
          )}
          {children}
        </P.Content>
      </CompassScope>
    </P.Portal>
  )
}
export const Popover = { Root, Trigger, Content, Close }
