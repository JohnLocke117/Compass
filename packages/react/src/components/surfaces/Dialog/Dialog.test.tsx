import { render, screen } from "@testing-library/react"
import { it, expect } from "vitest"
import { Dialog } from "./Dialog"
import userEvent from "@testing-library/user-event"
it("labels the modal and restores trigger focus on Escape", async () => {
  const user = userEvent.setup()
  render(
    <Dialog.Root>
      <Dialog.Trigger>
        <button>Open</button>
      </Dialog.Trigger>
      <Dialog.Content heading="Report">Details</Dialog.Content>
    </Dialog.Root>,
  )
  const trigger = screen.getByRole("button", { name: "Open" })
  await user.click(trigger)
  expect(await screen.findByRole("dialog", { name: "Report" })).toBeTruthy()
  await user.keyboard("{Escape}")
  expect(screen.queryByRole("dialog")).toBeNull()
  await vi.waitFor(() => expect(document.activeElement).toBe(trigger))
})
import { vi } from "vitest"
