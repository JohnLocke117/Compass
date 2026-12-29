import { ToggleButton } from "@johnlocke117/compass-ui"
import { Pin } from "lucide-react"
export default { title: "Components/Actions/ToggleButton", component: ToggleButton }
export const Options = {
  render: () => (
    <div className="examples">
      {(["sm", "md", "lg"] as const).map((size) => (
        <p key={size}>
          <ToggleButton size={size}>Pin</ToggleButton>{" "}
          <ToggleButton size={size} leadingIcon={<Pin strokeWidth={1.75} />} defaultPressed>
            Pin item
          </ToggleButton>{" "}
          <ToggleButton size={size} icon={<Pin strokeWidth={1.75} />} aria-label="Pin document" />
        </p>
      ))}
      <ToggleButton disabled defaultPressed>
        Archived
      </ToggleButton>
    </div>
  ),
}
