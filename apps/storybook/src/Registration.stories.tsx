import { useState } from "react"
import { Button, PasswordInput, TextField, Link } from "@johnlocke117/compass-ui"
export default { title: "Patterns/Registration" }
function Registration() {
  const [error, setError] = useState(false)
  const [complete, setComplete] = useState(false)
  return (
    <form
      className="examples fields"
      onSubmit={(event) => {
        event.preventDefault()
        const password = event.currentTarget.elements.namedItem("password") as HTMLInputElement
        const short = password.value.length < 12
        setError(short)
        setComplete(!short)
        if (short) password.focus()
      }}
      onInput={() => setComplete(false)}
    >
      <h2>Create an account</h2>
      <TextField name="email" label="Email address" autoComplete="email" type="email" required />
      <PasswordInput
        label="Password"
        name="password"
        autoComplete="new-password"
        required
        feedback={error ? "error" : "helper"}
        message={
          error ? "Password must contain at least 12 characters" : "Choose at least 12 characters"
        }
        onChange={() => setError(false)}
      />
      <Button type="submit">Create account</Button>
      <output>{complete ? "Registration example complete" : ""}</output>
      <Link href="#privacy">Privacy policy</Link>
    </form>
  )
}
export const Validation = { render: () => <Registration /> }
