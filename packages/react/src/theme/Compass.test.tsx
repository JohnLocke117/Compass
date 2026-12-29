import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { expect, it, vi } from "vitest"
import { CompassProvider, CompassScope, useCompass } from "./Compass"

function Toggle() {
  const { mode, resolvedMode, setMode } = useCompass()
  return (
    <button type="button" onClick={() => setMode(resolvedMode === "light" ? "dark" : "light")}>
      {mode} / {resolvedMode}
    </button>
  )
}

it("restores a local preference and persists a keyboard change once", async () => {
  const user = userEvent.setup()
  const change = vi.fn()
  localStorage.setItem("demo", "dark")
  render(
    <CompassProvider storageKey="demo" onModeChange={change}>
      <Toggle />
    </CompassProvider>,
  )
  const button = screen.getByRole("button", { name: "dark / dark" })
  await user.tab()
  expect(document.activeElement).toBe(button)
  await user.keyboard("{Enter}")
  expect(screen.getByRole("button", { name: "light / light" })).toBe(button)
  expect(change).toHaveBeenCalledExactlyOnceWith("light")
  expect(localStorage.getItem("demo")).toBe("light")
})

it("keeps control with the host until the new mode is supplied", async () => {
  const user = userEvent.setup()
  const change = vi.fn()
  const { rerender } = render(
    <CompassProvider mode="light" onModeChange={change}>
      <Toggle />
    </CompassProvider>,
  )
  const button = screen.getByRole("button", { name: "light / light" })
  await user.click(button)
  expect(change).toHaveBeenCalledExactlyOnceWith("dark")
  expect(button.textContent).toBe("light / light")
  rerender(
    <CompassProvider mode="dark" onModeChange={change}>
      <Toggle />
    </CompassProvider>,
  )
  expect(button.textContent).toBe("dark / dark")
  expect(localStorage.length).toBe(0)
})

it("inherits preferences through a scope without changing a fixed sibling", async () => {
  const user = userEvent.setup()
  const change = vi.fn()
  render(
    <CompassProvider defaultMode="dark" onModeChange={change}>
      <CompassScope>
        <Toggle />
      </CompassScope>
      <CompassScope mode="light">
        <Toggle />
      </CompassScope>
    </CompassProvider>,
  )
  const fixed = screen.getByRole("button", { name: "light / light" })
  await user.click(fixed)
  expect(change).not.toHaveBeenCalled()
  await user.click(screen.getByRole("button", { name: "dark / dark" }))
  expect(screen.getAllByRole("button", { name: "light / light" })).toHaveLength(2)
  expect(change).toHaveBeenCalledExactlyOnceWith("light")
})
