import { Popover } from "@johnlocke117/compass-ui"
import { Button, Checkbox } from "@johnlocke117/compass-ui"
export default { title: "Components/Surfaces/Popover", component: Popover }
export const Examples = {
  render: () => (
    <div className="examples fields">
      {(["details", "options", "commands"] as const).map((layout) => (
        <Popover.Root key={layout}>
          <Popover.Trigger>
            <Button>Show {layout}</Button>
          </Popover.Trigger>
          <Popover.Content heading="Report" layout={layout}>
            {layout === "details"
              ? "Last updated yesterday"
              : layout === "options"
                ? ["Daily", "Weekly", "Monthly"].map((label) => (
                    <label key={label}>
                      <Checkbox /> {label}
                    </label>
                  ))
                : ["Copy", "Download", "Print"].map((label) => (
                    <Popover.Close key={label}>
                      <Button appearance="quiet">{label}</Button>
                    </Popover.Close>
                  ))}
          </Popover.Content>
        </Popover.Root>
      ))}
    </div>
  ),
}
