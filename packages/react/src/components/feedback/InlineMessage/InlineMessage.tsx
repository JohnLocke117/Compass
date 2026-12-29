import type { ComponentPropsWithRef, ReactNode } from "react"
import { Mark, type FeedbackTone } from "../Notice"
import shared from "../Notice.module.css"

import s from "./InlineMessage.module.css"
export type InlineMessageProps = Omit<
  ComponentPropsWithRef<"span">,
  "children" | "dangerouslySetInnerHTML"
> & { tone?: FeedbackTone; children: ReactNode }
export function InlineMessage({
  tone = "neutral",
  className,
  children,
  ...props
}: InlineMessageProps) {
  return (
    <span {...props} className={[s.root, shared[tone], className].filter(Boolean).join(" ")}>
      <Mark tone={tone} />
      <span>{children}</span>
    </span>
  )
}
