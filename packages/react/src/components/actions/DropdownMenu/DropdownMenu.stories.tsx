import { useState } from "react"
import { DropdownMenu, Button } from "@johnlocke117/compass-ui"
export default { title: "Components/Actions/DropdownMenu", component: DropdownMenu }
function Example() {
  const [result, setResult] = useState("")
  return (
    <div className="examples fields">
      <DropdownMenu
        trigger={<Button appearance="secondary">Export actions</Button>}
        menuLabel="Export actions"
        commands={["Download", "Duplicate", "Rename", "Archive"].map((label) => ({
          id: label,
          label,
          disabled: label === "Archive",
          onSelect: () => setResult(label),
        }))}
      />
      <span role="status">{result}</span>
    </div>
  )
}
export const Overview = { render: () => <Example /> }
