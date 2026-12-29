import { render, screen } from "@testing-library/react"
import { expect, it } from "vitest"

import { NavigationGroup } from "./NavigationGroup"
it("returns focus when closed externally", () => {
  const group = (open: boolean) => (
    <NavigationGroup label="More" open={open}>
      <a href="/">First</a>
    </NavigationGroup>
  )
  const { rerender } = render(group(true))
  screen.getByRole("link").focus()
  rerender(group(false))
  expect(document.activeElement).toBe(screen.getByRole("button"))
})
