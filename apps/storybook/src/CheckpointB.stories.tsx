import { useState } from "react"
import {
  Alert,
  Button,
  Card,
  Dialog,
  Drawer,
  InlineMessage,
  Popover,
  ProgressBar,
  Select,
  Skeleton,
  Spinner,
  Status,
  Toast,
  ToastProvider,
  Tooltip,
} from "@johnlocke117/compass-ui"
export default { title: "Patterns/Checkpoint B" }

function Activity() {
  const [done, setDone] = useState(false)
  const [events, add] = useState<number[]>([])
  return (
    <div className="examples fields">
      <ToastProvider>
        <Card
          heading="Monthly export"
          description="12 of 20 files prepared"
          metadata="Updated just now"
          status={{ tone: "info", label: "Preparing" }}
        >
          <Drawer.Root>
            <Drawer.Trigger>
              <Button size="sm">View files</Button>
            </Drawer.Trigger>
            <Drawer.Content heading="Export files">
              <Status tone="success">12 ready</Status>
              <Skeleton shape="rectangle" />
              <InlineMessage>Loading previews</InlineMessage>
            </Drawer.Content>
          </Drawer.Root>
          <Tooltip label="Queue a background export">
            <Button
              size="sm"
              appearance="secondary"
              onClick={() => add((list) => [...list, list.length + 1])}
            >
              Queue copy
            </Button>
          </Tooltip>
        </Card>
        <ProgressBar value={60} aria-label="Export progress" />
        <InlineMessage tone="info">Keep working while files are prepared.</InlineMessage>
        <ProgressBar state="indeterminate" shape="low-wave" aria-label="Preparing preview" />
        <div>
          <Spinner /> Preparing preview
        </div>
        {done ? (
          <Alert role="status" heading="Connection restored" tone="success" />
        ) : (
          <Alert
            heading="Upload paused"
            tone="warning"
            action={{ label: "Retry", onClick: () => setDone(true) }}
          >
            Check your connection and try again.
          </Alert>
        )}
        {events.map((n) => (
          <Toast key={n} heading={"Copy queued " + n} duration={30000} tone="success">
            Track progress in activity.
          </Toast>
        ))}
      </ToastProvider>
    </div>
  )
}
export const ExportActivity = { render: () => <Activity /> }

function Access() {
  const [saved, setSaved] = useState(false)
  const [open, setOpen] = useState(false)
  return (
    <div className="examples fields">
      <ToastProvider>
        <Card
          heading="Report access"
          metadata="Owner · Morgan Lee"
          description="Manage who can read this report."
          status={{ tone: "neutral", label: "Private" }}
        >
          <Dialog.Root open={open} onOpenChange={setOpen}>
            <Dialog.Trigger>
              <Button size="sm">Edit access</Button>
            </Dialog.Trigger>
            <Dialog.Content
              heading="Edit access"
              footer={
                <>
                  <Dialog.Close>
                    <Button size="sm" appearance="secondary">
                      Cancel
                    </Button>
                  </Dialog.Close>
                  <Button size="sm" onClick={() => setOpen(false)}>
                    Done
                  </Button>
                </>
              }
            >
              <Select
                label="Audience"
                defaultValue="me"
                options={[
                  { label: "Only me", value: "me" },
                  { label: "My team", value: "team" },
                ]}
              />
              <Button appearance="secondary" onClick={() => setSaved(true)}>
                Queue reminder
              </Button>
              {saved && <InlineMessage tone="success">Reminder queued</InlineMessage>}
            </Dialog.Content>
          </Dialog.Root>
          <Popover.Root>
            <Popover.Trigger>
              <Button appearance="secondary" size="sm">
                Details
              </Button>
            </Popover.Trigger>
            <Popover.Content heading="Permissions">Only the owner can edit access.</Popover.Content>
          </Popover.Root>
        </Card>
        <Toast open={saved} onOpenChange={setSaved} tone="success" heading="Reminder scheduled" />
        <Card
          heading="Sharing history"
          description="See who has viewed the report."
          metadata="Last 30 days"
          href="#activity"
          destination="View activity"
        />
      </ToastProvider>
    </div>
  )
}
export const AccessSettings = { render: () => <Access /> }
