import { Dialog } from "@johnlocke117/compass-ui"
import { Button, TextField, Select } from "@johnlocke117/compass-ui"
export default { title: "Components/Surfaces/Dialog", component: Dialog }
export const Examples = {
  render: () => (
    <div className="examples fields">
      <Dialog.Root>
        <Dialog.Trigger>
          <Button>Edit report</Button>
        </Dialog.Trigger>
        <Dialog.Content
          heading="Report settings"
          footer={
            <>
              <Dialog.Close>
                <Button appearance="secondary" size="sm">
                  Cancel
                </Button>
              </Dialog.Close>
              <Dialog.Close>
                <Button size="sm">Save</Button>
              </Dialog.Close>
            </>
          }
        >
          <TextField label="Title" defaultValue="Weekly report" />
          <Select
            label="Format"
            defaultValue="pdf"
            options={[
              { label: "PDF", value: "pdf" },
              { label: "Text", value: "text" },
            ]}
          />
        </Dialog.Content>
      </Dialog.Root>
      <Dialog.Root>
        <Dialog.Trigger>
          <Button appearance="secondary">Delete report</Button>
        </Dialog.Trigger>
        <Dialog.Content
          confirmation
          heading="Delete weekly report?"
          description="The report and all its revisions will be permanently deleted."
          footer={
            <>
              <Dialog.Close>
                <Button size="sm" appearance="secondary">
                  Cancel
                </Button>
              </Dialog.Close>
              <Dialog.Close>
                <Button size="sm" intent="destructive">
                  Delete report
                </Button>
              </Dialog.Close>
            </>
          }
        />
      </Dialog.Root>
      <Dialog.Root>
        <Dialog.Trigger>
          <Button appearance="secondary">Long form</Button>
        </Dialog.Trigger>
        <Dialog.Content
          heading="Sections"
          footer={
            <Dialog.Close>
              <Button size="sm">Save</Button>
            </Dialog.Close>
          }
        >
          {Array.from({ length: 12 }, (_, i) => (
            <TextField key={i} label={"Section " + (i + 1)} />
          ))}
        </Dialog.Content>
      </Dialog.Root>
    </div>
  ),
}
