"use client"
import type { ComponentPropsWithRef, ReactElement } from "react"
import { Tooltip } from "../../surfaces/Tooltip"
import s from "./NavigationItem.module.css"
export type NavigationItemProps = Omit<
  ComponentPropsWithRef<"a">,
  "children" | "aria-current" | "dangerouslySetInnerHTML" | "href"
> & { label: string } & (
    | { disabled: true; href?: never; current?: never }
    | { href: string; current?: boolean; disabled?: false }
  ) &
  (
    | { layout?: "standard"; size?: "sm" | "md" | "lg"; icon: ReactElement; count?: never }
    | { layout: "count"; icon: ReactElement; count: number; size?: never }
    | { layout: "history"; icon?: never; count?: never; size?: never }
    | { layout: "rail"; icon: ReactElement; count?: never; size?: never }
  )
export function NavigationItem({
  label,
  layout = "standard",
  size,
  icon,
  count,
  current,
  disabled,
  className,
  ...props
}: NavigationItemProps) {
  const rail = layout === "rail",
    history = layout === "history"
  const link = (
    <a
      {...props}
      href={disabled ? undefined : props.href}
      role={disabled ? "link" : props.role}
      aria-disabled={disabled || undefined}
      tabIndex={disabled ? -1 : props.tabIndex}
      onClick={disabled ? undefined : props.onClick}
      aria-current={current ? "page" : undefined}
      aria-label={rail ? label : props["aria-label"]}
      className={[s.root, s[history ? "sm" : (size ?? "md")], s[layout], className]
        .filter(Boolean)
        .join(" ")}
    >
      {icon && (
        <span aria-hidden className={s.icon}>
          {icon}
        </span>
      )}
      {!rail && <span className={s.label}>{label}</span>}
      {count !== undefined && <span className={s.count}>{count}</span>}
    </a>
  )
  return (rail || history) && !disabled ? <Tooltip label={label}>{link}</Tooltip> : link
}
