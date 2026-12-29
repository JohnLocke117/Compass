"use client"
import type { Ownership } from "../../ownership"
import { NotificationQueue, useNotification } from "../NotificationQueue"
import * as T from "@radix-ui/react-toast"
import { createPortal } from "react-dom"
import { useState, useEffect, type ComponentPropsWithRef, type ReactNode } from "react"
import { CompassScope, useCompass } from "../../../theme/Compass"
import { Dismiss } from "../../Dismiss"
import { Mark, type FeedbackTone } from "../Notice"
import shared from "../Notice.module.css"
import s from "./Toast.module.css"
export interface ToastProviderProps {
  children: ReactNode
  duration?: number
  label?: string
  viewportLabel?: string
}
export function ToastProvider({ children, viewportLabel, ...props }: ToastProviderProps) {
  const [host, setHost] = useState<HTMLElement | null>(null)
  useEffect(() => setHost(document.body), [])
  return (
    <T.Provider {...props}>
      <NotificationQueue>{children}</NotificationQueue>
      {host &&
        createPortal(
          <CompassScope>
            <T.Viewport className={s.viewport} label={viewportLabel} />
          </CompassScope>,
          host,
        )}
    </T.Provider>
  )
}
export type ToastProps = Ownership<"open", boolean> &
  Omit<ComponentPropsWithRef<"li">, "dangerouslySetInnerHTML" | "type" | "role" | "onPause"> & {
    heading: string
    tone?: FeedbackTone
    onOpenChange?: (open: boolean) => void
    duration?: number
    priority?: "foreground" | "background"
    dismissLabel?: string
    action?: { label: string; altText: string; onClick: () => void }
  }
export function Toast({
  tone = "neutral",
  heading,
  action,
  children,
  className,
  open,
  defaultOpen = true,
  onOpenChange,
  priority = "background",
  dismissLabel = "Dismiss",
  ...props
}: ToastProps) {
  const [local, setLocal] = useState(defaultOpen)
  const { mode, resolvedMode } = useCompass()
  const visible = useNotification(open ?? local)
  if (!visible) return null
  return (
    <T.Root
      open
      onOpenChange={(next) => {
        if (open === undefined) setLocal(next)
        onOpenChange?.(next)
      }}
      {...props}
      data-compass-mode={resolvedMode}
      data-compass-preference={mode}
      type={priority}
      className={[shared.notice, shared[tone], s.root, className].filter(Boolean).join(" ")}
    >
      <Mark tone={tone} />
      <div className={shared.content}>
        <T.Title>{heading}</T.Title>
        {children != null && <T.Description className={shared.detail}>{children}</T.Description>}
        {action && (
          <div className={shared.actions}>
            <T.Action altText={action.altText} className={s.action} onClick={action.onClick}>
              {action.label}
            </T.Action>
          </div>
        )}
      </div>
      <T.Close asChild>
        <Dismiss label={dismissLabel} />
      </T.Close>
    </T.Root>
  )
}
