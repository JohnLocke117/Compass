"use client"
import * as D from "@radix-ui/react-dialog"
import {
  useImperativeHandle,
  useState,
  type ComponentPropsWithRef,
  type ReactElement,
  type ReactNode,
  type RefObject,
} from "react"
import { CompassScope } from "../../theme/Compass"
import { useInertBackground } from "../useInertBackground"
import { useModalNotifications } from "../feedback/NotificationQueue"
import { Dismiss } from "../Dismiss"
import s from "./Modal.module.css"

import type { Ownership } from "../ownership"
export type ModalProps = Ownership<"open", boolean> & ModalOptions
interface ModalOptions {
  children: ReactNode
  onOpenChange?: (open: boolean) => void
}
export function Root(props: ModalProps) {
  return <D.Root {...props} modal />
}
export function Trigger({ children }: { children: ReactElement }) {
  return <D.Trigger asChild>{children}</D.Trigger>
}
export function Close({ children }: { children: ReactElement }) {
  return <D.Close asChild>{children}</D.Close>
}
export type PanelProps = Omit<
  ComponentPropsWithRef<"div">,
  "role" | "aria-labelledby" | "aria-describedby" | "dangerouslySetInnerHTML"
> & {
  heading: string
  description?: string
  dismissLabel?: string
  footer?: ReactNode
  initialFocusRef?: RefObject<HTMLElement | null>
  onEscapeKeyDown?: (event: KeyboardEvent) => void
}
type FrameProps = PanelProps & {
  placement: "center" | "left" | "right" | "bottom"
  confirmation?: boolean
}
function Frame({
  placement,
  confirmation,
  heading,
  description,
  footer,
  initialFocusRef,
  dismissLabel,
  children,
  className,
  ref,
  ...props
}: FrameProps) {
  const [node, setNode] = useState<HTMLDivElement | null>(null)
  useImperativeHandle(ref, () => node!, [node])
  useInertBackground(node)
  useModalNotifications()
  return (
    <D.Content
      {...props}
      ref={setNode}
      {...(!description ? { "aria-describedby": undefined } : {})}
      onOpenAutoFocus={(event) => {
        const target = initialFocusRef?.current
        if (
          target &&
          event.currentTarget instanceof HTMLElement &&
          event.currentTarget.contains(target)
        ) {
          target.focus()
          if (target.ownerDocument.activeElement === target) event.preventDefault()
        }
      }}
      onPointerDownOutside={(event) => {
        if (confirmation) event.preventDefault()
      }}
      className={[s.panel, s[placement], className].filter(Boolean).join(" ")}
    >
      <header className={s.header}>
        <D.Title className={s.title}>{heading}</D.Title>
        {!confirmation && (
          <D.Close asChild>
            <Dismiss label={dismissLabel ?? "Close"} />
          </D.Close>
        )}
      </header>
      <div className={s.body}>
        {description && <D.Description className={s.description}>{description}</D.Description>}
        {children}
      </div>
      {footer != null && <footer className={s.footer}>{footer}</footer>}
    </D.Content>
  )
}
export function Modal(props: FrameProps) {
  return (
    <D.Portal>
      <CompassScope>
        <D.Overlay className={s.backdrop} />
        <Frame {...props} />
      </CompassScope>
    </D.Portal>
  )
}
