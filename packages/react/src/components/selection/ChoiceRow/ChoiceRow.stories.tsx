import { ChoiceRow, Checkbox, Radio, Switch } from "@johnlocke117/compass-ui"
import { useId } from "react"
export default { title: "Components/Selection/ChoiceRow", component: ChoiceRow }
function Choices() {
  const name = useId()
  return (
    <div className="examples">
      <ChoiceRow control={<Checkbox defaultChecked />}>
        Include comments and attachments in the exported document
      </ChoiceRow>
      <ChoiceRow control={<Checkbox indeterminate />}>All sections</ChoiceRow>
      <ChoiceRow control={<Switch />}>Show previews</ChoiceRow>
      <fieldset>
        <legend>Delivery</legend>
        <ChoiceRow control={<Radio name={name} value="daily" defaultChecked />}>Daily</ChoiceRow>
        <ChoiceRow control={<Radio name={name} value="weekly" />}>Weekly</ChoiceRow>
      </fieldset>
      <ChoiceRow control={<Switch disabled />}>Scheduled updates</ChoiceRow>
    </div>
  )
}
export const ChoicesList = { render: () => <Choices /> }
