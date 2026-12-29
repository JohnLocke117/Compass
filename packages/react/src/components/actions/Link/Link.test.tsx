import { render, screen } from "@testing-library/react"
import { it, expect } from "vitest"
import { Link } from "./Link"
it("preserves native navigation and keeps directional glyphs decorative", () => {
  render(
    <Link href="/guide" treatment="external" rel="author">
      Guide
    </Link>,
  )
  const link = screen.getByRole("link", { name: "Guide" })
  expect(link.getAttribute("href")).toBe("/guide")
  expect(link.getAttribute("target")).toBeNull()
  expect(link.getAttribute("rel")).toBe("author")
  expect(link.querySelector("svg")?.getAttribute("aria-hidden")).toBe("true")
})
