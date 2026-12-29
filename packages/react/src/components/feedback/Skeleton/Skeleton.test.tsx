import { render, screen } from "@testing-library/react"
import { it, expect } from "vitest"
import { Skeleton } from "./Skeleton"
it("hides first-load placeholders", () => {
  render(<Skeleton data-testid="item" />)
  expect(screen.getByTestId("item").getAttribute("aria-hidden")).toBe("true")
})
