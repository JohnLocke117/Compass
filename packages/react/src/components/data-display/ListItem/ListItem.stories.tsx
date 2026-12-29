import { ListItem, Button, Status } from "@johnlocke117/compass-ui"
import { Folder } from "lucide-react"
export default { title: "Components/Data Display/ListItem" }
export const Examples = {
  render: () => (
    <div className="examples fields">
      <ul style={{ padding: 0 }} role="list">
        <ListItem label="Reports" trailing="12 files" />
        <ListItem
          label="Drafts"
          description="Private documents"
          trailing={<Status size="sm">Local</Status>}
        />
        <ListItem
          leadingIcon={<Folder />}
          label="Exports"
          description="Prepared yesterday"
          trailing={
            <Status tone="success" size="sm">
              Ready
            </Status>
          }
        />
        <ListItem
          href="#archive"
          label="Archive"
          description="Older files"
          trailing={<Button size="sm">Restore</Button>}
        />
      </ul>
    </div>
  ),
}
