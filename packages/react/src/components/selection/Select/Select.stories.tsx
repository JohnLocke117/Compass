import { Button, Select } from "@johnlocke117/compass-ui"
const options = [
  { value: "draft", label: "Draft" },
  { value: "private", label: "Private", disabled: true },
  { value: "public", label: "Public" },
]
export default { title: "Components/Selection/Select", component: Select }
export const Visibility = {
  render: () => (
    <div className="examples fields">
      <form>
        <Select
          label="Visibility"
          name="visibility"
          options={options}
          defaultValue="draft"
          message="Who can see this document"
        />
        <Button type="reset" size="sm" appearance="quiet">
          Reset
        </Button>
      </form>
      <Select
        size="sm"
        label="Default access"
        options={options}
        feedback="error"
        message="Choose a level"
      />
      <Select size="lg" label="Inherited" disabled options={options} value="public" />
    </div>
  ),
}
