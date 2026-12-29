import assert from "node:assert/strict"
import { execFileSync } from "node:child_process"
import { gzipSync } from "node:zlib"
import { log } from "node:console"

export function inspectArchive(pack, archive) {
  const read = (path) => execFileSync("tar", ["-xOf", archive, "package/" + path])
  const manifest = JSON.parse(read("package.json"))
  assert.equal(manifest.name, "@johnlocke117/compass-ui")
  assert.equal(manifest.version, pack.version)
  assert.equal(manifest.license, "MIT")
  assert.equal(manifest.private, undefined)
  assert.equal(manifest.publishConfig.access, "public")
  assert.match(read("LICENSE").toString(), /MIT License/)
  assert.match(read("README.md").toString(), /@johnlocke117\/compass-ui/)
  assert.equal(manifest.type, "module")
  assert.deepEqual(manifest.peerDependencies, { react: "^19.0.0", "react-dom": "^19.0.0" })
  assert.deepEqual(manifest.exports, {
    ".": { types: "./dist/index.d.ts", import: "./dist/index.js" },
    "./styles.css": "./dist/styles.css",
    "./fonts.css": "./dist/fonts.css",
  })
  assert.equal(manifest.version, pack.version)
  assert.equal(manifest.license, "MIT")
  assert.equal(manifest.private, undefined)
  assert.equal(manifest.publishConfig.access, "public")
  assert.match(read("LICENSE").toString(), /MIT License/)
  assert.match(read("README.md").toString(), /@johnlocke117\/compass-ui/)
  assert.equal(manifest.types, manifest.exports["."].types)
  assert.doesNotMatch(JSON.stringify(manifest), /@compass\/|workspace:/)
  assert.deepEqual(manifest.dependencies, {
    "@radix-ui/react-tabs": "1.2.8",
    "@radix-ui/react-dismissable-layer": "1.3.1",
    "@radix-ui/react-dialog": "1.3.8",
    "@radix-ui/react-popover": "1.5.1",
    "@radix-ui/react-tooltip": "1.5.3",
    "@radix-ui/react-dropdown-menu": "2.3.3",
    "@radix-ui/react-select": "2.5.3",
    "@radix-ui/react-toast": "1.3.8",
    "@floating-ui/react-dom": "2.1.10",
  })
  for (const field of ["optionalDependencies", "bundledDependencies"]) {
    assert.equal(manifest[field], undefined, "Review runtime dependencies before packing")
  }
  const files = pack.files.map((file) => file.path)
  const fonts = read("dist/fonts.css").toString()
  const assets = [...fonts.matchAll(/url\(\.\/(files\/[\w-]+\.woff2)\)/g)].map(
    ([, path]) => "dist/" + path,
  )
  assert.equal(assets.length, 7)
  const licenses = ["instrument-sans", "newsreader", "ibm-plex-mono"].map(
    (name) => "dist/files/" + name + "-LICENSE.txt",
  )
  const js = ["dist/index.js", "dist/theme.js", "dist/client.js", "dist/shared.js"]
  const declarations = [
    "index",
    "theme/Compass",
    "client",
    "components/feedback/NotificationQueue",
    "components/surfaces/Modal",
    "components/ownership",
    "components/actions/DropdownMenu/index",
    "components/actions/DropdownMenu/DropdownMenu",
    "components/surfaces/Disclosure/index",
    "components/surfaces/Disclosure/Disclosure",
    "components/feedback/EmptyState/index",
    "components/feedback/EmptyState/EmptyState",
    "components/data-display/CodeBlock/index",
    "components/data-display/CodeBlock/CodeBlock",
    "components/data-display/Metric/index",
    "components/data-display/Metric/Metric",
    "components/Dismiss",
    "components/useInertBackground",
    "components/feedback/Notice",
    "components/selection/Indicator",
    "components/selection/Options",
    "components/inputs/Field",
    "components/actions/Button/index",
    "components/actions/Button/Button",
    "components/actions/IconButton/index",
    "components/actions/IconButton/IconButton",
    "components/actions/Link/index",
    "components/actions/Link/Link",
    "components/actions/ToggleButton/index",
    "components/actions/ToggleButton/ToggleButton",
    "components/actions/ButtonGroup/index",
    "components/actions/ButtonGroup/ButtonGroup",
    "components/actions/SplitButton/index",
    "components/actions/SplitButton/SplitButton",
    "components/inputs/FieldLabel/index",
    "components/inputs/FieldLabel/FieldLabel",
    "components/inputs/FieldMessage/index",
    "components/inputs/FieldMessage/FieldMessage",
    "components/inputs/TextField/index",
    "components/inputs/TextField/TextField",
    "components/inputs/TextArea/index",
    "components/inputs/TextArea/TextArea",
    "components/inputs/PasswordInput/index",
    "components/inputs/PasswordInput/PasswordInput",
    "components/inputs/SearchInput/index",
    "components/inputs/SearchInput/SearchInput",
    "components/inputs/NumberInput/index",
    "components/inputs/NumberInput/NumberInput",
    "components/selection/Checkbox/index",
    "components/selection/Checkbox/Checkbox",
    "components/selection/Radio/index",
    "components/selection/Radio/Radio",
    "components/selection/Switch/index",
    "components/selection/Switch/Switch",
    "components/selection/ChoiceRow/index",
    "components/selection/ChoiceRow/ChoiceRow",
    "components/selection/Select/index",
    "components/selection/Select/Select",
    "components/selection/Combobox/index",
    "components/selection/Combobox/Combobox",
    "components/feedback/Status/index",
    "components/feedback/Status/Status",
    "components/feedback/InlineMessage/index",
    "components/feedback/InlineMessage/InlineMessage",
    "components/feedback/Spinner/index",
    "components/feedback/Spinner/Spinner",
    "components/feedback/ProgressBar/index",
    "components/feedback/ProgressBar/ProgressBar",
    "components/feedback/Skeleton/index",
    "components/feedback/Skeleton/Skeleton",
    "components/feedback/Alert/index",
    "components/feedback/Alert/Alert",
    "components/feedback/Toast/index",
    "components/feedback/Toast/Toast",
    "components/navigation/NavigationItem/index",
    "components/navigation/NavigationItem/NavigationItem",
    "components/navigation/NavigationGroup/index",
    "components/navigation/NavigationGroup/NavigationGroup",
    "components/navigation/Tabs/index",
    "components/navigation/Tabs/Tabs",
    "components/navigation/Breadcrumbs/index",
    "components/navigation/Breadcrumbs/Breadcrumbs",
    "components/navigation/Pagination/index",
    "components/navigation/Pagination/Pagination",
    "components/data-display/Table/index",
    "components/data-display/Table/Table",
    "components/data-display/KeyValueItem/index",
    "components/data-display/KeyValueItem/KeyValueItem",
    "components/data-display/ListItem/index",
    "components/data-display/ListItem/ListItem",
    "components/surfaces/Card/index",
    "components/surfaces/Card/Card",
    "components/surfaces/Dialog/index",
    "components/surfaces/Dialog/Dialog",
    "components/surfaces/Drawer/index",
    "components/surfaces/Drawer/Drawer",
    "components/surfaces/Tooltip/index",
    "components/surfaces/Tooltip/Tooltip",
    "components/surfaces/Popover/index",
    "components/surfaces/Popover/Popover",
  ].map((path) => "dist/" + path + ".d.ts")
  assert.deepEqual(
    files.sort(),
    [
      "package.json",
      "LICENSE",
      "README.md",
      ...js,
      ...declarations,
      "dist/styles.css",
      "dist/fonts.css",
      ...assets,
      ...licenses,
    ].sort(),
  )
  for (const path of assets) assert.equal(read(path).toString("ascii", 0, 4), "wOF2")
  for (const path of licenses) assert.match(read(path).toString(), /SIL OPEN FONT LICENSE/i)
  for (const path of [...js, ...declarations, "dist/styles.css", "dist/fonts.css"]) {
    const source = read(path).toString()
    if (path.endsWith(".d.ts"))
      assert.doesNotMatch(source, /@radix-ui\/|@floating-ui\/|\.module\.css/, path)
    assert.doesNotMatch(source, /@compass\/|workspace:/, path)
  }
  const entry = read(js[0]).toString()
  assert.doesNotMatch(entry, /^\s*["']use client["']/)
  assert.match(entry, /from ["']react\/jsx-runtime["']/)
  assert.match(read(js[1]).toString(), /^["']use client["']/)
  assert.match(read(js[2]).toString(), /^["']use client["']/)
  log(pack.filename, pack.integrity, pack.size, "bytes packed")
  for (const path of [...js, "dist/styles.css"])
    log(path, gzipSync(read(path)).length, "bytes gzip")
}
