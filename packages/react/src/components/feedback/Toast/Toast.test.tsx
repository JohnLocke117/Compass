import { render, screen } from "@testing-library/react"
import { it, expect } from "vitest"
import { Toast } from "./Toast"
import { ToastProvider } from "./Toast"
import { vi } from "vitest"
it("reports dismissal to a controlled caller", async () => {
  const changed = vi.fn()
  render(
    <ToastProvider>
      <Toast open heading="Done" onOpenChange={changed} />
    </ToastProvider>,
  )
  ;(await screen.findByRole("button", { name: "Dismiss" })).click()
  expect(changed).toHaveBeenCalledWith(false)
})
