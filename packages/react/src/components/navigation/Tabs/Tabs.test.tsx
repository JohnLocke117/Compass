import { render, screen } from "@testing-library/react"
import { expect, it } from "vitest"
import userEvent from "@testing-library/user-event"
import { Tabs } from "./Tabs"
it("moves focus before activating", async () => {
  const user = userEvent.setup()
  render(
    <Tabs
      label="View"
      items={["A", "B", "C"].map((label) => ({
        label,
        value: label,
        panel: label,
        disabled: label === "B",
      }))}
    />,
  )
  screen.getByRole("tab", { name: "A" }).focus()
  await user.keyboard("{ArrowRight}")
  expect(document.activeElement).toBe(screen.getByRole("tab", { name: "C" }))
  expect(screen.getByRole("tabpanel").textContent).toBe("A")
  await user.keyboard("{Enter}")
  expect(screen.getByRole("tabpanel").textContent).toBe("C")
})
