"use client"

import { useEffect, useRef, useState } from "react"
import { createPortal } from "react-dom"
import { Button, CompassScope, useCompass, type ButtonProps } from "compass-ui"

export function Controls() {
  const { resolvedMode, setMode } = useCompass()
  const [ready, setReady] = useState(false)
  const ref = useRef<HTMLButtonElement>(null)
  useEffect(() => setReady(true), [])
  const toggle: ButtonProps = {
    ref,
    onClick: () => setMode(resolvedMode === "light" ? "dark" : "light"),
  }
  return (
    <>
      <Button {...toggle}>Switch mode</Button>
      {ready &&
        createPortal(
          <CompassScope>
            <Button onClick={() => ref.current?.focus()}>Return focus</Button>
          </CompassScope>,
          document.body,
        )}
    </>
  )
}
