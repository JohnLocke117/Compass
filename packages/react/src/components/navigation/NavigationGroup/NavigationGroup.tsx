"use client"
import {
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type ComponentPropsWithRef,
  type ReactElement,
  type ReactNode,
} from "react"
import s from "./NavigationGroup.module.css"
import type { Ownership } from "../../ownership"
export type NavigationGroupProps = Ownership<"open", boolean> &
  Omit<
    ComponentPropsWithRef<"button">,
    "type" | "aria-expanded" | "aria-controls" | "dangerouslySetInnerHTML"
  > & {
    label: string
    icon?: ReactElement
    children: ReactNode
    onOpenChange?: (open: boolean) => void
  }
export function NavigationGroup({
  label,
  icon,
  children,
  open,
  defaultOpen = false,
  onOpenChange,
  onClick,
  className,
  ...props
}: NavigationGroupProps) {
  const id = useId(),
    [local, set] = useState(defaultOpen),
    expanded = open ?? local
  const panel = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    const el = panel.current
    if (
      !expanded &&
      el?.contains(el.ownerDocument.activeElement) &&
      el.previousElementSibling instanceof HTMLButtonElement
    )
      el.previousElementSibling.focus()
  }, [expanded])
  return (
    <>
      <button
        {...props}
        type="button"
        aria-expanded={expanded}
        aria-controls={id}
        className={[s.root, className].filter(Boolean).join(" ")}
        onClick={(e) => {
          onClick?.(e)
          if (e.defaultPrevented) return
          if (open === undefined) set(!expanded)
          onOpenChange?.(!expanded)
        }}
      >
        {icon && (
          <span aria-hidden className={s.icon}>
            {icon}
          </span>
        )}
        {label}
        <svg aria-hidden className={s.arrow} viewBox="0 0 20 20">
          <path d="m5 8 5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </button>
      <div ref={panel} id={id} hidden={!expanded} className={s.panel}>
        {children}
      </div>
    </>
  )
}
