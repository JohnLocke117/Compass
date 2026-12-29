"use client"
import {
  useEffect,
  useLayoutEffect,
  useId,
  useImperativeHandle,
  useRef,
  useState,
  type ComponentPropsWithRef,
} from "react"
import { DismissableLayer } from "@radix-ui/react-dismissable-layer"
import { createPortal } from "react-dom"
import { useFloating, autoUpdate, flip, offset, shift, size } from "@floating-ui/react-dom"
import { CompassScope } from "../../../theme/Compass"
import { FieldFrame, useField, type FieldOptions } from "../../inputs/Field"
import { IconButton } from "../../actions/IconButton"
import { Chevron, OptionMark, optionOffset, type SelectionOption } from "../Options"
import list from "../Options.module.css"
import styles from "./Combobox.module.css"

import type { Ownership } from "../../ownership"
export type ComboboxProps = Ownership<"value", string> & ComboboxOptions
interface ComboboxOptions
  extends
    Omit<
      ComponentPropsWithRef<"input">,
      | "type"
      | "size"
      | "children"
      | "dangerouslySetInnerHTML"
      | "value"
      | "defaultValue"
      | "role"
      | "list"
      | "readOnly"
    >,
    FieldOptions {
  options: readonly SelectionOption[]
  onValueChange?: (value: string) => void
  requiredMessage?: string
  emptyMessage?: string
  clearLabel?: string
}

