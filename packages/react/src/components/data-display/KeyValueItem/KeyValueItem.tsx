import type { ComponentPropsWithRef, ReactNode } from "react"
import s from "./KeyValueItem.module.css"
export type KeyValueItemProps = Omit<
  ComponentPropsWithRef<"div">,
  "children" | "dangerouslySetInnerHTML"
> & { label: string; layout?: "aligned" | "stacked" } & (
    | {
        kind?: "text" | "identifier"
        children: ReactNode
        action?: ReactNode
        missingLabel?: never
      }
    | { kind: "missing"; children?: never; action?: never; missingLabel?: string }
  )
export function KeyValueItem({
  label,
  layout = "aligned",
  className,
  ...props
}: KeyValueItemProps) {
  const { kind, children, action, missingLabel = "Not available", ...attrs } = props
  return (
    <div {...attrs} className={[s.item, s[layout], className].filter(Boolean).join(" ")}>
      <dt>{label}</dt>
      <dd>
        <span className={kind && s[kind]}>{kind === "missing" ? missingLabel : children}</span>
        {action}
      </dd>
    </div>
  )
}
