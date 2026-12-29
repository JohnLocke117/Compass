import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { expect, it } from "vitest"
import { ChoiceRow } from "./ChoiceRow"
import { Checkbox } from "../Checkbox"
it("activates the labelled control from the text", async () => {
  render(<ChoiceRow control={<Checkbox />}>Include drafts</ChoiceRow>)
  await userEvent.click(screen.getByText("Include drafts"))
  expect(screen.getByRole("checkbox", { checked: true, name: "Include drafts" })).toBeTruthy()
})
