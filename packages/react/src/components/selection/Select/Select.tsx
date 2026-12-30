"use client"
import { useInertBackground } from "../../useInertBackground"

import {
  useState,
  useRef,
  useImperativeHandle,
  useEffect,
  type ReactElement,
  type CSSProperties,
  type ComponentPropsWithRef,
} from "react"

import * as Primitive from "@radix-ui/react-select"
import { CompassScope } from "../../../theme/Compass"
import { FieldFrame, useField, type FieldOptions } from "../../inputs/Field"
import { Chevron, OptionMark, optionOffset, type SelectionOption } from "../Options"
import styles from "./Select.module.css"
import list from "../Options.module.css"

import type { Ownership } from "../../ownership"
export type SelectProps = Ownership<"value", string> & SelectOptions
interface SelectOptions
  extends
    Omit<
      ComponentPropsWithRef<"button">,
      | "children"
      | "dangerouslySetInnerHTML"
      | "type"
      | "value"
      | "defaultValue"
      | "role"
      | "onChange"
    >,
    FieldOptions {
  appearance?: "default" | "quiet"
  hideLabel?: boolean
  leadingIcon?: ReactElement
  side?: "top" | "bottom"
  align?: "start" | "center" | "end"
  panelWidth?: CSSProperties["width"]
  options: readonly SelectionOption[]
  onValueChange?: (value: string) => void
  required?: boolean
  placeholder?: string
}
export function Select({
  options,
  appearance,
  hideLabel,
  leadingIcon,
  side,
  align,
  panelWidth,
  value,
  defaultValue = "",
  onValueChange,
  ref,
  placeholder = "Select…",
  className,
  name,
  form,
  disabled = false,
  required = false,
  ...props
}: SelectProps) {
  const { frame, control } = useField({ ...props, required })
  const [local, setLocal] = useState(defaultValue)
  const [open, setOpen] = useState(false)
  const [content, setContent] = useState<HTMLDivElement | null>(null)
  if (disabled && open) setOpen(false)
  useInertBackground(open ? content : null)
  const trigger = useRef<HTMLButtonElement>(null)
  useImperativeHandle(ref, () => trigger.current!, [])
  useEffect(() => {
    const owner = trigger.current?.form
    if (!owner || value !== undefined) return
    const reset = (e: Event) =>
      queueMicrotask(() => {
        if (!e.defaultPrevented) setLocal(defaultValue)
      })
    owner.addEventListener("reset", reset)
    return () => owner.removeEventListener("reset", reset)
  }, [form, value, defaultValue])
  const current = value ?? local
  const selected = options.find((option) => option.value === current)
  return (
    <FieldFrame {...frame} hideLabel={!!hideLabel} plain={appearance === "quiet"}>
      <Primitive.Root
        {...(name ? { name } : {})}
        {...(form ? { form } : {})}
        disabled={disabled}
        required={required}
        value={selected?.value ?? ""}
        onValueChange={(next) => {
          if (value === undefined) setLocal(next)
          onValueChange?.(next)
        }}
        open={open}
        onOpenChange={setOpen}
      >
        <Primitive.Trigger
          {...control}
          ref={trigger}
          data-appearance={appearance}
          form={form}
          className={[styles.trigger, className].filter(Boolean).join(" ")}
        >
          {leadingIcon && (
            <span aria-hidden="true" className={styles.icon}>
              {leadingIcon}
            </span>
          )}
          <span className={list.label}>{selected?.label ?? placeholder}</span>
          <Chevron open={open} />
        </Primitive.Trigger>
        {/* Mount a fresh layer above the parent modal. Radix keeps closed items
          mounted for form options, so their old host can already be inert. */}
        <Primitive.Portal key={open ? "active" : "options"}>
          <CompassScope>
            <Primitive.Content
              ref={setContent}
              position="popper"
              side={side}
              align={align}
              style={{ width: panelWidth }}
              data-appearance={appearance}
              sideOffset={appearance === "quiet" ? 8 : optionOffset}
              className={[list.list, styles.panel].join(" ")}
              data-size={frame.size}
              aria-labelledby={control.id + "-label"}
            >
              <Primitive.Viewport>
                {options.map((option) => (
                  <Primitive.Item
                    className={list.option}
                    key={option.value}
                    value={option.value}
                    disabled={!!option.disabled}
                    title={option.label}
                  >
                    <Primitive.ItemText>{option.label}</Primitive.ItemText>
                    <OptionMark selected={current === option.value} />
                  </Primitive.Item>
                ))}
              </Primitive.Viewport>
            </Primitive.Content>
          </CompassScope>
        </Primitive.Portal>
      </Primitive.Root>
    </FieldFrame>
  )
}
