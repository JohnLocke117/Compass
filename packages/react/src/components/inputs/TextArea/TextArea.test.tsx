import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { expect, it } from "vitest"
import { TextArea } from "./TextArea"
it("counts native edits up to maxLength", async () => {
  render(<TextArea label="Note" maxLength={3} />)
  await userEvent.type(screen.getByLabelText("Note"), "abcd")
  expect(screen.getByText("3 / 3")).toBeTruthy()
})
it("updates its counter after a form reset", async () => {
  render(
    <form>
      <TextArea label="Details" defaultValue="A" maxLength={12} />
      <button type="reset">Reset</button>
    </form>,
  )
  await userEvent.type(screen.getByLabelText("Details"), "bc")
  await userEvent.click(screen.getByText("Reset"))
  expect(await screen.findByText("1 / 12")).toBeTruthy()
})
it("links the live count after caller descriptions and numeric feedback", async () => {
  render(
    <>
      <span id="hint">Hint</span>
      <TextArea label="Note" aria-describedby="hint" message={0} maxLength={3} />
    </>,
  )
  const field = screen.getByRole("textbox", { description: "Hint 0 0 / 3" })
  await userEvent.type(field, "OK")
  expect(screen.getByRole("textbox", { description: "Hint 0 2 / 3" })).toBe(field)
})
