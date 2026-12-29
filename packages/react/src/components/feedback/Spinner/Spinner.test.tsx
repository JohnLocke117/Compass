import { render, screen } from "@testing-library/react"
import { it, expect } from "vitest"
import { Spinner } from "./Spinner"
it("only announces named spinners", () => {
  render(
    <>
      <Spinner />
      <Spinner aria-label="Loading" />
    </>,
  )
  expect(screen.getAllByRole("status")).toHaveLength(1)
  expect(screen.getByRole("status", { name: "Loading" })).toBeTruthy()
})
