import { Tabs } from "@johnlocke117/compass-ui"
export default { title: "Components/Navigation/Tabs" }
export const Examples = {
  render: () => (
    <div className="examples fields">
      <Tabs
        label="Record"
        items={["Overview", "Activity", "Metrics", "Permissions", "History", "Settings"].map(
          (label) => ({
            label,
            value: label,
            disabled: label === "Activity",
            panel: label + " panel",
          }),
        )}
      />
    </div>
  ),
}
