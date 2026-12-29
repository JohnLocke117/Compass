import { Status } from "@johnlocke117/compass-ui"

export default { title: "Components/Feedback/Status", component: Status }
export const Examples = {
  render: () => (
    <div className="examples fields">
      {(["neutral", "info", "success", "warning", "error"] as const).map((tone) => (
        <div key={tone}>
          <Status tone={tone}>{tone}</Status>{" "}
          <Status tone={tone} size="sm">
            {tone}
          </Status>
        </div>
      ))}
    </div>
  ),
}
