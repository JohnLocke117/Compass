import { Radio } from "@johnlocke117/compass-ui"
import { useId } from "react"
export default { title: "Components/Selection/Radio", component: Radio }
function Controls() {
  const id = useId()
  return (
    <div className="examples">
      {(["sm", "md", "lg"] as const).map((size) => (
        <div key={size}>
          <Radio size={size} name={id + size} aria-label={"First " + size} />
          <Radio size={size} name={id + size} aria-label={"Second " + size} defaultChecked />
          <Radio size={size} aria-label={"Unavailable " + size} disabled />
        </div>
      ))}
    </div>
  )
}
export const States = { render: () => <Controls /> }
