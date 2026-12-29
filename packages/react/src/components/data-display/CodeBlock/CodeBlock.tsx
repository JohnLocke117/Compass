"use client"
import { useState, type ComponentPropsWithRef } from "react"
import { Button } from "../../actions/Button"
import s from "./CodeBlock.module.css"
export type CodeBlockProps = Omit<
  ComponentPropsWithRef<"figure">,
  "children" | "dangerouslySetInnerHTML"
> & {
  label: string
  children: string
  copyable?: boolean
  copyLabel?: string
  copiedLabel?: string
  failureLabel?: string
}
function Copy({
  text,
  copyLabel,
  copiedLabel,
  failureLabel,
}: Required<Pick<CodeBlockProps, "copyLabel" | "copiedLabel" | "failureLabel">> & {
  text: string
}) {
  const [state, set] = useState<"idle" | "pending" | "done" | "error">("idle")
  async function copy() {
    if (state === "pending") return
    set("pending")
    try {
      await navigator.clipboard.writeText(text)
      set("done")
    } catch {
      set("error")
    }
  }
  return (
    <>
      <span role="status">
        {state === "done" ? copiedLabel : state === "error" ? failureLabel : ""}
      </span>
      <Button
        size="sm"
        appearance="quiet"
        aria-disabled={state === "pending"}
        aria-busy={state === "pending"}
        onClick={copy}
      >
        {copyLabel}
      </Button>
    </>
  )
}
export function CodeBlock({
  label,
  children,
  copyable = false,
  copyLabel = "Copy",
  copiedLabel = "Copied",
  failureLabel = "Copy failed. Select and copy the text manually.",
  className,
  ...props
}: CodeBlockProps) {
  return (
    <figure {...props} className={[s.root, className].filter(Boolean).join(" ")}>
      <figcaption>
        <span>{label}</span>
        {copyable && (
          <Copy
            key={children}
            text={children}
            copyLabel={copyLabel}
            copiedLabel={copiedLabel}
            failureLabel={failureLabel}
          />
        )}
      </figcaption>
      <pre tabIndex={0} role="region" aria-label={label}>
        <code>{children}</code>
      </pre>
    </figure>
  )
}
