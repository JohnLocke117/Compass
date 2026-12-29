import { useState } from "react"
import {
  Button,
  ButtonGroup,
  Checkbox,
  ChoiceRow,
  Combobox,
  FieldMessage,
  Link,
  NumberInput,
  PasswordInput,
  Radio,
  SearchInput,
  Select,
  SplitButton,
  Switch,
  TextArea,
  TextField,
  ToggleButton,
} from "@johnlocke117/compass-ui"
import styles from "./Checkpoint.module.css"
export default { title: "Patterns/Checkpoint A" }

const formats = [
  { label: "PDF", value: "pdf" },
  { label: "Text", value: "txt" },
  { label: "CSV", value: "csv" },
]
const people = [
  { label: "Avery Chen", value: "avery" },
  { label: "Sam Rivera", value: "sam" },
  { label: "Taylor Morgan", value: "taylor" },
]
function Report() {
  const [result, setResult] = useState("")
  return (
    <form
      className={"examples " + styles.form}
      onSubmit={(e) => {
        e.preventDefault()
        const data = new FormData(e.currentTarget)
        setResult(
          "Prepared " +
            String(data.get("title")) +
            " (" +
            String(data.get("format")).toUpperCase() +
            ")",
        )
      }}
      onReset={() => setResult("")}
    >
      <header className={styles.row}>
        <h2>Report settings</h2>
        <Link href="https://example.org" treatment="external">
          Help
        </Link>
      </header>
      <TextField name="title" label="Report name" required defaultValue="Weekly summary" />
      <div className={styles.pair}>
        <Select name="format" label="Format" options={formats} defaultValue="pdf" />
        <NumberInput name="copies" label="Copies" stepper min={1} max={10} defaultValue={1} />
      </div>
      <Combobox name="recipient" label="Recipient" options={people} defaultValue="avery" />
      <TextArea
        name="note"
        label="Cover note"
        optional
        maxLength={160}
        defaultValue="Here are the highlights from this week."
      />
      <fieldset>
        <legend>Delivery</legend>
        <div className={styles.row}>
          <ChoiceRow control={<Radio name="delivery" value="email" defaultChecked />}>
            Email
          </ChoiceRow>
          <ChoiceRow control={<Radio name="delivery" value="download" />}>Download</ChoiceRow>
        </div>
        <ChoiceRow control={<Checkbox name="charts" defaultChecked />}>Include charts</ChoiceRow>
        <ChoiceRow control={<Switch name="preview" />}>Preview before sending</ChoiceRow>
      </fieldset>
      <PasswordInput
        label="Document password"
        name="password"
        optional
        autoComplete="new-password"
      />
      <div className={styles.row}>
        <SplitButton
          type="submit"
          menuLabel="More report actions"
          commands={[
            {
              id: "preview",
              label: "Preview draft",
              onSelect: () => setResult("Preview selected"),
            },
            {
              id: "copy",
              label: "Duplicate draft",
              onSelect: () => setResult("Duplicate selected"),
            },
          ]}
        >
          Prepare report
        </SplitButton>
        <Button type="reset" appearance="secondary">
          Reset
        </Button>
      </div>
      <output>{result}</output>
    </form>
  )
}
export const ReportSettings = { render: () => <Report /> }

const documents = [
  { title: "Launch notes", category: "Notes", starred: true },
  { title: "April research", category: "Reports", starred: false },
  { title: "Design review", category: "Notes", starred: false },
]
function Library() {
  const [query, setQuery] = useState("")
  const [category, setCategory] = useState("All")
  const [starred, setStarred] = useState(false)
  const filtered = documents.filter(
    (d) =>
      (!starred || d.starred) &&
      (category === "All" || category === d.category) &&
      d.title.toLowerCase().includes(query.toLowerCase()),
  )
  return (
    <section className={"examples " + styles.form}>
      <h2>Document library</h2>
      <SearchInput
        label="Search documents"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Find by title"
      />
      <div className={styles.row}>
        <ButtonGroup
          aria-label="Type"
          type="single"
          value={category}
          onValueChange={setCategory}
          options={["All", "Notes", "Reports"].map((label) => ({ value: label, label }))}
        />
        <ToggleButton pressed={starred} onPressedChange={setStarred}>
          Starred
        </ToggleButton>
      </div>
      <FieldMessage role="status">
        {filtered.length} matching {filtered.length === 1 ? "document" : "documents"}
      </FieldMessage>
      <ul>
        {filtered.map((d) => (
          <li key={d.title}>{d.title}</li>
        ))}
      </ul>
    </section>
  )
}
export const SearchAndFilter = { render: () => <Library /> }
