import { useId, useRef } from "react"
import { createPortal } from "react-dom"
import type { Meta } from "@storybook/react-vite"
import { CompassScope, useCompass } from "@johnlocke117/compass-ui"
export default { title: "Patterns" } satisfies Meta

export function ScopedPortal() {
  const titleId = useId()
  const dialog = useRef<HTMLDialogElement>(null)
  const { resolvedMode } = useCompass()
  return (
    <article className="guide">
      <h1>Scoped portal</h1>
      <p>
        Open a native dialog from this {resolvedMode} preview. It renders under the document body
        and keeps the originating mode.
      </p>
      <button type="button" onClick={() => dialog.current?.showModal()}>
        Open dialog
      </button>
      {createPortal(
        <CompassScope className="portal">
          <dialog ref={dialog} className="surface" aria-labelledby={titleId}>
            <h2 id={titleId}>{resolvedMode} mode</h2>
            <p>The scope inside this portal inherits the trigger’s React context.</p>
            <form method="dialog">
              <button>Close dialog</button>
            </form>
          </dialog>
        </CompassScope>,
        document.body,
      )}
      <pre>{`createPortal(
  <CompassScope>
    <DialogContent />
  </CompassScope>,
  document.body,
)`}</pre>
    </article>
  )
}
