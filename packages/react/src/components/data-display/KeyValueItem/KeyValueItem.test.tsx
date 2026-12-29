import { render, screen } from "@testing-library/react"
import { expect, it } from "vitest"

import { KeyValueItem } from "./KeyValueItem"
it("keeps the term beside its definition", () => {
  render(
    <dl>
      <KeyValueItem label="Owner" kind="missing" missingLabel="Unknown" />
    </dl>,
  )
  expect(screen.getByRole("term").textContent).toBe("Owner")
  expect(screen.getByRole("definition").textContent).toBe("Unknown")
})
