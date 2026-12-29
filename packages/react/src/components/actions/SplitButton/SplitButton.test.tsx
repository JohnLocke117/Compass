import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { it, expect, vi } from "vitest"
import { SplitButton } from "./SplitButton"
it("keeps the primary action independent from the menu trigger", async () => {
  const action = vi.fn()
  render(
    <SplitButton commands={[]} onClick={action} menuLabel="More">
      Save
    </SplitButton>,
  )
  await userEvent.click(screen.getByRole("button", { name: "Save" }))
  expect(action).toHaveBeenCalledTimes(1)
  expect(screen.getByRole("button", { name: "More" }).hasAttribute("disabled")).toBe(true)
})
