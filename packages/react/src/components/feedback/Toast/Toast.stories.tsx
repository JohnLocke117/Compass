import { Toast } from "@johnlocke117/compass-ui"
import { useState } from "react"
import { Button, ToastProvider, type FeedbackTone } from "@johnlocke117/compass-ui"
function Demo() {
  const [current, set] = useState<FeedbackTone>()
  const [restored, restore] = useState(false)
  return (
    <ToastProvider duration={10000}>
      {(["neutral", "info", "success", "warning", "error"] as const).map((tone) => (
        <Button
          key={tone}
          onClick={() => {
            restore(false)
            set(tone)
          }}
        >
          Show {tone}
        </Button>
      ))}
      {current && (
        <Toast
          key={current}
          tone={current}
          heading="Archived"
          onOpenChange={(open) => {
            if (!open) set(undefined)
          }}
          {...(current === "neutral"
            ? {}
            : {
                action: {
                  label: "Undo",
                  altText: "Restore from archive",
                  onClick: () => restore(true),
                },
              })}
        >
          {current !== "neutral" ? "Available in your archive." : null}
        </Toast>
      )}
      {restored && <span>Restored</span>}
    </ToastProvider>
  )
}
export default { title: "Components/Feedback/Toast", component: Toast }
export const Examples = {
  render: () => (
    <div className="examples fields">
      <Demo />
    </div>
  ),
}
