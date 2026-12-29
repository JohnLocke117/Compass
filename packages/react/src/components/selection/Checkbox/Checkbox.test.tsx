import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { it, expect, vi } from "vitest"
import { Checkbox } from "./Checkbox"
it("preserves native checkbox behaviour and form values", async () => {
  const change = vi.fn()
  const { container } = render(
    <form>
      <Checkbox name="feature" value="enabled" aria-label="Feature" onChange={change} />
    </form>,
  )
  const field = screen.getByRole("checkbox", { name: "Feature" })
  await userEvent.click(field)
  expect(change).toHaveBeenCalledTimes(1)
  expect(new FormData(container.querySelector("form")!).get("feature")).toBe("enabled")
})
it("applies mixed state to the native control", () => {
  const { rerender } = render(<Checkbox indeterminate aria-label="All" />)
  const input = screen.getByLabelText<HTMLInputElement>("All")
  expect(input.indeterminate).toBe(true)
  rerender(<Checkbox aria-label="All" />)
  expect(input.indeterminate).toBe(false)
})
