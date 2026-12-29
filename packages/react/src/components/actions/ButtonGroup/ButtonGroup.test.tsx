import { expect, it, vi } from "vitest"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { ButtonGroup } from "./ButtonGroup"
const options = [
  { value: "a", label: "Alpha" },
  { value: "b", label: "Beta" },
]
it("submits the selected radio value and resets the form", async () => {
  const user = userEvent.setup()
  const { container } = render(
    <form>
      <ButtonGroup name="view" type="single" aria-label="View" options={options} defaultValue="a" />
      <button type="reset">Reset</button>
    </form>,
  )
  const form = container.querySelector("form")!
  await user.click(screen.getByLabelText("Beta"))
  expect(new FormData(form).get("view")).toBe("b")
  await user.click(screen.getByText("Reset"))
  expect(new FormData(form).get("view")).toBe("a")
})
it("keeps controlled multiple selection with the owner", async () => {
  const change = vi.fn()
  render(
    <ButtonGroup
      type="multiple"
      aria-label="Tags"
      options={options}
      value={["a"]}
      onValueChange={change}
    />,
  )
  await userEvent.click(screen.getByText("Beta"))
  expect(change).toHaveBeenCalledWith(["a", "b"])
  expect(screen.getAllByRole("button", { pressed: true })).toHaveLength(1)
})
