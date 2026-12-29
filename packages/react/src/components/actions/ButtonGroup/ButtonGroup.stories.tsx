import { ButtonGroup, Button } from "@johnlocke117/compass-ui"
import { AlignLeft, AlignRight, AlignCenter } from "lucide-react"
const options = [
  { value: "day", label: "Day" },
  { value: "week", label: "Week" },
  { value: "year", label: "Year" },
]
export default { title: "Components/Actions/ButtonGroup", component: ButtonGroup }
export const Groups = {
  render: () => (
    <div className="examples">
      {(["joined", "compact", "separated"] as const).map((layout) => (
        <p key={layout}>
          <ButtonGroup
            type="single"
            aria-label={"Period " + layout}
            options={options}
            layout={layout}
            defaultValue="week"
          />
        </p>
      ))}
      <p>
        <ButtonGroup
          type="multiple"
          size="sm"
          aria-label="Formats"
          options={[
            { label: "Bold", value: "bold" },
            { label: "Italic", value: "italic" },
            { label: "Code", value: "code", disabled: true },
          ]}
        />
      </p>
      <p>
        <ButtonGroup
          type="single"
          layout="compact"
          aria-label="Alignment"
          defaultValue="left"
          options={[
            { value: "left", label: "Left", icon: <AlignLeft /> },
            { value: "center", label: "Center", icon: <AlignCenter /> },
            { value: "right", label: "Right", icon: <AlignRight /> },
          ]}
        />
      </p>
      <ButtonGroup aria-label="Editing">
        <Button appearance="secondary">Undo</Button>
        <Button appearance="secondary">Redo</Button>
      </ButtonGroup>
    </div>
  ),
}
