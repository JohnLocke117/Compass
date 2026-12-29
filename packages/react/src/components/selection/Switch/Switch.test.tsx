import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { it, expect, vi } from "vitest"
import { Switch } from "./Switch"
it("preserves native switch behaviour and form values", async () => {
  const change = vi.fn()
  const { container } = render(
    <form>
      <Switch name="feature" value="enabled" aria-label="Feature" onChange={change} />
    </form>,
  )
  const field = screen.getByRole("switch", { name: "Feature" })
  await userEvent.click(field)
  expect(change).toHaveBeenCalledTimes(1)
  expect(new FormData(container.querySelector("form")!).get("feature")).toBe("enabled")
})
