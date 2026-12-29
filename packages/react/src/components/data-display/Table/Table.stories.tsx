import { Table, TableHeaderCell, TableCell, Link, Status } from "@johnlocke117/compass-ui"
export default { title: "Components/Data Display/Table" }
export const Examples = {
  render: () => (
    <div className="examples fields">
      {(["compact", "default", "touch"] as const).map((density, i) => (
        <Table caption={"Usage · " + density} key={density} density={density} pinFirstColumn>
          <thead>
            <tr>
              <TableHeaderCell>Worker</TableHeaderCell>
              <TableHeaderCell align="end">Jobs</TableHeaderCell>
              <TableHeaderCell>Health</TableHeaderCell>
            </tr>
          </thead>
          <tbody>
            <tr>
              <TableCell kind="identifier">worker-01</TableCell>
              <TableCell kind="number">0</TableCell>
              <TableCell>
                <Status size="sm" tone="warning">
                  Delayed
                </Status>
              </TableCell>
            </tr>
            <tr>
              <TableCell>
                <Link href="#worker">worker-02</Link>
              </TableCell>
              <TableCell kind="missing" />
              <TableCell kind="loading" />
            </tr>
            {i === 1 && (
              <tr>
                <TableCell kind="description" description="Night shift">
                  Backup
                </TableCell>
                <TableCell kind="number">18</TableCell>
                <TableCell>
                  <Status size="sm">Ready</Status>
                </TableCell>
              </tr>
            )}
          </tbody>
        </Table>
      ))}
    </div>
  ),
}
