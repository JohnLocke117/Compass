import { Drawer, Button, NavigationGroup, NavigationItem } from "@johnlocke117/compass-ui"
export default { title: "Components/Navigation/NavigationGroup" }
export const Examples = {
  render: () => (
    <div className="examples fields">
      <NavigationGroup label="Library" defaultOpen>
        <NavigationItem layout="history" current label="Drafts" href="#drafts" />
      </NavigationGroup>
      <NavigationGroup label="Teams" disabled>
        None
      </NavigationGroup>
    </div>
  ),
}

import { useRef, useState } from "react"
import { Folder } from "lucide-react"

function MobileMenu() {
  const heading = useRef<HTMLHeadingElement>(null)
  const navigating = useRef(false)
  const [route, setRoute] = useState("Drafts")
  const [open, setOpen] = useState(false)
  return (
    <div className="examples fields">
      <Drawer.Root open={open} onOpenChange={setOpen}>
        <Drawer.Trigger>
          <Button
            onFocus={() => {
              // Ordinary dismissal restores the menu button. Navigation continues to the heading.
              if (navigating.current) {
                navigating.current = false
                heading.current?.focus()
              }
            }}
          >
            Menu
          </Button>
        </Drawer.Trigger>
        <Drawer.Content placement="left" heading="Browse">
          <nav aria-label="Documents">
            {["Drafts", "Archive"].map((name) => (
              <NavigationItem
                key={name}
                label={name}
                size="lg"
                icon={<Folder />}
                current={name === route}
                href={"#" + name.toLowerCase()}
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
                  e.preventDefault()
                  navigating.current = true
                  setRoute(name)
                  setOpen(false)
                }}
              />
            ))}
          </nav>
        </Drawer.Content>
      </Drawer.Root>
      <h2 ref={heading} tabIndex={-1}>
        {route}
      </h2>
    </div>
  )
}
export const LeadingDrawer = { render: () => <MobileMenu /> }
