import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { it, expect, vi } from "vitest"
import { ToggleButton } from "./ToggleButton"
it("keeps the label stable and respects controlled values and cancellation", async () => {
  const user = userEvent.setup()
  const change = vi.fn()
  const { rerender } = render(
    <ToggleButton pressed onPressedChange={change}>
      Pin
    </ToggleButton>,
  )
  const pin = screen.getByRole("button", { name: "Pin", pressed: true })
  await user.click(pin)
  expect(change).toHaveBeenCalledWith(false)
  expect(pin.getAttribute("aria-pressed")).toBe("true")
  rerender(
    <ToggleButton pressed={false} onClick={(e) => e.preventDefault()} onPressedChange={change}>
      Pin
    </ToggleButton>,
  )
  await user.click(pin)
  expect(change).toHaveBeenCalledTimes(1)
})
