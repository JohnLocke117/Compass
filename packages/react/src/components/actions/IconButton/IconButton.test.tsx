import { createRef } from "react"
import * as Dialog from "@radix-ui/react-dialog"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { expect, it, vi } from "vitest"
import { IconButton } from "./IconButton"

const icon = <svg role="img" aria-label="Artwork" />

it("forwards native props and ref, hides artwork and defaults to a non-submit button", async () => {
  const user = userEvent.setup()
  const ref = createRef<HTMLButtonElement>()
  const click = vi.fn()
  const submit = vi.fn()
  render(
    <form
      onSubmit={(event) => {
        event.preventDefault()
        submit(event.nativeEvent.submitter)
      }}
    >
      <IconButton ref={ref} className="host" icon={icon} aria-label="Copy" onClick={click} />
      <IconButton icon={icon} aria-label="Save" type="submit" />
    </form>,
  )
  const copy = screen.getByRole("button", { name: "Copy" })
  expect(ref.current).toBe(copy)
  expect(copy.classList.contains("host")).toBe(true)
  expect(screen.queryByRole("img")).toBeNull()
  await user.tab()
  await user.keyboard("{Enter} ")
  expect(click).toHaveBeenCalledTimes(2)
  expect(submit).not.toHaveBeenCalled()
  const save = screen.getByRole("button", { name: "Save" })
  await user.click(save)
  expect(submit).toHaveBeenCalledExactlyOnceWith(save)
})

it.each([{ disabled: true }, { loading: true }])(
  "preserves the referenced name and blocks activation with %o",
  async (props) => {
    const user = userEvent.setup()
    const click = vi.fn()
    render(
      <>
        <span id="label">Refresh</span>
        <IconButton {...props} icon={icon} aria-labelledby="label" onClick={click} />
        <button>Next</button>
      </>,
    )
    const button = screen.getByRole("button", { name: "Refresh", busy: "loading" in props })
    expect(button.hasAttribute("disabled")).toBe(true)
    await user.click(button)
    await user.tab()
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Next" }))
    expect(click).not.toHaveBeenCalled()
  },
)

it("composes a single Radix trigger and honors cancellation", async () => {
  const user = userEvent.setup()
  const change = vi.fn()
  render(
    <Dialog.Root open={false} onOpenChange={change}>
      <Dialog.Trigger asChild>
        <IconButton
          icon={icon}
          aria-label="Details"
          onClick={(event) => {
            if (event.shiftKey) event.preventDefault()
          }}
        />
      </Dialog.Trigger>
    </Dialog.Root>,
  )
  const trigger = screen.getByRole("button")
  expect(trigger.getAttribute("aria-haspopup")).toBe("dialog")
  await user.keyboard("{Shift>}")
  await user.click(trigger)
  await user.keyboard("{/Shift}")
  expect(change).not.toHaveBeenCalled()
  await user.click(trigger)
  expect(change).toHaveBeenCalledExactlyOnceWith(true)
})
