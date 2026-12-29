import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { expect, it } from "vitest"
import { PasswordInput } from "./PasswordInput"
it("toggles visibility without replacing the input", async () => {
  render(<PasswordInput label="Passphrase" defaultValue="sample" />)
  const field = screen.getByLabelText("Passphrase")
  expect(field.getAttribute("type")).toBe("password")
  await userEvent.click(screen.getByRole("button", { name: "Show password" }))
  expect(screen.getByRole("textbox")).toBe(field)
  await userEvent.click(screen.getByRole("button", { name: "Hide password" }))
  expect(field.getAttribute("type")).toBe("password")
})
