import { useState } from "react"
import { Archive, Box, Search, Trash } from "lucide-react"
import { Button, DropdownMenu, EmptyState, Select, TextArea } from "@johnlocke117/compass-ui"
export default { title: "Patterns/Composition" }
function Example() {
  const [status, setStatus] = useState("")
  return (
    <div className="examples fields">
      <DropdownMenu
        menuLabel="Document actions"
        trigger={<Button>Actions</Button>}
        side="right"
        align="start"
        commands={[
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
      <TextArea
        label="Notes"
        hideLabel
        placeholder="Add notes"
        appearance="embedded"
        rows={1}
        autoGrow
      />
      <Select
        label="Format"
        hideLabel
        size="sm"
        appearance="quiet"
        side="top"
        align="end"
        panelWidth={224}
        leadingIcon={<Box />}
        defaultValue="plain"
        options={[
          { value: "plain", label: "Plain text" },
          { value: "md", label: "Markdown" },
        ]}
      />
      <span role="status">{status}</span>
    </div>
  )
}
export const Compact = { render: () => <Example /> }
