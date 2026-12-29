import { Checkbox } from "@johnlocke117/compass-ui"

export default { title: "Components/Selection/Checkbox", component: Checkbox }
function Controls() {
  return (
    <div className="examples">
      {(["sm", "md", "lg"] as const).map((size) => (
        <div key={size}>
          <Checkbox size={size} aria-label={"First " + size} />
          <Checkbox size={size} aria-label={"Second " + size} defaultChecked />
          <Checkbox size={size} aria-label={"Unavailable " + size} disabled />
        </div>
      ))}
      <Checkbox aria-label="All categories" indeterminate />
    </div>
  )
}
export const States = { render: () => <Controls /> }
