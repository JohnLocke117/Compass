import { render, screen } from "@testing-library/react"
import { expect, it } from "vitest"

import { Breadcrumbs } from "./Breadcrumbs"
it("keeps the parent and current text", () => {
  render(
    <Breadcrumbs
      collapse
      ancestors={[
        { label: "Home", href: "/" },
        { label: "Files", href: "/files" },
      ]}
      current="Draft"
    />,
  )
  expect(screen.getByRole("link").textContent).toBe("Files")
  expect(screen.getByText("Draft").getAttribute("aria-current")).toBe("page")
})
