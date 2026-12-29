# Compass tokens

Run `npm run tokens:check` and `npm run build -w packages/tokens` from the root.
The private workspace builds offline from [catalog.json](source/penpot/catalog.json).
The root check and build run these steps in CI.

## Refreshing the snapshot

After design review, connect Penpot MCP to the Compass Design Kit and verify the file ID
against the [architecture](../../docs/ARCHITECTURE.md). Export the local token catalog
with the following read-only snippet. Save the result object as JSON with the reviewed
baseline label added at the top level. Keep set order, raw values, IDs, descriptions,
active flags and theme membership. Review the diff before accepting baseline changes.

```js
const catalog = penpot.library.local.tokens
return {
  fileId: penpot.currentFile.id,
  exportedAt: new Date().toISOString(),
  themes: catalog.themes.map((theme) => ({
    ...theme,
    active: theme.active,
    activeSets: Array.from(theme.activeSets, (set) => set.name ?? set),
  })),
  sets: catalog.sets.map(({ id, name, active, tokens }) => ({
    id,
    name,
    active,
    tokens: tokens.map((token) => ({ ...token, value: token.value })),
  })),
}
```

The Phase 7.2 snapshot contains 262 definitions in eight sets. Treat counts in the generator
and tests as review checkpoints when migrating to a new baseline.
Use raw references because Penpot's resolved values can reflect the active mode even
when inspecting the other set. Build each mode with its own core and Minimal sets plus Vermilion.

## Output contract

- `dist/tokens.css` scopes 330 custom properties per mode to `[data-compass-mode="light"]`
  and `[data-compass-mode="dark"]`. Each boundary declares its full set so aliases resolve locally.
- `dist/tokens.ts` and its compiled `.js` and `.d.ts` expose `tokens`, `TokenMode` and
  `TokenVariable`. For example, `tokens.dark["--compass-color-accent-solid"]` contains
  `var(--compass-color-choice-accent-dark-solid)`. Values are CSS expressions.
- Generated files are ignored. Rebuild them from the snapshot. Public CSS exports and
  default mode selection belong to later React work.

Style Dictionary 5.8.1's CSS transform group preserved aliases with output references enabled,
but emitted unitless sizes and shadow lengths and warned about lost fields for all 21 typography
tokens. The local transform emits seven properties per typography token, keeps percentage line
heights and preserves shadow layer order. Lengths use pixels, including the two breakpoints
identified by Penpot descriptions. Grid column counts, opacity and font weights stay unitless.
