import { InlineMessage } from "@johnlocke117/compass-ui"

export default { title: "Components/Feedback/InlineMessage", component: InlineMessage }
export const Examples = {
  render: () => (
    <div className="examples fields">
      {(["neutral", "info", "success", "warning", "error"] as const).map((tone) => (
        <div key={tone}>
          <InlineMessage tone={tone}>Sync update · {tone}</InlineMessage>
        </div>
      ))}
    </div>
  ),
}
