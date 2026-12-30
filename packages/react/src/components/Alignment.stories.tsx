import { useState } from "react"
import { ArrowUp, Archive, Box, Pencil, Search, Trash, Settings, LogOut } from "lucide-react"
import {
  IconButton,
  Button,
  DropdownMenu,
  EmptyState,
  Select,
  TextArea,
} from "@johnlocke117/compass-ui"
export default { title: "Patterns/Composition" }
function Example() {
  const [notes, setNotes] = useState("")
  const [status, setStatus] = useState("")
  return (
    <div className="examples fields">
      <div style={{ display: "flex", gap: "var(--compass-space-12)", flexWrap: "wrap" }}>
        <DropdownMenu
          menuLabel="Document actions"
          trigger={<Button>Actions</Button>}
          side="right"
          align="start"
          commands={[
            {
              id: "rename",
              label: "Rename",
              icon: <Pencil />,
              onSelect: () => setStatus("Renamed"),
            },
            {
              id: "archive",
              label: "Archive",
              icon: <Archive />,
              onSelect: () => setStatus("Archived"),
            },
            {
              id: "delete",
              label: "Delete",
              icon: <Trash />,
              intent: "destructive",
              separatorBefore: true,
              onSelect: () => setStatus("Deleted"),
            },
          ]}
        />
        <DropdownMenu
          menuLabel="Account actions"
          heading="Account"
          trigger={<Button appearance="quiet">Account</Button>}
          commands={[
            {
              id: "settings",
              label: "Settings",
              icon: <Settings />,
              onSelect: () => setStatus("Settings"),
            },
            {
              id: "signout",
              label: "Sign out",
              icon: <LogOut />,
              onSelect: () => setStatus("Sign out"),
            },
          ]}
        />
      </div>
      <EmptyState
        layout="centered"
        icon={<Search />}
        heading="No matches"
        action={
          <Button appearance="secondary" onClick={() => setStatus("Cleared")}>
            Clear search
          </Button>
        }
      >
        Try another search.
      </EmptyState>
      <div
        role="group"
        aria-label="Note editor"
        style={{
          boxSizing: "border-box",
          minWidth: 0,
          padding:
            "var(--compass-space-8) var(--compass-space-12) var(--compass-space-12) var(--compass-space-20)",
          borderRadius: "var(--compass-radius-md)",
          background: "var(--compass-color-bg-surface)",
          boxShadow:
            "inset 0 0 0 var(--compass-border-width-default) var(--compass-color-border-subtle)",
        }}
      >
        <TextArea
          value={notes}
          onChange={(e) => setNotes(e.currentTarget.value)}
          label="Notes"
          hideLabel
          placeholder="Add notes"
          appearance="embedded"
          rows={1}
          autoGrow
        />
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "flex-end",
            gap: "var(--compass-space-12)",
            marginTop: "var(--compass-space-12)",
          }}
        >
          <Select
            label="Format"
            hideLabel
            appearance="quiet"
            side="top"
            align="end"
            panelWidth={224}
            leadingIcon={<Box />}
            defaultValue="plain"
            options={[
              { value: "plain", label: "Plain text" },
              { value: "html", label: "HTML" },
              { value: "md", label: "Markdown" },
            ]}
          />
          <IconButton
            aria-label="Submit note"
            appearance="primary"
            disabled={!notes.trim()}
            icon={<ArrowUp />}
            onClick={() => {
              setNotes("")
              setStatus("Submitted")
            }}
          />
        </div>
      </div>
      <EmptyState
        layout="onboarding"
        icon={<Box />}
        heading="Connect a source"
        action={<Button onClick={() => setStatus("Connected")}>Connect</Button>}
      >
        Choose a source and configure access
        <br />
        to start importing.
      </EmptyState>
      <span role="status">{status}</span>
    </div>
  )
}
export const Compact = { render: () => <Example /> }