export function Combobox({
  options,
  value,
  defaultValue = "",
  onValueChange,
  requiredMessage = "Choose an option.",
  emptyMessage = "No matching options",
  clearLabel = "Clear selection",
  ref,
  name,
  onChange,
  onKeyDown,
  onBlur,
  onClick,
  autoComplete = "off",
  ...props
}: ComboboxProps) {
  const { frame, control } = useField(props)
  const listId = useId()
  const input = useRef<HTMLInputElement>(null)
  const [local, setLocal] = useState(defaultValue)
  const [query, setQuery] = useState<string | null>(null)
  const [highlight, setHighlight] = useState<string | null>(null)
  const [expanded, setExpanded] = useState(false)
  const current = value ?? local
  const selected = options.find((option) => option.value === current)
  // Native required checks the search text. Only a resolved option can satisfy the field.
  useLayoutEffect(() => {
    input.current?.setCustomValidity(
      props.required && !selected ? requiredMessage || "Choose an option." : "",
    )
  }, [props.required, selected, requiredMessage])
  const shown =
    query === null
      ? options
      : options.filter((option) =>
          option.label.toLocaleLowerCase().includes(query.toLocaleLowerCase()),
        )
  const enabled = shown.filter((option) => !option.disabled)
  // Disabling an editing field discards transient input, even if blur never fires.
  if (props.disabled && expanded) close()
  const open = expanded && !props.disabled
  const active = open ? enabled.find((option) => option.value === highlight) : undefined
  const activeId = active ? listId + "-" + shown.indexOf(active) : undefined
  const { refs, floatingStyles } = useFloating({
    open,
    placement: "bottom-start",
    whileElementsMounted: autoUpdate,
    middleware: [
      offset(optionOffset),
      flip(),
      shift(),
      size({
        apply({ rects, availableHeight, elements }) {
          elements.floating.style.width = rects.reference.width + "px"
          elements.floating.style.setProperty("--_available", Math.max(0, availableHeight) + "px")
        },
      }),
    ],
  })
  useImperativeHandle(ref, () => input.current!, [])
  useEffect(() => {
    const owner = input.current?.form
    if (!owner) return
    const reset = (e: Event) =>
      queueMicrotask(() => {
        if (e.defaultPrevented) return
        if (value === undefined) setLocal(defaultValue)
        setExpanded(false)
        setQuery(null)
        setHighlight(null)
      })
    owner.addEventListener("reset", reset)
    return () => owner.removeEventListener("reset", reset)
  }, [props.form, defaultValue, value])
  useEffect(() => {
    if (activeId)
      input.current?.ownerDocument.getElementById(activeId)?.scrollIntoView?.({ block: "nearest" })
  }, [activeId])
  function close() {
    setExpanded(false)
    setQuery(null)
    setHighlight(null)
  }
  function choose(next: string) {
    close()
    if (value === undefined) setLocal(next)
    if (current !== next) onValueChange?.(next)
    input.current?.focus()
  }
  function show() {
    setExpanded(true)
    setHighlight(selected?.value ?? null)
    input.current?.select()
  }
  const portal = open ? input.current?.ownerDocument.body : null
  return (
    <FieldFrame {...frame}>
      <div className={styles.combo} ref={refs.setReference}>
        <input
          {...control}
          ref={input}
          aria-required={props.required}
          required={!!props.required && !selected}
          autoComplete={autoComplete}
          type="text"
          role="combobox"
          aria-expanded={open}
          aria-autocomplete="list"
          aria-controls={open ? listId : undefined}
          aria-activedescendant={activeId}
          value={query ?? selected?.label ?? ""}
          onBlur={(event) => {
            onBlur?.(event)
            close()
          }}
          onClick={(event) => {
            onClick?.(event)
            if (!event.defaultPrevented && !open) show()
          }}
          onChange={(event) => {
            onChange?.(event)
            if (event.defaultPrevented) return
            const next = event.currentTarget.value
            setQuery(next)
            setExpanded(true)
            setHighlight(null)
          }}
          onKeyDown={(event) => {
            onKeyDown?.(event)
            if (event.defaultPrevented || event.nativeEvent.isComposing) return
            if (event.key === "ArrowDown" || event.key === "ArrowUp") {
              event.preventDefault()
              if (!open) {
                show()
                if (selected && !selected.disabled) return
              }
              const index = enabled.findIndex((option) => option === active)
              const next =
                event.key === "ArrowDown"
                  ? Math.min(index + 1, enabled.length - 1)
                  : index < 0
                    ? enabled.length - 1
                    : Math.max(0, index - 1)
              setHighlight(enabled[next]?.value ?? null)
            } else if (open && event.key === "Enter") {
              event.preventDefault()
              if (active) choose(active.value)
            } else if (open && event.key === "Escape") {
              event.preventDefault()
              event.stopPropagation()
              close()
            }
          }}
        />
        {name && (
          <input
            type="hidden"
            name={name}
            value={selected?.value ?? ""}
            disabled={props.disabled}
            form={props.form}
          />
        )}
        {(query || selected) && (
          <IconButton
            disabled={props.disabled}
            aria-label={clearLabel}
            tabIndex={selected ? 0 : -1}
            size={frame.size}
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => choose("")}
            icon={
              <svg viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.75">
                <path d="m6 6 12 12M6 18 18 6" />
              </svg>
            }
          />
        )}
        <button
          type="button"
          className={styles.disclosure}
          tabIndex={-1}
          aria-label={open ? "Hide options" : "Show options"}
          aria-expanded={open}
          aria-controls={open ? listId : undefined}
          disabled={props.disabled}
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => {
            input.current?.focus()
            if (open) close()
            else show()
          }}
        >
          <Chevron open={open} />
        </button>
      </div>
      {open &&
        portal &&
        createPortal(
          <CompassScope>
            {/* Register above a parent modal. The input still owns Escape and focus. */}
            <DismissableLayer
              ref={refs.setFloating}
              style={floatingStyles}
              className={[list.list, styles.panel].join(" ")}
              data-size={frame.size}
            >
              <div role="listbox" id={listId} aria-labelledby={control.id + "-label"}>
                {shown.map((option, index) => (
                  <div
                    role="option"
                    key={option.value}
                    id={listId + "-" + index}
                    className={list.option}
                    aria-disabled={!!option.disabled}
                    aria-selected={option === selected}
                    data-highlighted={active === option ? "" : undefined}
                    onMouseDown={(e) => e.preventDefault()}
                    onPointerMove={() => {
                      if (!option.disabled) setHighlight(option.value)
                    }}
                    onClick={() => {
                      if (!option.disabled) choose(option.value)
                    }}
                  >
                    <span title={option.label}>{option.label}</span>
                    <OptionMark selected={option === selected} />
                  </div>
                ))}
              </div>
              {!shown.length && (
                <div role="status" className={styles.empty}>
                  {emptyMessage}
                </div>
              )}
            </DismissableLayer>
          </CompassScope>,
          portal,
        )}
    </FieldFrame>
  )
}
