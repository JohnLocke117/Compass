import { NavigationItem } from "@johnlocke117/compass-ui"
import { Folder } from "lucide-react"
export default { title: "Components/Navigation/NavigationItem" }
export const Examples = {
  render: () => (
    <div className="examples fields">
      {(["sm", "md", "lg"] as const).map((size) => (
        <NavigationItem key={size} size={size} href="#files" label="Files" icon={<Folder />} />
      ))}
      <NavigationItem
        current
        layout="count"
        href="#inbox"
        label="Inbox"
        icon={<Folder />}
        count={8}
      />
      <NavigationItem disabled icon={<Folder />} label="Private" />
      <NavigationItem
        layout="history"
        href="#history"
        label="Quarterly planning and an unusually long conversation title about next year's goals"
      />
      <NavigationItem layout="rail" href="#archive" icon={<Folder />} label="Archive" />
    </div>
  ),
}
