"use client"

import { useEffect, useRef, useState } from "react"
import { createPortal } from "react-dom"
import {
  Toast,
  ToastProvider,
  Button,
  IconButton,
  CompassScope,
  useCompass,
  type ButtonProps,
} from "compass-ui"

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
      <ToastProvider>
        <Toast open={false} heading="Ready" />
      </ToastProvider>
      <Button {...toggle}>Switch mode</Button>
      {ready &&
        createPortal(
          <CompassScope>
            <IconButton
              appearance="primary"
              aria-label="Return focus"
              onClick={() => ref.current?.focus()}
              icon={
                <svg viewBox="0 0 24 24">
                  <path d="M4 12h16M12 4l-8 8 8 8" fill="none" stroke="currentColor" />
                </svg>
              }
            />
          </CompassScope>,
          document.body,
        )}
    </>
  )
}
