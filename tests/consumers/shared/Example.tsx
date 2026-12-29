import {
  Metric,
  EmptyState,
  Disclosure,
  CodeBlock,
  Table,
  TableCell,
  TableHeaderCell,
  KeyValueItem,
  ListItem,
  Card,
  NavigationItem,
  Breadcrumbs,
  Status,
  InlineMessage,
  Spinner,
  ProgressBar,
  Alert,
  Skeleton,
  ButtonGroup,
  Checkbox,
  Radio,
  Switch,
  ChoiceRow,
  Select,
  Combobox,
  FieldLabel,
  FieldMessage,
  TextField,
  TextArea,
  PasswordInput,
  SearchInput,
  NumberInput,
  SplitButton,
  Button,
  CompassProvider,
  IconButton,
  Link,
  ToggleButton,
} from "@johnlocke117/compass-ui"
import { Controls } from "./Controls"

// This stays a Server Component in the Next.js fixture.
export function Example() {
  return (
    <main className="p-6">
      <CompassProvider defaultMode="light">
        <Button disabled>Server rendered</Button>
        <IconButton
          disabled
          aria-label="Add"
          icon={
            <svg viewBox="0 0 24 24">
              <path d="M12 4v16M4 12h16" stroke="currentColor" />
            </svg>
          }
        />
        <Controls />
        <dl>
          <KeyValueItem label="Region">East</KeyValueItem>
        </dl>
        <ul>
          <ListItem label="December" />
        </ul>
        <Table caption="Activity">
          <thead>
            <tr>
              <TableHeaderCell>Jobs</TableHeaderCell>
            </tr>
          </thead>
          <tbody>
            <tr>
              <TableCell kind="number">42</TableCell>
            </tr>
          </tbody>
        </Table>
        <NavigationItem layout="history" label="Overview" href="#overview" current tabIndex={-1} />
        <Breadcrumbs ancestors={[]} current="Overview" />
        <Card heading="Updates" description="Version history" />
        <Status>Ready</Status>
        <InlineMessage>Online</InlineMessage>
        <Spinner />
        <ProgressBar aria-label="Upload" value={60} />
        <Skeleton />
        <Alert heading="Update available" />
        <ButtonGroup
          type="single"
          aria-label="View"
          disabled
          defaultValue="grid"
          options={[
            { value: "grid", label: "Grid" },
            { value: "list", label: "List" },
          ]}
        />
        <SplitButton disabled menuLabel="More actions" commands={[]}>
          Export
        </SplitButton>
        <ToggleButton disabled defaultPressed>
          Pin
        </ToggleButton>
        <Link href="#details" tabIndex={-1}>
          Details
        </Link>
        <FieldLabel htmlFor="tag">Tag</FieldLabel>
        <input disabled id="tag" aria-describedby="hint" />
        <FieldMessage id="hint">Internal</FieldMessage>
        <TextField label="Title" disabled defaultValue="Draft" />
        <TextArea label="Notes" disabled maxLength={60} />
        <PasswordInput label="Password" disabled />
        <SearchInput label="Find" disabled />
        <NumberInput label="Quantity" stepper disabled defaultValue={1} />
        <ChoiceRow control={<Checkbox disabled indeterminate />}>Mixed</ChoiceRow>
        <Radio aria-label="Weekly" disabled defaultChecked />
        <Switch disabled aria-label="Preview" />
        <Select
          label="Format"
          options={[{ value: "text", label: "Text" }]}
          disabled
          defaultValue="text"
        />
        <Combobox
          label="Locale"
          disabled
          options={[{ value: "fr", label: "French" }]}
          defaultValue="fr"
        />
        <Metric label="Completed exports" value={0} />
        <EmptyState heading="No files">Upload a document</EmptyState>
        <Disclosure label="File details">
          <CodeBlock label="File name">plan.txt</CodeBlock>
        </Disclosure>
      </CompassProvider>
    </main>
  )
}
