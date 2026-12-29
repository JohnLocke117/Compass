"use client"
import {
  useId,
  useState,
  type ComponentPropsWithRef,
  type ReactElement,
  type ReactNode,
} from "react"
import type { ButtonSize } from "../Button"
import styles from "./ButtonGroup.module.css"

export interface ButtonGroupOption {
  value: string
  label: string
  icon?: ReactElement
  disabled?: boolean
}
type Selection = {
  options: readonly ButtonGroupOption[]
  size?: ButtonSize
  disabled?: boolean
  children?: never
}
type Layout = "compact" | "separated" | "joined"
export type ButtonGroupProps = Omit<
  ComponentPropsWithRef<"div">,
  "children" | "dangerouslySetInnerHTML" | "defaultValue" | "role"
> &
  ({ "aria-label": string } | { "aria-labelledby": string }) &
  (
    | { type?: "actions"; layout?: Exclude<Layout, "joined">; children: ReactNode }
    | (Selection &
        (
          | {
              type: "single"
              name?: string
              layout?: Layout
              value?: string
              defaultValue?: string
              onValueChange?: (value: string) => void
            }
          | {
              type: "multiple"
              name?: never
              layout?: "compact"
              value?: readonly string[]
              defaultValue?: readonly string[]
              onValueChange?: (value: string[]) => void
            }
        ))
  )

export function ButtonGroup(props: ButtonGroupProps) {
  const id = useId()
  const [selected, setSelected] = useState<readonly string[]>(
    props.type === "multiple" ? (props.defaultValue ?? []) : [],
  )
  const classes = [
    styles.group,
    styles[props.layout ?? (props.type === "single" ? "joined" : "compact")],
    props.className,
  ]
    .filter(Boolean)
    .join(" ")
  if (props.type !== "multiple" && props.type !== "single") {
    const { type, layout, ...attrs } = props
    return (
      <div {...attrs} role="group" data-behaviour={type} data-layout={layout} className={classes} />
    )
  }
  const {
    type,
    options,
    size = "md",
    disabled,
    layout,
    name = id,
    value,
    defaultValue,
    onValueChange,
    ...attrs
  } = props
  const multiple = type === "multiple" ? (value ?? selected) : []

  return (
    <div
      {...attrs}
      role={type === "single" ? "radiogroup" : "group"}
      className={classes}
      data-size={size}
      data-layout={layout}
    >
      {options.map((option) => {
        const content = (
          <>
            {option.icon ? (
              <span aria-hidden="true">{option.icon}</span>
            ) : (
              <>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  fill="none"
                  strokeWidth="1.75"
                >
                  <path d="m4 12 5 5L20 6" />
                </svg>
                {option.label}
              </>
            )}
          </>
        )
        const common = {
          className: styles.option,
          "aria-label": option.icon ? option.label : undefined,
        }
        const off = disabled || option.disabled
        if (type === "single")
          return (
            <label key={option.value} className={styles.option}>
              <input
                type="radio"
                name={name}
                aria-label={common["aria-label"]}
                disabled={off}
                value={option.value}
                checked={value === undefined ? undefined : value === option.value}
                defaultChecked={value === undefined ? defaultValue === option.value : undefined}
                onChange={() => onValueChange?.(option.value)}
              />
              {content}
            </label>
          )
        const active = multiple.includes(option.value)
        return (
          <button
            {...common}
            key={option.value}
            type="button"
            disabled={off}
            aria-pressed={active}
            onClick={() => {
              const next = active
                ? multiple.filter((v) => v !== option.value)
                : [...multiple, option.value]
              if (value === undefined) setSelected(next)
              onValueChange?.(next)
            }}
          >
            {content}
          </button>
        )
      })}
    </div>
  )
}
