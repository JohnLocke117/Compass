import { render, screen } from "@testing-library/react"
import { it, expect } from "vitest"
import { Alert } from "./Alert"
import { vi } from "vitest"
it("leaves recovery available after activation", () => {
  const onClick = vi.fn()
  render(
    <Alert heading="Offline" role="alert" action={{ label: "Retry", onClick }}>
      Check network
    </Alert>,
  )
  screen.getByRole("button").click()
  expect(onClick).toHaveBeenCalledOnce()
  expect(screen.getByRole("alert").textContent).toContain("Offline")
})
