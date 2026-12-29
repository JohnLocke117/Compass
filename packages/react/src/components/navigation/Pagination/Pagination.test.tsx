import { render, screen } from "@testing-library/react"
import { expect, it } from "vitest"

import { Pagination } from "./Pagination"
it("keeps gaps and unavailable steps out of tab order", () => {
  render(<Pagination pages={[1, null, 4]} current={1} hrefForPage={String} next="/2" />)
  expect(screen.getAllByRole("link")).toHaveLength(4)
  expect(screen.getByRole("link", { name: "Previous page" }).hasAttribute("href")).toBe(false)
})
