import { render, screen } from "@testing-library/react"
import { expect, it } from "vitest"
import { FieldLabel } from "./FieldLabel"
it("associates optional text with the input", () => {
  render(
    <>
      <FieldLabel optional htmlFor="url">
        Website
      </FieldLabel>
      <input id="url" />
    </>,
  )
  expect(screen.getByRole("textbox", { name: "Website (optional)" })).toBeTruthy()
})
