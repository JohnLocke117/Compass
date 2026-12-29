import { useState } from "react"
import { EmptyState, Button } from "@johnlocke117/compass-ui"
export default { title: "Components/Feedback/EmptyState", component: EmptyState }
function Example() {
  const [result, setResult] = useState("")
  return (
    <div className="examples fields">
      <EmptyState
        heading="No scheduled exports"
        action={<Button onClick={() => setResult("Schedule added")}>Add schedule</Button>}
      >
        Create a schedule to run this export automatically.
      </EmptyState>
      <span role="status">{result}</span>
      <EmptyState heading="No matches">Try a shorter search.</EmptyState>
    </div>
  )
}
export const Overview = { render: () => <Example /> }
