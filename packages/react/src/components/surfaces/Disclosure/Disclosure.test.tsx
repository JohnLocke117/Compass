import { render, screen } from "@testing-library/react"
import { expect, it, vi } from "vitest"
import userEvent from "@testing-library/user-event"
import { Disclosure } from "./Disclosure"
it("lets the owner decide whether to accept a toggle", async () => {
  const onOpenChange = vi.fn()
  render(
    <Disclosure label="More" open={false} onOpenChange={onOpenChange}>
      Text
    </Disclosure>,
  )
  const trigger = screen.getByRole("button")
  await userEvent.click(trigger)
  expect(onOpenChange).toHaveBeenCalledWith(true)
  expect(trigger.getAttribute("aria-expanded")).toBe("false")
  expect(screen.getByText("Text").hidden).toBe(true)
})
