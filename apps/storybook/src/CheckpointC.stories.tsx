import { useId, useState } from "react"
import {
  Breadcrumbs,
  Button,
  Checkbox,
  Drawer,
  InlineMessage,
  KeyValueItem,
  ListItem,
  NavigationGroup,
  NavigationItem,
  Pagination,
  SearchInput,
  Status,
  Table,
  TableCell,
  TableHeaderCell,
  Tabs,
} from "@johnlocke117/compass-ui"

export default { title: "Patterns/Checkpoint C" }
const records = [
  { name: "Atlas", jobs: 42 },
  { name: "Birch", jobs: 18 },
  { name: "Cedar", jobs: 0 },
  { name: "Dune", jobs: 31 },
  { name: "Elm", jobs: 8 },
  { name: "Fern", jobs: 12 },
]
function Directory() {
  const [sort, setSort] = useState<"ascending" | "descending">("descending")
  const [selected, setSelected] = useState<string[]>(["Dune"])
  const [query, setQuery] = useState("")
  const [page, setPage] = useState(1)
  const matches = records
    .filter((row) => row.name.toLowerCase().includes(query.toLowerCase()))
    .sort((a, b) => (sort === "ascending" ? a.jobs - b.jobs : b.jobs - a.jobs))
  const total = Math.ceil(matches.length / 3)
  const href = (n: number) => "#page-" + n
  return (
    <div className="examples fields">
      <Breadcrumbs
        ancestors={[
          { label: "Workspace", href: "#workspace" },
          { label: "Operations", href: "#operations" },
        ]}
        current="Queues"
      />
      <SearchInput
        label="Find a queue"
        value={query}
        onChange={(e) => {
          setQuery(e.target.value)
          setPage(1)
        }}
      />
      <InlineMessage role="status">
        {matches.length} results · {selected.length} selected · Jobs {sort}
        {total > 0 && " · Page " + page + " of " + total}
      </InlineMessage>
      {matches.length ? (
        <>
          <Table caption="Processing queues">
            <thead>
              <tr>
                <TableHeaderCell>Pick</TableHeaderCell>
                <TableHeaderCell>Queue</TableHeaderCell>
                <TableHeaderCell align="end" sort={sort} onSort={setSort}>
                  Jobs
                </TableHeaderCell>
                <TableHeaderCell>Details</TableHeaderCell>
              </tr>
            </thead>
            <tbody>
              {matches.slice((page - 1) * 3, page * 3).map(({ name, jobs }) => (
                <tr key={name}>
                  <TableCell kind="selection">
                    <Checkbox
                      aria-label={"Select " + name}
                      checked={selected.includes(name)}
                      onChange={(e) =>
                        setSelected(
                          e.target.checked
                            ? [...selected, name]
                            : selected.filter((n) => n !== name),
                        )
                      }
                    />
                  </TableCell>
                  <TableCell>{name}</TableCell>
                  <TableCell kind="number">{jobs}</TableCell>
                  <TableCell kind="action">
                    <Drawer.Root>
                      <Drawer.Trigger>
                        <Button appearance="quiet" size="sm" aria-label={"Inspect " + name}>
                          Inspect
                        </Button>
                      </Drawer.Trigger>
                      <Drawer.Content heading={name}>
                        <dl>
                          <KeyValueItem label="Queue ID" kind="identifier">
                            queue-{name.toLowerCase()}
                          </KeyValueItem>
                          <KeyValueItem label="Jobs">{jobs}</KeyValueItem>
                          <KeyValueItem label="State">
                            <Status size="sm" tone="success">
                              Ready
                            </Status>
                          </KeyValueItem>
                        </dl>
                      </Drawer.Content>
                    </Drawer.Root>
                  </TableCell>
                </tr>
              ))}
            </tbody>
          </Table>
          <Pagination
            pages={Array.from({ length: total }, (_, i) => i + 1)}
            current={page}
            hrefForPage={href}
            {...(page > 1 ? { previous: href(page - 1) } : {})}
            {...(page < total ? { next: href(page + 1) } : {})}
            onClick={(event) => {
              const link = event.target instanceof Element ? event.target.closest("a[href]") : null
              if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
              event.preventDefault()
              const next = Number(link.getAttribute("href")?.slice(6))
              setPage(next)
              const destination = event.currentTarget.querySelector<HTMLAnchorElement>(
                `a[aria-label="Page ${next}"]`,
              )
              destination?.focus()
            }}
          />
        </>
      ) : (
        <Button onClick={() => setQuery("")}>Clear search</Button>
      )}
    </div>
  )
}
export const QueueDirectory = { render: () => <Directory /> }

function Library() {
  const id = useId()
  const [route, setRoute] = useState("Reports")
  const [saved, setSaved] = useState<string[]>([])
  const [copy, setCopy] = useState("")
  const [panel, setPanel] = useState("files")
  const identifier = route.toLowerCase() + "-2026-12"
  const details = (
    <dl>
      <KeyValueItem
        layout="stacked"
        label="Collection ID"
        kind="identifier"
        action={
          <Button
            size="sm"
            appearance="secondary"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(identifier)
                setCopy("Copied")
              } catch {
                setCopy("Copy unavailable")
              }
            }}
          >
            Copy
          </Button>
        }
      >
        {identifier}
      </KeyValueItem>
      <KeyValueItem label="Owner" kind="missing" />
    </dl>
  )
  return (
    <div className="examples fields">
      <nav aria-label="Collections">
        <NavigationGroup label="Library" defaultOpen>
          {["Reports", "Notes"].map((name) => (
            <NavigationItem
              layout="history"
              key={name}
              label={name}
              current={route === name}
              href={"#" + id}
              onClick={(e) => {
                e.preventDefault()
                setRoute(name)
                setCopy("")
                document.getElementById(id)?.focus()
              }}
            />
          ))}
        </NavigationGroup>
      </nav>
      <h2 id={id} tabIndex={-1}>
        {route}
      </h2>
      <Tabs
        label="Collection"
        value={panel}
        onValueChange={(v) => {
          setPanel(v)
          setCopy("")
        }}
        items={[
          {
            value: "files",
            label: "Files",
            panel: (
              <ul role="list" style={{ padding: 0, margin: 0 }}>
                <ListItem
                  label={route + " · December"}
                  description="Updated today"
                  trailing={
                    <Status size="sm" tone="success">
                      Ready
                    </Status>
                  }
                />
                <ListItem
                  label={route + " · November"}
                  description="Updated last month"
                  trailing={
                    <Button
                      size="sm"
                      appearance="secondary"
                      onClick={() =>
                        setSaved(
                          saved.includes(route)
                            ? saved.filter((item) => item !== route)
                            : [...saved, route],
                        )
                      }
                    >
                      {saved.includes(route) ? "Unpin" : "Pin"}
                    </Button>
                  }
                />
              </ul>
            ),
          },
          { value: "details", label: "Details", panel: details },
        ]}
      />
      <div role="status">{copy}</div>
    </div>
  )
}
export const CollectionBrowser = { render: () => <Library /> }
