import { render, screen } from "@testing-library/react"
import { it, expect } from "vitest"
import { Drawer } from "./Drawer"
import userEvent from "@testing-library/user-event"
it("labels the modal and restores trigger focus on Escape", async () => {
  const user = userEvent.setup()
  render(
    <Drawer.Root>
      <Drawer.Trigger>
        <button>Open</button>
      </Drawer.Trigger>
      <Drawer.Content heading="Report">Details</Drawer.Content>
    </Drawer.Root>,
  )
  const trigger = screen.getByRole("button", { name: "Open" })
  await user.click(trigger)
  expect(await screen.findByRole("dialog", { name: "Report" })).toBeTruthy()
  await user.keyboard("{Escape}")
  expect(screen.queryByRole("dialog")).toBeNull()
  await vi.waitFor(() => expect(document.activeElement).toBe(trigger))
})
import { vi } from "vitest"
