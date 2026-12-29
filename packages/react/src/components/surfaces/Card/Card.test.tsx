import { render, screen } from "@testing-library/react"
import { it, expect } from "vitest"
import { Card } from "./Card"
it("keeps commands separate from whole-card navigation", () => {
  render(
    <>
      <Card heading="Notes" href="/notes" destination="Read" />
      <Card heading="Drafts">
        <button>Edit</button>
      </Card>
    </>,
  )
  expect(screen.getByRole("link").getAttribute("href")).toBe("/notes")
  expect(screen.getByRole("button").closest("a")).toBeNull()
})
