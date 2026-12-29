import { Disclosure } from "@johnlocke117/compass-ui"
export default { title: "Components/Surfaces/Disclosure", component: Disclosure }
function Example() {
  return (
    <div className="examples fields">
      <Disclosure label="Export details" defaultOpen>
        CSV / Updated today at 09:40 UTC
      </Disclosure>
      <Disclosure label="Advanced options">Include archived files</Disclosure>
      <Disclosure label="Restricted" disabled>
        Private
      </Disclosure>
    </div>
  )
}
export const Overview = { render: () => <Example /> }
