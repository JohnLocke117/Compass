import { render, screen } from "@testing-library/react"
import { expect, it } from "vitest"

import { ListItem } from "./ListItem"
it("keeps the command outside its destination", () => {
  render(
    <ul>
      <ListItem label="Draft" href="/" trailing={<button>Save</button>} />
    </ul>,
  )
  expect(screen.getByRole("link").contains(screen.getByRole("button"))).toBe(false)
})
