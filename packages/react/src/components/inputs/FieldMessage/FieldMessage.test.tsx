import { render, screen } from "@testing-library/react"
import { expect, it } from "vitest"
import { FieldMessage } from "./FieldMessage"
it("preserves the announcement policy and message id", () => {
  render(
    <FieldMessage role="status" id="check" feedback="checking">
      Checking
    </FieldMessage>,
  )
  expect(screen.getByRole("status").id).toBe("check")
})
