import { render, screen } from "@testing-library/react"
import { expect, it, vi } from "vitest"
import userEvent from "@testing-library/user-event"
import { CodeBlock } from "./CodeBlock"
it("copies literal text, recovers from denial, and resets feedback on change", async () => {
  const user = userEvent.setup()
  const write = vi
    .spyOn(navigator.clipboard, "writeText")
    .mockRejectedValueOnce(new Error("Denied"))
    .mockResolvedValue(undefined)
  try {
    const block = (text: string) => (
      <CodeBlock label="Source" copyable>
        {text}
      </CodeBlock>
    )
    const { rerender } = render(block("<b>\n  hi"))
    const copy = screen.getByRole("button")
    await user.click(copy)
    expect(write).toHaveBeenCalledWith("<b>\n  hi")
    expect(screen.getByRole("status").textContent).toContain("Copy failed")
    await user.click(copy)
    expect(screen.getByRole("status").textContent).toBe("Copied")
    rerender(block("new"))
    expect(screen.getByRole("status").textContent).toBe("")
  } finally {
    write.mockRestore()
  }
})
