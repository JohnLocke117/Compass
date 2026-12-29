import { Button, CompassProvider, IconButton } from "compass-ui"
import { Controls } from "./Controls"

// This stays a Server Component in the Next.js fixture.
export function Example() {
  return (
    <main className="p-6">
      <CompassProvider defaultMode="light">
        <Button disabled>Server rendered</Button>
        <IconButton
          disabled
          aria-label="Add"
          icon={
            <svg viewBox="0 0 24 24">
              <path d="M12 4v16M4 12h16" stroke="currentColor" />
            </svg>
          }
        />
        <Controls />
      </CompassProvider>
    </main>
  )
}
