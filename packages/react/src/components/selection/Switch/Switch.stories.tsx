import { Switch } from "@johnlocke117/compass-ui"

export default { title: "Components/Selection/Switch", component: Switch }
function Controls() {
  return (
    <div className="examples">
      {(["sm", "md", "lg"] as const).map((size) => (
        <div key={size}>
          <Switch size={size} aria-label={"First " + size} />
          <Switch size={size} aria-label={"Second " + size} defaultChecked />
          <Switch size={size} aria-label={"Unavailable " + size} disabled />
        </div>
      ))}
    </div>
  )
}
export const States = { render: () => <Controls /> }
