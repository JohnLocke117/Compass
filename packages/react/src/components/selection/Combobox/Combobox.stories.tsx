import { Combobox } from "@johnlocke117/compass-ui"
const options = [
  { value: "en", label: "English" },
  { value: "fr", label: "French" },
  { value: "it", label: "Italian", disabled: true },
  { value: "es", label: "Spanish" },
]
export default { title: "Components/Selection/Combobox", component: Combobox }
export const Filter = {
  render: () => (
    <div className="examples fields">
      <Combobox label="Language" options={options} defaultValue="en" />
      <Combobox
        label="Translation"
        options={options}
        size="lg"
        placeholder="Type to filter"
        feedback="error"
        message="Choose a language"
      />
      <Combobox label="Region" options={options} size="sm" disabled />
    </div>
  ),
}
