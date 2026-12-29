import { TextArea } from "@johnlocke117/compass-ui"
export default { title: "Components/Inputs/TextArea", component: TextArea }
export const Notes = {
  render: () => (
    <div className="examples fields">
      <TextArea label="Description" defaultValue="A place to share notes." maxLength={120} />
      <TextArea
        label="Comment"
        rows={4}
        placeholder="Write a comment"
        message="Add more detail"
        feedback="error"
      />
    </div>
  ),
}
