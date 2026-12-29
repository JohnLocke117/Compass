import { render, screen } from "@testing-library/react"
import { it, expect, vi } from "vitest"
import userEvent from "@testing-library/user-event"
import { SearchInput } from "./SearchInput"
it("clears via the native input and restores focus", async () => {
  const change = vi.fn()
  render(<SearchInput label="Find" defaultValue="test" onChange={(e) => change(e.target.value)} />)
  await userEvent.click(screen.getByRole("button", { name: "Clear search" }))
  expect(change).toHaveBeenCalledWith("")
  expect(document.activeElement).toBe(screen.getByRole("searchbox"))
})
it("respects a controlled query when the owner declines the change", async () => {
  render(<SearchInput label="Filter" value="keep" onChange={() => {}} />)
  await userEvent.click(screen.getByRole("button", { name: "Clear search" }))
  expect(screen.getByDisplayValue("keep")).toBeTruthy()
})
