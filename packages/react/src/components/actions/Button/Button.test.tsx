import { createRef } from "react"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import * as Dialog from "@radix-ui/react-dialog"
import { it, expect, vi } from "vitest"
import { Button } from "./Button"

it("forwards the native ref, attributes, classes and keyboard events", async () => {
  const ref = createRef<HTMLButtonElement>()
  const click = vi.fn(),
    key = vi.fn()
  const user = userEvent.setup()
  render(
    <Button ref={ref} className="host" name="action" value="go" onClick={click} onKeyDown={key}>
      Run
    </Button>,
  )
  const button = screen.getByRole("button", { name: "Run" })
  expect(ref.current).toBe(button)
  expect(button.classList.contains("host")).toBe(true)
  expect(button.getAttribute("name")).toBe("action")
  expect(button.getAttribute("value")).toBe("go")
  await user.tab()
  expect(document.activeElement).toBe(button)
  await user.keyboard("{Enter} ")
  expect(key).toHaveBeenCalledTimes(2)
  expect(click).toHaveBeenCalledTimes(2)
})

it("only submits or resets a form when explicitly requested", async () => {
  const user = userEvent.setup()
  const submit = vi.fn(),
    reset = vi.fn()
  render(
    <form
      onSubmit={(e) => {
        e.preventDefault()
        submit(e.nativeEvent.submitter)
      }}
      onReset={reset}
    >
      <Button>Preview</Button>
      <Button type="submit">Save</Button>
      <Button type="reset">Reset</Button>
    </form>,
  )
  await user.click(screen.getByText("Preview"))
  expect(submit).not.toHaveBeenCalled()
  expect(reset).not.toHaveBeenCalled()
  const save = screen.getByRole("button", { name: "Save" })
  await user.click(save)
  expect(submit).toHaveBeenCalledExactlyOnceWith(save)
  await user.click(screen.getByText("Reset"))
  expect(reset).toHaveBeenCalledTimes(1)
})

it.each([{ disabled: true }, { loading: true }])(
  "blocks activation and skips tab focus for %o",
  async (props) => {
    const user = userEvent.setup()
    const click = vi.fn(),
      submit = vi.fn()
    render(
      <form onSubmit={submit}>
        <Button {...props} type="submit" onClick={click}>
          Save
        </Button>
        <Button>Next</Button>
      </form>,
    )
    const button = screen.getByRole("button", { name: "Save" })
    expect(button.hasAttribute("disabled")).toBe(true)
    expect(button.getAttribute("aria-busy")).toBe("loading" in props ? "true" : null)
    await user.click(button)
    await user.tab()
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Next" }))
    expect(click).not.toHaveBeenCalled()
    expect(submit).not.toHaveBeenCalled()
  },
)

it("keeps the caller's name and removes decorative icons from the accessibility tree", () => {
  const icon = <svg role="img" aria-label="arrow" />
  const { rerender } = render(
    <Button leadingIcon={icon} trailingIcon={icon}>
      Continue
    </Button>,
  )
  const button = screen.getByRole("button", { name: "Continue" })
  expect(screen.queryByRole("img")).toBeNull()
  rerender(
    <Button aria-label="Next step" loading leadingIcon={icon}>
      Continue
    </Button>,
  )
  expect(screen.getByRole("button", { name: "Next step", busy: true })).toBe(button)
})

it("composes one native Radix dialog trigger and respects preventDefault", async () => {
  const user = userEvent.setup()
  const change = vi.fn()
  render(
    <Dialog.Root open={false} onOpenChange={change}>
      <Dialog.Trigger asChild>
        <Button
          onClick={(event) => {
            if (event.shiftKey) event.preventDefault()
          }}
        >
          Details
        </Button>
      </Dialog.Trigger>
    </Dialog.Root>,
  )
  const trigger = screen.getByRole("button")
  expect(trigger.tagName).toBe("BUTTON")
  expect(trigger.querySelector("button")).toBeNull()
  expect(trigger.getAttribute("aria-haspopup")).toBe("dialog")
  await user.keyboard("{Shift>}")
  await user.click(trigger)
  await user.keyboard("{/Shift}")
  expect(change).not.toHaveBeenCalled()
  await user.click(trigger)
  expect(change).toHaveBeenCalledExactlyOnceWith(true)
})
