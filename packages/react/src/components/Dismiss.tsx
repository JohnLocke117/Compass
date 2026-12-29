import type { ComponentPropsWithRef } from "react"
import { IconButton } from "./actions/IconButton"
export function Dismiss({
  label,
  ...props
}: Omit<ComponentPropsWithRef<"button">, "children" | "dangerouslySetInnerHTML"> & {
  label: string
}) {
  return (
    <IconButton
      {...props}
      size="sm"
      aria-label={label}
      icon={
        <svg viewBox="0 0 16 16">
          <path d="M3 3l10 10M13 3 3 13" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      }
    />
  )
}
