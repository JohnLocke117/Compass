import { PasswordInput } from "@johnlocke117/compass-ui"
export default { title: "Components/Inputs/PasswordInput", component: PasswordInput }
export const Visibility = {
  render: () => (
    <div className="examples fields">
      <PasswordInput label="Password" autoComplete="current-password" defaultValue="example" />
      <PasswordInput
        label="New password"
        size="sm"
        autoComplete="new-password"
        feedback="error"
        message="Use at least 12 characters"
      />
    </div>
  ),
}
