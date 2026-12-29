import { Alert } from "@johnlocke117/compass-ui"

import { useState } from "react"
function ExamplesList() {
  const [synced, set] = useState<string>()
  return (
    <div className="examples fields">
      {(["neutral", "info", "success", "warning", "error"] as const).map((tone) => (
        <div key={tone}>
          <Alert tone={tone} heading="Sync status" />
          <br />
          <Alert
            tone={tone}
            heading="Sync status"
            action={{ label: "Sync now", onClick: () => set(tone) }}
          >
            {synced === tone ? "Up to date." : "Review your changes."}
          </Alert>
        </div>
      ))}
    </div>
  )
}
export default { title: "Components/Feedback/Alert", component: Alert }
export const Examples = {
  render: () => <ExamplesList />,
}
