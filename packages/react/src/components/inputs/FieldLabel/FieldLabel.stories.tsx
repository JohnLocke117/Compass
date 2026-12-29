import { FieldLabel } from "compass-ui"
export default { title: "Components/Inputs/FieldLabel", component: FieldLabel }
export const Requirements = {
  render: () => (
    <div className="examples">
      <FieldLabel>
        Name <input />
      </FieldLabel>
      <br />
      <FieldLabel optional>
        Website <input />
      </FieldLabel>
    </div>
  ),
}
