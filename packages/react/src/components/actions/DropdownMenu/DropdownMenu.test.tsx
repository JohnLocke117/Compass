import { render, screen } from "@testing-library/react"
import { expect, it } from "vitest"

import { DropdownMenu } from "./DropdownMenu"
it("disables an empty menu even when controlled open", () => {
  render(<DropdownMenu trigger={<button>Actions</button>} menuLabel="Actions" commands={[]} open />)
  expect(screen.getByRole("button").hasAttribute("disabled")).toBe(true)
  expect(screen.queryByRole("menu")).toBeNull()
})
