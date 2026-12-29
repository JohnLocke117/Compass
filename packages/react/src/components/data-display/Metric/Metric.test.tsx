import { render, screen } from "@testing-library/react"
import { expect, it } from "vitest"

import { Metric } from "./Metric"
it("preserves zero and the supplied context", () => {
  render(
    <Metric value={0} label="Errors">
      Today
    </Metric>,
  )
  expect(screen.getByRole("figure").textContent).toBe("Errors0Today")
})
