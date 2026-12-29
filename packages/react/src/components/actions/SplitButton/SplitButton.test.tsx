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
it("does not expose commands through a controlled open menu while disabled", () => {
  render(
    <SplitButton
      open
      disabled
      menuLabel="More"
      commands={[{ id: "save", label: "Save copy", onSelect: vi.fn() }]}
    >
      Save
    </SplitButton>,
  )
  expect(screen.getByRole("button", { name: "More" }).getAttribute("aria-expanded")).toBe("false")
  expect(screen.queryByRole("menu")).toBeNull()
})
