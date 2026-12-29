import { render, screen } from "@testing-library/react"
import { expect, it } from "vitest"

import { NavigationItem } from "./NavigationItem"
it("distinguishes a named rail route from a disabled link", () => {
  render(
    <>
      <NavigationItem layout="rail" icon={<svg />} label="Inbox" href="/inbox" current />
      <NavigationItem disabled icon={<svg />} label="Outbox" />
    </>,
  )
  expect(screen.getByRole("link", { name: "Inbox" }).getAttribute("aria-current")).toBe("page")
  expect(screen.getByText("Outbox").closest("a")?.hasAttribute("href")).toBe(false)
})
