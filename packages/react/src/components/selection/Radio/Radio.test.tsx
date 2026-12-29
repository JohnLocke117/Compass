import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { it, expect, vi } from "vitest"
import { Radio } from "./Radio"
it("preserves native radio behaviour and form values", async () => {
  const change = vi.fn()
  const { container } = render(
    <form>
      <Radio name="feature" value="enabled" aria-label="Feature" onChange={change} />
    </form>,
  )
  const field = screen.getByRole("radio", { name: "Feature" })
  await userEvent.click(field)
  expect(change).toHaveBeenCalledTimes(1)
  expect(new FormData(container.querySelector("form")!).get("feature")).toBe("enabled")
})
