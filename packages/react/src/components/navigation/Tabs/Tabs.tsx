"use client"
import type { Ownership } from "../../ownership"
import * as T from "@radix-ui/react-tabs"
import { useEffect, useRef, useState, type ComponentPropsWithRef, type ReactNode } from "react"
import { Button } from "../../actions/Button"
import { Popover } from "../../surfaces/Popover"
import s from "./Tabs.module.css"
export interface TabItem {
  value: string
  label: string
  panel: ReactNode
  disabled?: boolean
}
export type TabsProps = Ownership<"value", string> &
  Omit<
    ComponentPropsWithRef<"div">,
    "children" | "defaultValue" | "dangerouslySetInnerHTML" | "dir"
  > & {
    label: string
    overflowLabel?: string
    items: readonly TabItem[]
    onValueChange?: (value: string) => void
    activationMode?: "automatic" | "manual"
    dir?: "ltr" | "rtl"
  }
export function Tabs({
  label,
  items,
  overflowLabel = "More",
  value,
  defaultValue,
  onValueChange,
  activationMode = "manual",
  ...props
}: TabsProps) {
  const [local, set] = useState(defaultValue),
    list = useRef<HTMLDivElement>(null)
  const enabled = items.filter((i) => !i.disabled)
  const active = value ?? (enabled.some((i) => i.value === local) ? local : enabled[0]?.value) ?? ""
  const [overflow, setOverflow] = useState(false)
  function select(next: string) {
    if (next === active) return
    if (value === undefined) set(next)
    onValueChange?.(next)
  }
  useEffect(() => {
    const strip = list.current
    const bar = strip?.parentElement
    if (!strip || !bar) return
    function update() {
      if (!strip || !bar) return
      // Compare against the entire bar so More never causes its own overflow.
      setOverflow(strip.scrollWidth > bar.clientWidth)
      const tab = strip.querySelector<HTMLElement>('[aria-selected="true"]')
      if (!tab || strip.scrollWidth <= strip.clientWidth) return
      const bounds = strip.getBoundingClientRect(),
        target = tab.getBoundingClientRect()
      const margin = parseFloat(getComputedStyle(strip).paddingInlineStart)
      if (target.left < bounds.left + margin) strip.scrollLeft += target.left - bounds.left - margin
      else if (target.right > bounds.right - margin)
        strip.scrollLeft += target.right - bounds.right + margin
    }
    update()
    if (typeof ResizeObserver === "undefined") return
    const observer = new ResizeObserver(update)
    observer.observe(bar)
    observer.observe(strip)
    for (const child of strip.children) observer.observe(child)
    return () => observer.disconnect()
  }, [active, items])
  return (
    <T.Root {...props} activationMode={activationMode} value={active} onValueChange={select}>
      <div className={s.bar}>
        <T.List ref={list} aria-label={label} className={s.list}>
          {items.map((i) => (
            <T.Trigger key={i.value} value={i.value} disabled={!!i.disabled} className={s.item}>
              {i.label}
            </T.Trigger>
          ))}
        </T.List>
        {overflow && (
          <Popover.Root>
            <Popover.Trigger>
              <Button appearance="quiet" className={s.more}>
                {overflowLabel}
              </Button>
            </Popover.Trigger>
            <Popover.Content layout="commands" heading={overflowLabel}>
              {items.map((item) => (
                <Popover.Close key={item.value}>
                  <Button
                    appearance="quiet"
                    disabled={!!item.disabled}
                    aria-pressed={item.value === active}
                    onClick={() => select(item.value)}
                  >
                    {item.label}
                  </Button>
                </Popover.Close>
              ))}
            </Popover.Content>
          </Popover.Root>
        )}
      </div>
      {items.map((i) => (
        <T.Content key={i.value} value={i.value} className={s.panel}>
          {i.panel}
        </T.Content>
      ))}
    </T.Root>
  )
}
