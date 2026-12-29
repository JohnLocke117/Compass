import { Card } from "@johnlocke117/compass-ui"
import { Button } from "@johnlocke117/compass-ui"
const summary = {
  heading: "Weekly report",
  description: "Activity across all workspaces.",
  metadata: "Updated 12 minutes ago",
  status: { tone: "success", label: "Ready" },
} as const
export default { title: "Components/Surfaces/Card", component: Card }
export const Examples = {
  render: () => (
    <div className="examples fields">
      <Card {...summary} />
      <Card {...summary}>
        <Button size="sm">Open</Button>
        <Button size="sm" appearance="secondary">
          Share
        </Button>
      </Card>
      <Card {...summary} href="#report" destination="View report" />
    </div>
  ),
}
