import { createRef } from "react"
import { render, screen } from "@testing-library/react"
import { expect, it } from "vitest"
import { TextField } from "./TextField"
it("associates labels, external descriptions and errors with the native input", () => {
  const ref = createRef<HTMLInputElement>()
  render(
    <>
      <span id="policy">Required</span>
      <TextField
        ref={ref}
        label="Name"
        feedback="error"
        message="Enter a name"
        aria-describedby="policy"
      />
      <TextField label="Other" />
    </>,
  )
  const input = screen.getByRole("textbox", { name: "Name", description: "Required Enter a name" })
  expect(input).toBe(ref.current)
  expect(input.getAttribute("aria-invalid")).toBe("true")
  expect(input.id).not.toBe(screen.getByLabelText("Other").id)
})
