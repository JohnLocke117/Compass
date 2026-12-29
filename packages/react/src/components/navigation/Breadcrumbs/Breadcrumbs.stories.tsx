import { Breadcrumbs } from "@johnlocke117/compass-ui"
export default { title: "Components/Navigation/Breadcrumbs" }
const ancestors = [
  { label: "Home", href: "#home" },
  { label: "Files", href: "#files" },
]
export const Examples = {
  render: () => (
    <div className="examples fields">
      <Breadcrumbs ancestors={ancestors} current="Report" />
      <Breadcrumbs
        aria-label="Compact path"
        ancestors={ancestors}
        collapse
        current="quarterly-archive-2026-december-31"
      />
    </div>
  ),
}
