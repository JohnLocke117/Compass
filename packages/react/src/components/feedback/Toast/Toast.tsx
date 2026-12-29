"use client"
import * as T from "@radix-ui/react-toast"
import { createPortal } from "react-dom"
import { useState, useEffect, type ComponentPropsWithRef, type ReactNode } from "react"
import { CompassScope } from "../../../theme/Compass"
import { IconButton } from "../../actions/IconButton"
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
      {children}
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
export type ToastProps = Omit<
  ComponentPropsWithRef<"li">,
  "dangerouslySetInnerHTML" | "type" | "role" | "onPause"
> & {
  heading: string
  tone?: FeedbackTone
  open?: boolean
  defaultOpen?: boolean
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
  priority = "background",
  dismissLabel = "Dismiss",
  ...props
}: ToastProps) {
  return (
    <T.Root
      {...props}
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
        <IconButton
          size="sm"
          aria-label={dismissLabel}
          icon={
            <svg viewBox="0 0 16 16">
              <path d="M3 3l10 10M13 3 3 13" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          }
        />
      </T.Close>
    </T.Root>
  )
}
