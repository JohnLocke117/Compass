import { render, screen } from "@testing-library/react"
import { it, expect } from "vitest"
import { Status } from "./Status"
it("keeps announcements opt-in and the text visible", () => {
  render(<Status tone="success">Ready</Status>)
  expect(screen.getByText("Ready").closest("[aria-hidden],[aria-live],[role]")).toBeNull()
})
