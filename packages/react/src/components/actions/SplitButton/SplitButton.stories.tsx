import { useState } from "react"
import { SplitButton } from "@johnlocke117/compass-ui"
export default { title: "Components/Actions/SplitButton", component: SplitButton }
function Exports() {
  const [result, setResult] = useState("")
  return (
    <div className="examples">
      {(["primary", "secondary", "soft"] as const).map((appearance) => (
        <div key={appearance} style={{ marginBlock: "var(--compass-space-16)" }}>
          <SplitButton
            appearance={appearance}
            menuLabel="Export options"
            commands={[
              { id: "text", label: "Plain text", onSelect: () => setResult("Text") },
              { id: "markdown", label: "Markdown", onSelect: () => setResult("Markdown") },
            ]}
            onClick={() => setResult("PDF")}
          >
            Export PDF
          </SplitButton>
        </div>
      ))}
      <output>{result}</output>
    </div>
  )
}
export const Commands = { render: () => <Exports /> }
