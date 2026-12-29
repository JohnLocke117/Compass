import { FieldMessage } from "@johnlocke117/compass-ui"
export default { title: "Components/Inputs/FieldMessage", component: FieldMessage }
export const Feedback = {
  render: () => (
    <div className="examples">
      {(["helper", "warning", "error", "success", "checking", "counter"] as const).map(
        (feedback, i) => (
          <p key={feedback}>
            <FieldMessage feedback={feedback}>
              {
                [
                  "Use a unique name",
                  "Changes affect all members",
                  "Enter a valid address",
                  "Name available",
                  "Checking availability",
                  "14 / 80",
                ][i]
              }
            </FieldMessage>
          </p>
        ),
      )}
    </div>
  ),
}
