import { TextField } from "@johnlocke117/compass-ui"
export default { title: "Components/Inputs/TextField", component: TextField }
export const Fields = {
  render: () => (
    <div className="examples fields">
      <TextField label="Workspace" placeholder="Studio" message="Visible to all members" />
      <TextField
        label="Address"
        startAdornment="https://"
        defaultValue="studio.example.org"
        size="lg"
      />
      <TextField label="Identifier" code size="sm" defaultValue="item_2410" readOnly />
      <TextField
        label="Email"
        type="email"
        feedback="error"
        message="Enter a valid address"
        defaultValue="name@"
      />
      <TextField
        label="Display name"
        feedback="success"
        message="Name available"
        defaultValue="Studio"
      />
      <TextField label="Alias" feedback="warning" message="Similar name in use" />
      <TextField label="Organization" disabled defaultValue="Compass" />
    </div>
  ),
}
