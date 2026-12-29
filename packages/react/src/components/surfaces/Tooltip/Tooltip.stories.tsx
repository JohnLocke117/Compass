import { Tooltip } from "@johnlocke117/compass-ui"
import { Button } from "@johnlocke117/compass-ui"
export default { title: "Components/Surfaces/Tooltip", component: Tooltip }
export const Examples = {
  render: () => (
    <div className="examples fields">
      {(["top", "bottom", "left", "right"] as const).map((side) => (
        <div key={side} style={{ textAlign: "center", padding: 16 }}>
          <Tooltip side={side} label="Copy address">
            <Button appearance="secondary">{side}</Button>
          </Tooltip>
        </div>
      ))}
    </div>
  ),
}
