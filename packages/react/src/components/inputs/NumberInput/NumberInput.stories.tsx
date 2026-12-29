import { NumberInput } from "@johnlocke117/compass-ui"
export default { title: "Components/Inputs/NumberInput", component: NumberInput }
export const Quantities = {
  render: () => (
    <div className="examples fields">
      <NumberInput label="Copies" stepper min={1} max={5} defaultValue={2} />
      <NumberInput
        label="Duration"
        unit="min"
        feedback="warning"
        message="Allow time for breaks"
        defaultValue={60}
      />
    </div>
  ),
}
