"use client"
import {
  useState,
  useRef,
  useImperativeHandle,
  useLayoutEffect,
  useEffect,
  type ComponentPropsWithRef,
} from "react"

import * as Primitive from "@radix-ui/react-select"
import { CompassScope } from "../../../theme/Compass"
import { FieldFrame, useField, type FieldOptions } from "../../inputs/Field"
import { Chevron, OptionMark, type SelectionOption } from "../Options"
import styles from "./Select.module.css"
import list from "../Options.module.css"

export interface SelectProps
  extends
    Omit<
      ComponentPropsWithRef<"button">,
      "children" | "type" | "value" | "defaultValue" | "role" | "onChange"
    >,
    FieldOptions {
  options: readonly SelectionOption[]
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  required?: boolean
  placeholder?: string
}
export function Select({
  options,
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
  // Radix hides siblings from the accessibility tree while trapping focus.
  // Restore interactivity before its close handler returns focus to the trigger.
  useLayoutEffect(() => {
    if (open && content?.isConnected) {
      const background = Array.from(content.ownerDocument.body.children).filter(
        (node): node is HTMLElement =>
          node instanceof HTMLElement &&
          !node.inert &&
          !node.contains(content) &&
          !node.matches("[aria-live], [role=status], [role=alert], script, style"),
      )
      for (const node of background) node.inert = true
      return () => {
        for (const node of background) node.inert = false
      }
    }
  }, [open, content])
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
    <FieldFrame {...frame}>
      <Primitive.Root
        {...(name ? { name } : {})}
        {...(form ? { form } : {})}
        disabled={disabled}
        required={required}
        value={current}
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
          form={form}
          className={[styles.trigger, className].filter(Boolean).join(" ")}
        >
          <span className={list.label}>{selected?.label ?? placeholder}</span>
          <Chevron open={open} />
        </Primitive.Trigger>
        <Primitive.Portal>
          <CompassScope>
            <Primitive.Content
              ref={setContent}
              position="popper"
              className={[list.list, styles.panel].join(" ")}
              data-size={frame.size}
              aria-label={typeof props.label === "string" ? props.label : "Options"}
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
                    <OptionMark selected={current === option.value} />
                    <Primitive.ItemText>{option.label}</Primitive.ItemText>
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
