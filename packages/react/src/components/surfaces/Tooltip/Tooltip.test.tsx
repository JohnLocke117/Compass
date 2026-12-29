import { render, screen } from "@testing-library/react"
import { it, expect, vi, afterEach } from "vitest"
import { Tooltip } from "./Tooltip"
afterEach(() => {
  vi.unstubAllGlobals()
})
it("describes the existing button without replacing its name", async () => {
  // jsdom has no layout observer. Placement runs in the browser suite.
  vi.stubGlobal(
    "ResizeObserver",
    class {
      observe() {}
      unobserve() {}
      disconnect() {}
    },
  )
  render(
    <Tooltip label="Copy URL" defaultOpen>
      <button>Copy</button>
    </Tooltip>,
  )
  const hint = await screen.findByRole("tooltip")
  expect(screen.getByRole("button", { name: "Copy" }).getAttribute("aria-describedby")).toBe(
    hint.id,
  )
})
