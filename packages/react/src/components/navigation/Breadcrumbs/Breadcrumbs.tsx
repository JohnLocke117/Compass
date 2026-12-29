"use client"
import type { ComponentPropsWithRef } from "react"
import { Popover } from "../../surfaces/Popover"
import s from "./Breadcrumbs.module.css"
export interface Breadcrumb {
  label: string
  href: string
}
export type BreadcrumbsProps = Omit<
  ComponentPropsWithRef<"nav">,
  "children" | "dangerouslySetInnerHTML"
> & {
  ancestors: readonly Breadcrumb[]
  current: string
  collapse?: boolean
  overflowLabel?: string
}
export function Breadcrumbs({
  ancestors,
  current,
  collapse,
  overflowLabel = "Show ancestors",
  "aria-label": label = "Breadcrumb",
  ...props
}: BreadcrumbsProps) {
  const hidden = collapse ? ancestors.slice(0, -1) : []
  const link = (item: Breadcrumb) => (
    <a className={s.item} href={item.href}>
      {item.label}
    </a>
  )
  return (
    <nav {...props} aria-label={label}>
      <ol className={s.list}>
        {hidden.length > 0 && (
          <li>
            <Popover.Root>
              <Popover.Trigger>
                <button className={s.item} type="button" aria-label={overflowLabel}>
                  …
                </button>
              </Popover.Trigger>
              <Popover.Content
                heading={overflowLabel}
                layout="options"
                onFocus={(event) => {
                  if (event.target === event.currentTarget)
                    event.currentTarget.querySelector("a")?.focus()
                }}
              >
                {hidden.map((item) => (
                  <Popover.Close key={item.href}>{link(item)}</Popover.Close>
                ))}
              </Popover.Content>
            </Popover.Root>
          </li>
        )}
        {ancestors.slice(hidden.length).map((item) => (
          <li key={item.href}>{link(item)}</li>
        ))}
        <li aria-current="page">{current}</li>
      </ol>
    </nav>
  )
}
