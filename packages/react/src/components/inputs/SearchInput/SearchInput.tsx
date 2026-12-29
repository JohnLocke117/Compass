"use client"
import type { ComponentPropsWithRef, ReactNode } from "react"
import { FieldFrame, useField, type FieldOptions } from "../Field"
import { IconButton } from "../../actions/IconButton"
import styles from "./SearchInput.module.css"
import type { Ownership } from "../../ownership"
export type SearchInputProps = Ownership<"value", number | string> & SearchInputOptions
interface SearchInputOptions
  extends
    Omit<
      ComponentPropsWithRef<"input">,
      "size" | "type" | "children" | "dangerouslySetInnerHTML" | "value" | "defaultValue"
    >,
    FieldOptions {
  shortcut?: ReactNode
  clearLabel?: string
}
export function SearchInput({
  shortcut,
  clearLabel = "Clear search",
  placeholder,
  ...props
}: SearchInputProps) {
  const { frame, control } = useField(props)
  return (
    <FieldFrame {...frame}>
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
      >
        <circle cx="10" cy="10" r="7" />
        <path d="m15 15 6 6" />
      </svg>
      <input {...control} type="search" placeholder={placeholder || " "} />
      {shortcut && <kbd className={styles.hint}>{shortcut}</kbd>}
      {!props.readOnly && (
        <IconButton
          aria-label={clearLabel}
          className={styles.clear}
          disabled={props.disabled}
          size={frame.size}
          onClick={(event) => {
            const input = event.currentTarget.parentElement?.querySelector("input")
            if (!input) return
            input.focus()
            input.setRangeText("", 0, input.value.length)
            input.dispatchEvent(new Event("input", { bubbles: true }))
          }}
          icon={
            <svg viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.75">
              <path d="M6 6l12 12m0-12L6 18" />
            </svg>
          }
        />
      )}
    </FieldFrame>
  )
}
