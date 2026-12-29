import { Drawer } from "@johnlocke117/compass-ui"
import { Button, Link, Status } from "@johnlocke117/compass-ui"
export default { title: "Components/Surfaces/Drawer", component: Drawer }
export const Examples = {
  render: () => (
    <div className="examples fields">
      {(["left", "right", "bottom"] as const).map((placement) => (
        <Drawer.Root key={placement}>
          <Drawer.Trigger>
            <Button>Open {placement}</Button>
          </Drawer.Trigger>
          <Drawer.Content
            placement={placement}
            heading={placement === "left" ? "Workspace" : "Report details"}
            footer={
              <Drawer.Close>
                <Button size="sm">Done</Button>
              </Drawer.Close>
            }
          >
            {placement === "left" ? (
              <nav>
                <Link href="#reports">Reports</Link>
              </nav>
            ) : (
              <Status tone="success">Published</Status>
            )}
          </Drawer.Content>
        </Drawer.Root>
      ))}
    </div>
  ),
}
