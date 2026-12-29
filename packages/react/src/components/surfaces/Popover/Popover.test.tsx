import { render, screen } from "@testing-library/react"
import { it, expect } from "vitest"
import { Popover } from "./Popover"
import userEvent from "@testing-library/user-event"
it("composes a trigger and close control", async () => {
  const user = userEvent.setup()
  render(
    <Popover.Root>
      <Popover.Trigger>
        <button>Open</button>
      </Popover.Trigger>
      <Popover.Content heading="Report">Private</Popover.Content>
    </Popover.Root>,
  )
  await user.click(screen.getByRole("button"))
  expect(await screen.findByRole("dialog", { name: "Report" })).toBeTruthy()
  await user.click(screen.getByRole("button", { name: "Close" }))
  expect(screen.queryByRole("dialog")).toBeNull()
})
