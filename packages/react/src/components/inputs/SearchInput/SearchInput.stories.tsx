import { SearchInput } from "@johnlocke117/compass-ui"
export default { title: "Components/Inputs/SearchInput", component: SearchInput }
export const Queries = {
  render: () => (
    <div className="examples fields">
      <SearchInput label="Search" placeholder="Find a document" shortcut="/" />
      <SearchInput size="lg" label="Filter" defaultValue="Recent" />
    </div>
  ),
}
