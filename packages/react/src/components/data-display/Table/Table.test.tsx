import { render, screen } from "@testing-library/react"
import { expect, it } from "vitest"
import userEvent from "@testing-library/user-event"
import { Table, TableHeaderCell, TableCell } from "./Table"
it("requests sorting without changing the supplied order", async () => {
  const user = userEvent.setup()
  let result = ""
  render(
    <Table caption="Jobs">
      <thead>
        <tr>
          <TableHeaderCell sort="ascending" onSort={(v) => (result = v)}>
            Count
          </TableHeaderCell>
        </tr>
      </thead>
      <tbody>
        <tr>
          <TableCell kind="number">0</TableCell>
        </tr>
        <tr>
          <TableCell kind="missing" />
        </tr>
      </tbody>
    </Table>,
  )
  await user.click(screen.getByRole("button"))
  expect(result).toBe("descending")
  expect(screen.getByRole("columnheader").getAttribute("aria-sort")).toBe("ascending")
  expect(screen.getByText("0")).toBeTruthy()
  expect(screen.getByText("Not available")).toBeTruthy()
})
