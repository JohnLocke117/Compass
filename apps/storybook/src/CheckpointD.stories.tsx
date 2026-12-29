import { useId, useState } from "react"
import {
  Button,
  CompassScope,
  Combobox,
  Dialog,
  NavigationItem,
  Table,
  TableCell,
  TableHeaderCell,
  TextArea,
  Toast,
  ToastProvider,
  useCompass,
} from "@johnlocke117/compass-ui"
import { Folder } from "lucide-react"
import s from "./Checkpoint.module.css"

export default { title: "Patterns/Checkpoint D" }
const options = [
  { value: "team", label: "Team" },
  { value: "private", label: "Only me" },
]

function Review() {
  const id = useId()
  const { resolvedMode } = useCompass()
  const [open, setOpen] = useState(false)
  const [saved, setSaved] = useState(false)
  const [audience, setAudience] = useState("team")
  const [note, setNote] = useState("")
  return (
    <div className="examples fields">
      {/* A shared viewport can sit outside a local mode override. */}
      <CompassScope mode={resolvedMode === "light" ? "dark" : "light"}>
        <ToastProvider>
          <CompassScope mode={resolvedMode}>
            <div className={s.review}>
              <nav aria-label="Workspace">
                <NavigationItem label="Documents" icon={<Folder />} href={"#" + id} current />
              </nav>
              <Table id={id} caption="Shared documents" pinFirstColumn>
                <thead>
                  <tr>
                    <TableHeaderCell>Document</TableHeaderCell>
                    <TableHeaderCell>Audience</TableHeaderCell>
                    <TableHeaderCell>Action</TableHeaderCell>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <TableCell>Plan</TableCell>
                    <TableCell>
                      {options.find((option) => option.value === audience)?.label}
                    </TableCell>
                    <TableCell kind="action">
                      <Dialog.Root open={open} onOpenChange={setOpen}>
                        <Dialog.Trigger>
                          <Button size="sm" appearance="secondary" aria-label="Edit Plan">
                            Edit
                          </Button>
                        </Dialog.Trigger>
                        <Dialog.Content heading="Edit Plan">
                          <form
                            className={s.form}
                            onSubmit={(event) => {
                              event.preventDefault()
                              const data = new FormData(event.currentTarget)
                              setAudience(String(data.get("audience")))
                              setNote(String(data.get("note")))
                              setOpen(false)
                              setSaved(true)
                            }}
                          >
                            <Combobox
                              name="audience"
                              label="Audience"
                              options={options}
                              required
                              defaultValue={audience}
                            />
                            <TextArea
                              name="note"
                              label="Note"
                              message="Visible to editors"
                              maxLength={80}
                              defaultValue={note}
                            />
                            <div className={s.row}>
                              <Dialog.Close>
                                <Button appearance="secondary">Cancel</Button>
                              </Dialog.Close>
                              <Button type="submit">Save</Button>
                            </div>
                          </form>
                        </Dialog.Content>
                      </Dialog.Root>
                    </TableCell>
                  </tr>
                </tbody>
              </Table>
              <Toast open={saved} heading="Plan saved" tone="success" onOpenChange={setSaved} />
            </div>
          </CompassScope>
        </ToastProvider>
      </CompassScope>
    </div>
  )
}
export const DocumentAccess = { render: () => <Review /> }
