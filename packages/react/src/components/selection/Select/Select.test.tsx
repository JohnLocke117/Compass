import { render, screen } from "@testing-library/react"
import { expect, it } from "vitest"
import { Select } from "./Select"
it("renders the saved label with associated feedback", () => {
  render(
    <Select
      label="Language"
      defaultValue="fr"
      options={[{ label: "French", value: "fr" }]}
      message="For new documents"
    />,
  )
  expect(
    screen.getByRole("combobox", { name: "Language", description: "For new documents" })
      .textContent,
  ).toContain("French")
})
