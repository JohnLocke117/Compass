import { useId, useState } from "react"
import {
  Button,
  TextField,
  Combobox,
  Select,
  ChoiceRow,
  Checkbox,
  Radio,
  Drawer,
  NavigationItem,
  NavigationGroup,
  DropdownMenu,
  Disclosure,
  Metric,
  CodeBlock,
  EmptyState,
  InlineMessage,
} from "@johnlocke117/compass-ui"
import { FileText, Settings, Download } from "lucide-react"
import s from "./Workspace.module.css"
import form from "./Checkpoint.module.css"
export default { title: "Patterns/Workspace" }

const teams = [
  { value: "north", label: "North" },
  { value: "south", label: "South" },
]
function Schedule() {
  const id = useId()
  const [message, setMessage] = useState("")
  const [available, setAvailable] = useState(true)
  const options = available ? teams : teams.slice(1)
  return (
    <form
      className={form.form}
      onReset={() => {
        setMessage("")
        setAvailable(true)
      }}
      onSubmit={(e) => {
        e.preventDefault()
        const data = new FormData(e.currentTarget)
        setMessage("Scheduled for " + data.get("team") + " · " + data.get(id + "-frequency"))
      }}
    >
      <TextField label="Schedule name" name="title" required defaultValue="Weekly report" />
      <Combobox
        label="Team"
        name="team"
        options={options}
        required
        message="Choose a team from the list."
      />
      <Select label="Owner" name="owner" options={options} defaultValue="north" required />
      <ChoiceRow
        control={
          <Checkbox checked={!available} onChange={(e) => setAvailable(!e.target.checked)} />
        }
      >
        Hide North
      </ChoiceRow>
      <fieldset>
        <legend>Frequency</legend>
        {["Daily", "Weekly"].map((value) => (
          <ChoiceRow
            key={value}
            control={
              <Radio name={id + "-frequency"} value={value} defaultChecked={value === "Weekly"} />
            }
          >
            {value}
          </ChoiceRow>
        ))}
      </fieldset>
      <div className={form.row}>
        <Button type="submit">Schedule</Button>
        <Button type="reset" appearance="quiet">
          Reset
        </Button>
      </div>
      <span role="status">{message}</span>
    </form>
  )
}
export const Scheduling = {
  render: () => (
    <div className="examples fields">
      <Schedule />
    </div>
  ),
}

function Workspace() {
  const id = useId()
  const [section, select] = useState("Exports")
  const [open, setOpen] = useState(false)
  const [result, setResult] = useState("")
  const [editing, edit] = useState(false)
  const links = (
    <nav aria-label="Library">
      <NavigationGroup label="Library" defaultOpen>
        {["Exports", "Reports", "Settings"].map((label, i) => (
          <NavigationItem
            key={label}
            icon={
              [<Download key="export" />, <FileText key="reports" />, <Settings key="settings" />][
                i
              ]!
            }
            label={label}
            current={section === label}
            href={"#" + id}
            onClick={(e) => {
              e.preventDefault()
              select(label)
              setOpen(false)
            }}
          />
        ))}
      </NavigationGroup>
    </nav>
  )
  return (
    <div className={"examples " + s.workspace}>
      <div className={s.sidebar}>{links}</div>
      <div className={s.mobile}>
        <Drawer.Root open={open} onOpenChange={setOpen}>
          <Drawer.Trigger>
            <Button appearance="secondary">Library</Button>
          </Drawer.Trigger>
          <Drawer.Content heading="Workspace" placement="left">
            {links}
          </Drawer.Content>
        </Drawer.Root>
      </div>
      <section id={id} className={form.form}>
        <header className={form.row}>
          <h2>{section}</h2>
          {section === "Exports" && (
            <DropdownMenu
              trigger={
                <Button appearance="secondary" size="sm">
                  Actions
                </Button>
              }
              menuLabel="Export actions"
              commands={[
                { id: "duplicate", label: "Duplicate", onSelect: () => setResult("Copy created") },
                {
                  id: "archive",
                  label: "Archive",
                  disabled: true,
                  onSelect: () => setResult("Archived"),
                },
              ]}
            />
          )}
        </header>
        {section === "Exports" ? (
          <>
            <span role="status">{result}</span>
            <Metric label="Completed exports" value="1,248">
              Up 12% over the last 7 days
            </Metric>
            <Disclosure label="Export details" defaultOpen>
              CSV / Updated today at 09:40 UTC
            </Disclosure>
            <CodeBlock label="Command" copyable>
              export --format csv
            </CodeBlock>
            {editing ? (
              <Schedule />
            ) : (
              <EmptyState
                heading="No scheduled exports"
                action={<Button onClick={() => edit(true)}>Add schedule</Button>}
              >
                Create a schedule to run this export automatically.
              </EmptyState>
            )}
          </>
        ) : section === "Reports" ? (
          <EmptyState heading="No reports">Create an export to get started.</EmptyState>
        ) : (
          <Disclosure label="Preferences">
            <ChoiceRow control={<Checkbox />}>Email a copy</ChoiceRow>
          </Disclosure>
        )}
      </section>
    </div>
  )
}
export const Activity = { render: () => <Workspace /> }

function Job() {
  const [state, set] = useState<"idle" | "pending" | "failed" | "done">("idle")
  const pending = state === "pending"
  async function run() {
    if (pending) return
    set("pending")
    await new Promise((resolve) => setTimeout(resolve, 500))
    set(state === "failed" ? "done" : "failed")
  }
  return (
    <div className="examples fields">
      <Button onClick={run} aria-disabled={pending} aria-busy={pending}>
        {state === "failed" ? "Retry" : "Run export"}
      </Button>
      <div role="status">
        {pending ? (
          "Exporting…"
        ) : state === "failed" ? (
          <InlineMessage tone="error">Connection lost. Retry the export.</InlineMessage>
        ) : state === "done" ? (
          <InlineMessage tone="success">Export complete</InlineMessage>
        ) : null}
      </div>
    </div>
  )
}
export const Retry = { render: () => <Job /> }

export const Hierarchy = {
  render: () => (
    <div className="examples fields">
      <h2>Export activity</h2>
      <Metric label="Completed exports" value="1,248">
        Last 7 days
      </Metric>
      <Disclosure defaultOpen label="Breakdown by format">
        <dl className={s.legend}>
          {["CSV", "JSON", "PDF"].map((format, i) => (
            <div key={format}>
              <dt>{format}</dt>
              <dd>{[748, 400, 100][i]}</dd>
            </div>
          ))}
        </dl>
      </Disclosure>
    </div>
  ),
}
