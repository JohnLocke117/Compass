import { render, screen } from "@testing-library/react"
import { it, expect } from "vitest"
import { ProgressBar } from "./ProgressBar"
it("clamps values and distinguishes unknown from complete", () => {
  const view = render(<ProgressBar aria-label="Sync" value={-4} />)
  const bar = screen.getByRole("progressbar", { name: "Sync" })
  expect(bar.getAttribute("aria-valuenow")).toBe("0")
  view.rerender(<ProgressBar aria-label="Sync" state="indeterminate" />)
  expect(bar.hasAttribute("aria-valuenow")).toBe(false)
  view.rerender(<ProgressBar aria-label="Sync" state="complete" />)
  expect(bar.getAttribute("aria-valuenow")).toBe("100")
})
