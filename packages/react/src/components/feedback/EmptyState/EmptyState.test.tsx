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
it("keeps onboarding artwork decorative and the action named", () => {
  render(
    <EmptyState
      layout="onboarding"
      icon={<svg role="img" aria-label="Source" />}
      heading="Connect a source"
      action={<button>Connect</button>}
    >
      Choose a source.
    </EmptyState>,
  )
  expect(screen.queryByRole("img")).toBeNull()
  expect(screen.getByText("Connect a source")).toBeTruthy()
  expect(screen.getByRole("button", { name: "Connect" })).toBeTruthy()
})
