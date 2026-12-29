import { Button, CompassProvider } from "compass-ui"
import { Controls } from "./Controls"

// This stays a Server Component in the Next.js fixture.
export function Example() {
  return (
    <main className="p-6">
      <CompassProvider defaultMode="light">
        <Button disabled>Server rendered</Button>
        <Controls />
      </CompassProvider>
    </main>
  )
}
