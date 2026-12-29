import { Metric } from "@johnlocke117/compass-ui"
export default { title: "Components/Data display/Metric", component: Metric }
function Example() {
  return (
    <div className="examples fields">
      <Metric label="Completed exports" value="1,248">
        Up 12% over the last 7 days
      </Metric>
      <Metric label="Failed exports" value={0}>
        Last 24 hours
      </Metric>
    </div>
  )
}
export const Overview = { render: () => <Example /> }
