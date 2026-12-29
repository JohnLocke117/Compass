"use client"
import { useImperativeHandle, useLayoutEffect, useRef } from "react"
import { Indicator, type IndicatorProps } from "../Indicator"
export interface CheckboxProps extends IndicatorProps {
  indeterminate?: boolean
}
export function Checkbox({ ref, indeterminate = false, onChange, ...props }: CheckboxProps) {
  const input = useRef<HTMLInputElement>(null)
  useImperativeHandle(ref, () => input.current!, [])
  useLayoutEffect(() => {
    if (input.current) input.current.indeterminate = indeterminate
  })
  return (
    <Indicator
      {...props}
      kind="checkbox"
      ref={input}
      onChange={(event) => {
        onChange?.(event)
        // Native clicks clear the mixed flag. Keep it in sync with the owner.
        event.currentTarget.indeterminate = indeterminate
      }}
    />
  )
}
