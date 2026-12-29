# Inputs

Use a visible label. The field generates a unique ID unless you supply one. Native attributes, event handlers and refs reach the editable element. The control uses the size prop for sm, md or lg and defaults to md. PasswordInput supports sm and md. TextArea uses rows instead.

```tsx
import { TextField, TextArea, PasswordInput, SearchInput, NumberInput } from "@johnlocke117/compass-ui"
import "@johnlocke117/compass-ui/styles.css"

<TextField label="Name" name="name" required feedback="error" message="Enter your name" />
<TextField label="Address" startAdornment="https://" name="host" />
<TextField label="Identifier" code readOnly value="sample-01" />
<TextArea label="Notes" name="notes" maxLength={160} optional />
<PasswordInput label="Password" name="password" autoComplete="current-password" />
<SearchInput label="Search" value={query} onChange={event => setQuery(event.target.value)} />
<NumberInput label="Copies" stepper min={1} step={1} defaultValue={2} />
<NumberInput label="Duration" unit="min" />
```

Use defaultValue for uncontrolled fields. For controlled fields update value from the native onChange event. NumberInput leaves parsing to the browser. Read valueAsNumber or preserve the string while editing. Its optional stepper uses native min, max and step and emits an input event when the number changes. Use direct entry for step="any".

SearchInput displays the optional shortcut hint only when empty. The application owns shortcut registration. Clear returns focus to the search field. PasswordInput starts masked and labels its visibility button for the next action. TextArea starts at three rows, resizes vertically and shows a counter when maxLength is provided. The counter follows feedback in the accessible description.

## Labels and validation

Use feedback="helper", "success", "warning", "checking" or "error" with a meaningful message. Error sets aria-invalid. The message supplements any aria-describedby IDs already provided. The baseline communicates status independently of keyboard focus. The application owns validation, focus on failed submission and any live announcements.

For custom controls use FieldLabel and FieldMessage directly. Supply unique matching IDs in each instance.

```tsx
<FieldLabel htmlFor={id} optional>Reference</FieldLabel>
<input id={id} aria-describedby={hintId} />
<FieldMessage id={hintId}>Use your internal tracking number.</FieldMessage>
```

See Patterns / Registration for a local form example. It does not send credentials or register accounts.
