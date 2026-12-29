"use client"
import {
  useId,
  useState,
  useLayoutEffect,
  useRef,
  type ComponentPropsWithRef,
  type ReactNode,
} from "react"
import type { Ownership } from "../../ownership"
import s from "./Disclosure.module.css"
export type DisclosureProps = Ownership<"open", boolean> &
  Omit<
    ComponentPropsWithRef<"button">,
    "type" | "aria-expanded" | "aria-controls" | "dangerouslySetInnerHTML"
  > & {
    label: string
    children: ReactNode
    onOpenChange?: (open: boolean) => void
  }
export function Disclosure({
  label,
  children,
  open,
  defaultOpen = false,
  onOpenChange,
  onClick,
  className,
  ...props
}: DisclosureProps) {
  const id = useId()
  const [local, setLocal] = useState(defaultOpen)
  const expanded = open ?? local
  const panel = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    const node = panel.current
    if (
      !expanded &&
      node?.contains(node.ownerDocument.activeElement) &&
      node.previousElementSibling instanceof HTMLButtonElement
    )
      node.previousElementSibling.focus()
  }, [expanded])
  return (
    <div className={s.root}>
      <button
        {...props}
        type="button"
        className={[s.trigger, className].filter(Boolean).join(" ")}
        aria-expanded={expanded}
        aria-controls={id}
        onClick={(e) => {
          onClick?.(e)
          if (e.defaultPrevented) return
          if (open === undefined) setLocal(!expanded)
          onOpenChange?.(!expanded)
        }}
      >
        {label}
        <svg aria-hidden="true" viewBox="0 0 20 20">
          <path d="m5 8 5 5 5-5" stroke="currentColor" strokeWidth="1.5" fill="none" />
        </svg>
      </button>
      <div className={s.panel} ref={panel} hidden={!expanded} id={id}>
        {children}
      </div>
    </div>
  )
}
