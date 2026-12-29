import assert from "node:assert/strict"
import { createRequire } from "node:module"
import { realpathSync } from "node:fs"
import { resolve } from "node:path"
import { fileURLToPath } from "node:url"
import * as compass from "@johnlocke117/compass-ui"

const entry = import.meta.resolve("@johnlocke117/compass-ui")
assert.equal(
  realpathSync(fileURLToPath(entry)),
  resolve("node_modules/@johnlocke117/compass-ui/dist/index.js"),
)
assert.deepEqual(
  Object.keys(compass),
  [
    "Button",
    "CompassProvider",
    "CompassScope",
    "IconButton",
    "Link",
    "ToggleButton",
    "ButtonGroup",
    "SplitButton",
    "FieldLabel",
    "FieldMessage",
    "TextField",
    "TextArea",
    "PasswordInput",
    "SearchInput",
    "NumberInput",
    "Checkbox",
    "Radio",
    "Switch",
    "ChoiceRow",
    "Select",
    "Combobox",
    "Status",
    "InlineMessage",
    "Spinner",
    "ProgressBar",
    "Skeleton",
    "Alert",
    "Toast",
    "ToastProvider",
    "NavigationItem",
    "NavigationGroup",
    "Tabs",
    "Breadcrumbs",
    "Pagination",
    "Table",
    "TableHeaderCell",
    "TableCell",
    "KeyValueItem",
    "ListItem",
    "Card",
    "Dialog",
    "Drawer",
    "Tooltip",
    "Popover",
    "DropdownMenu",
    "Disclosure",
    "EmptyState",
    "CodeBlock",
    "Metric",
    "useCompass",
  ].sort(),
)
assert.throws(() => import.meta.resolve("@johnlocke117/compass-ui/dist/index.js"), {
  code: "ERR_PACKAGE_PATH_NOT_EXPORTED",
})
for (const peer of ["react", "react-dom", "react/jsx-runtime"]) {
  assert.equal(createRequire(entry).resolve(peer), createRequire(import.meta.url).resolve(peer))
}
