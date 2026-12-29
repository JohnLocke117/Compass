# Data Display

See [Phase 7.2](PHASE-7-B.md) for CodeBlock and Metric.

Import from `@johnlocke117/compass-ui` and load `@johnlocke117/compass-ui/styles.css` once. The 03.7 live examples and Light and Dark studies cover table headers and values, property pairs and records. These components render semantic HTML on the server. Put interactive callbacks in a client component.

## Tables

```tsx
<Table caption="Run totals">
  <thead>
    <tr>
      <TableHeaderCell>Run</TableHeaderCell>
      <TableHeaderCell align="end" sort={direction} onSort={setDirection}>
        Jobs
      </TableHeaderCell>
    </tr>
  </thead>
  <tbody>
    {ordered.map(run => (
      <tr key={run.id}>
        <TableCell kind="identifier">{run.id}</TableCell>
        {run.jobs == null
          ? <TableCell kind="missing" label="Unreported" />
          : <TableCell kind="number">{run.jobs}</TableCell>}
      </tr>
    ))}
  </tbody>
</Table>
```

- The visible caption also names a keyboard-scrollable region. Use compact, default or touch density for 32, 40 or 48 px minimum rows. Match control sizes to density. Use pinFirstColumn for a short identifying column in wide comparisons. It releases below 32rem of available space, an implementation threshold. For narrow identification tasks prefer ListItem.
- Give each sortable column a string heading and onSort. Use available, ascending or descending. Only the active column receives aria-sort. The callback requests the next direction. Applications order the records and announce the change. Keep plain headers static.
- Compose text, Link, Status and warning Status directly. Use description with a second line in default density. Numeric comparisons align to the end. Keep zero visible. Missing and loading cells have accessible text, overridable with label. Mark a loading table busy and announce progress outside it. Keep stale readings visible during refresh.
- Put a named Checkbox in a selection cell. Its checked state drives the entire row tint, including stronger hover. Keep actions in an action cell with an independently named target. Preserve ids, selection scope and filters when paging. Use native row headers when a row has a heading.

## Details and collections

```tsx
<dl>
  <KeyValueItem label="Run ID" kind="identifier" layout="stacked"
    action={<Button size="sm" onClick={copyId}>Copy</Button>}>
    {id}
  </KeyValueItem>
</dl>
<ul role="list">
  <ListItem label="March" href="/march" description="Monthly report"
    trailing={<Button onClick={archive}>Archive</Button>} />
</ul>
```

KeyValueItem groups a term and definition. The aligned layout uses a 112 px key column capped at 40%. Stack in narrow inspectors. Values wrap. Pass the complete identifier to your copy handler. Use kind="missing" and optionally missingLabel for absent properties. Compose Link and Status as values.

ListItem renders a static list item with optional supporting text and a decorative leading icon. Only the label links to a destination. Use trailing for metadata, status or a separate command.

## Checkpoint C review

Run `npm run storybook` and open Patterns → Checkpoint C.

1. In [Queue Directory](http://127.0.0.1:6006/?path=/story/patterns-checkpoint-c--queue-directory), sort Jobs, select a queue and page forward. Inspect a queue and dismiss the drawer. Search for a missing name, clear search and check the selection.
2. In [Collection Browser](http://127.0.0.1:6006/?path=/story/patterns-checkpoint-c--collection-browser), move from Files to Details with arrows and activate with Space. Switch collections. Check heading focus, the preserved tab and the full identifier. Copy uses the browser clipboard only on request.
3. Compare [Navigation](NAVIGATION.md) and Data Display in both modes. Check narrow layouts, zoom, touch, focus rings, screen reader announcements and table relationships. Browser images track implementation changes. Final design approval remains separate.
