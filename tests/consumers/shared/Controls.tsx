"use client"

import { useEffect, useRef, useState } from "react"
import { createPortal } from "react-dom"
import {
  DropdownMenu,
  Combobox,
  Dialog,
  NavigationGroup,
  Tabs,
  Pagination,
  Drawer,
  Tooltip,
  Popover,
  Toast,
  ToastProvider,
  Button,
  IconButton,
  CompassScope,
  useCompass,
  type ButtonProps,
} from "@johnlocke117/compass-ui"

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
            <Dialog.Root>
              <Dialog.Trigger>
                <Button>Open dialog</Button>
              </Dialog.Trigger>
              <Dialog.Content heading="Settings">
                <Combobox
                  label="Region preference"
                  options={[
                    { label: "East", value: "east" },
                    { label: "West", value: "west" },
                  ]}
                  defaultValue="east"
                />
              </Dialog.Content>
            </Dialog.Root>
            <Drawer.Root>
              <Drawer.Trigger>
                <Button>Inspect</Button>
              </Drawer.Trigger>
              <Drawer.Content heading="Details">Metadata</Drawer.Content>
            </Drawer.Root>
            <Popover.Root>
              <Popover.Trigger>
                <Button>More</Button>
              </Popover.Trigger>
              <Popover.Content heading="Options">Actions</Popover.Content>
            </Popover.Root>
            <Tooltip label="Keyboard shortcuts">
              <Button>Help</Button>
            </Tooltip>
            <NavigationGroup label="Browse">
              <Pagination next="#more" />
            </NavigationGroup>
            <DropdownMenu
              trigger={<Button>File actions</Button>}
              menuLabel="File actions"
              commands={[{ id: "focus", label: "Use dark mode", onSelect: () => setMode("dark") }]}
            />
            <Tabs
              label="Sections"
              items={[
                { label: "Summary", value: "summary", panel: "Summary details" },
                { label: "History", value: "history", panel: "Recent changes" },
              ]}
            />
          </CompassScope>,
          document.body,
        )}
    </>
  )
}
