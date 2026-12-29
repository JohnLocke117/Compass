import { render, screen } from "@testing-library/react"
import { it, expect, vi } from "vitest"
import userEvent from "@testing-library/user-event"
import { NumberInput } from "./NumberInput"
it("steps using native precision and constraints", async () => {
  const change = vi.fn()
  render(
    <NumberInput
      label="Rate"
      stepper
      step={0.1}
      defaultValue={0.1}
      max={0.2}
      onChange={(e) => change(e.target.value)}
    />,
  )
  const plus = screen.getByRole("button", { name: "Increase Rate" })
  await userEvent.click(plus)
  await userEvent.click(plus)
  expect(change).toHaveBeenCalledExactlyOnceWith("0.2")
})
it("leaves a controlled quantity with the owner", async () => {
  render(<NumberInput label="Count" value={8} stepper onChange={() => {}} />)
  await userEvent.click(screen.getByRole("button", { name: "Increase Count" }))
  expect(screen.getByDisplayValue("8")).toBeTruthy()
})
