import { render, screen } from "@testing-library/react"
import { expect, it } from "vitest"

import { DropdownMenu } from "./DropdownMenu"
it("disables an empty menu even when controlled open", () => {
  render(<DropdownMenu trigger={<button>Actions</button>} menuLabel="Actions" commands={[]} open />)
  expect(screen.getByRole("button").hasAttribute("disabled")).toBe(true)
  expect(screen.queryByRole("menu")).toBeNull()
})

it("shows an optional heading and keeps destructive commands labelled", () => {
  render(
    <DropdownMenu
      open
      heading="Workspace"
      trigger={<button>Actions</button>}
      menuLabel="Actions"
      commands={[
        {
          id: "delete",
          label: "Delete",
          intent: "destructive",
          icon: (
            <svg>
              <title>Trash</title>
            </svg>
          ),
          onSelect: () => undefined,
        },
      ]}
    />,
  )
  expect(screen.getByText("Workspace")).toBeTruthy()
  expect(screen.getByRole("menuitem", { name: "Delete" }).getAttribute("data-intent")).toBe(
    "destructive",
  )
})
