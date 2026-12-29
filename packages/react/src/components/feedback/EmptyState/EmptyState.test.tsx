import { render, screen } from "@testing-library/react"
import { expect, it } from "vitest"

import { EmptyState } from "./EmptyState"
it("keeps recovery actions separate from the explanation", () => {
  render(
    <EmptyState heading="No files" action={<button>Upload</button>}>
      Choose a file
    </EmptyState>,
  )
  expect(screen.getByText("Choose a file")).toBeTruthy()
  expect(screen.getByRole("button", { name: "Upload" })).toBeTruthy()
})
