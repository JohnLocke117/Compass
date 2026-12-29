import { render, screen } from "@testing-library/react"
import { it, expect } from "vitest"
import { InlineMessage } from "./InlineMessage"
it("keeps announcements opt-in and the text visible", () => {
  render(<InlineMessage tone="success">Ready</InlineMessage>)
  expect(screen.getByText("Ready").closest("[aria-hidden],[aria-live],[role]")).toBeNull()
})
