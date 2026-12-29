import { KeyValueItem, Link, Status } from "@johnlocke117/compass-ui"
export default { title: "Components/Data Display/KeyValueItem" }
export const Examples = {
  render: () => (
    <div className="examples fields">
      <dl>
        <KeyValueItem label="Queue">Daily</KeyValueItem>
        <KeyValueItem label="Run" kind="identifier">
          run-2026-12-01
        </KeyValueItem>
        <KeyValueItem label="State">
          <Status tone="success" size="sm">
            Complete
          </Status>
        </KeyValueItem>
        <KeyValueItem label="Details">
          <Link href="#log">View log</Link>
        </KeyValueItem>
        <KeyValueItem label="Owner" kind="missing" />
        <KeyValueItem label="Archive" layout="stacked" kind="identifier">
          daily-archive-with-a-long-unbroken-identifier-001
        </KeyValueItem>
      </dl>
    </div>
  ),
}
