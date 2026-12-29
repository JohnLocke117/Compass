import { render, screen } from "@testing-library/react"
import { expect, it, vi } from "vitest"
import userEvent from "@testing-library/user-event"
import { Combobox } from "./Combobox"
it("filters and skips disabled results without committing until Enter", async () => {
  const user = userEvent.setup()
  const change = vi.fn()
  render(
    <Combobox
      label="Language"
      options={[
        { label: "English", value: "en", disabled: true },
        { label: "French", value: "fr" },
      ]}
      onValueChange={change}
    />,
  )
  const input = screen.getByRole("combobox")
  await user.type(input, "en")
  await user.keyboard("{ArrowDown}")
  expect(change).not.toHaveBeenCalled()
  await user.keyboard("{Enter}")
  expect(change).toHaveBeenCalledExactlyOnceWith("fr")
  expect(document.activeElement).toBe(input)
})

it("preserves the controlled value and ignores an uncommitted query in form data", async () => {
  const change = vi.fn()
  const { container } = render(
    <form>
      <Combobox
        name="lang"
        label="Language"
        value="fr"
        options={[
          { label: "English", value: "en" },
          { label: "French", value: "fr" },
        ]}
        onValueChange={change}
      />
    </form>,
  )
  const user = userEvent.setup()
  await user.type(screen.getByRole("combobox"), "eng")
  expect(new FormData(container.querySelector("form")!).get("lang")).toBe("fr")
  await user.keyboard("{ArrowDown}{Enter}")
  expect(change).toHaveBeenCalledWith("en")
  expect(screen.getByDisplayValue("French")).toBeTruthy()
})
it("names the popup from rich label content and discards edits when disabled", async () => {
  const user = userEvent.setup()
  const field = (disabled: boolean) => (
    <Combobox
      disabled={disabled}
      label={<strong>Region</strong>}
      options={[{ value: "a", label: "Alpine" }]}
      defaultValue="a"
    />
  )
  const { rerender } = render(field(false))
  const input = screen.getByRole<HTMLInputElement>("combobox")
  await user.clear(input)
  await user.type(input, "Al")
  expect(screen.getByRole("listbox", { name: "Region" })).toBeTruthy()
  rerender(field(true))
  rerender(field(false))
  expect(screen.queryByRole("listbox")).toBeNull()
  expect(input.value).toBe("Alpine")
})

it("validates and submits only resolved keys, restoring a temporarily missing choice", async () => {
  const change = vi.fn()
  const field = (available: boolean) => (
    <form>
      <Combobox
        required
        label="Team"
        name="team"
        value="a"
        onValueChange={change}
        options={available ? [{ label: "Alpha", value: "a" }] : []}
      />
    </form>
  )
  const { rerender } = render(field(true))
  const input = screen.getByRole<HTMLInputElement>("combobox")
  const submitted = () => new FormData(input.form!).get("team")
  const user = userEvent.setup()
  await user.clear(input)
  expect(input.checkValidity()).toBe(true)
  expect(submitted()).toBe("a")
  rerender(field(false))
  await user.type(input, "Alpha")
  expect(input.checkValidity()).toBe(false)
  expect(submitted()).toBe("")
  await user.keyboard("{Escape}")
  rerender(field(true))
  expect(input.value).toBe("Alpha")
  expect(input.checkValidity()).toBe(true)
  expect(change).not.toHaveBeenCalled()
})
