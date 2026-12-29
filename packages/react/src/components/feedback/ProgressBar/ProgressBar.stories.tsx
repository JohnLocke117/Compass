import { ProgressBar } from "@johnlocke117/compass-ui"

export default { title: "Components/Feedback/ProgressBar", component: ProgressBar }
export const Examples = {
  render: () => (
    <div className="examples fields">
      {(["linear", "low-wave"] as const).map((shape) => (
        <div key={shape} style={{ display: "grid", gap: 12, maxWidth: 360 }}>
          <ProgressBar shape={shape} aria-label="Uploading" value={60} />
          <ProgressBar shape={shape} aria-label="Connecting" state="indeterminate" />
          <ProgressBar shape={shape} aria-label="Paused" state="paused" value={50} />
          <ProgressBar shape={shape} aria-label="Upload failed" state="error" value={40} />
          <ProgressBar shape={shape} aria-label="Uploaded" state="complete" />
        </div>
      ))}
    </div>
  ),
}
