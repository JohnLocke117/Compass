import type { ComponentPropsWithRef, ReactNode } from "react"
import { type FeedbackTone } from "../Notice"
import shared from "../Notice.module.css"

import s from "./Status.module.css"
export type StatusProps = Omit<
  ComponentPropsWithRef<"span">,
  "children" | "dangerouslySetInnerHTML"
> & { tone?: FeedbackTone; children: ReactNode; size?: "sm" | "md" }
export function Status({
  tone = "neutral",
  className,
  children,
  size = "md",
  ...props
}: StatusProps) {
  return (
    <span
      {...props}
      className={[s.root, shared[tone], size === "sm" && s.small, className]
        .filter(Boolean)
        .join(" ")}
    >
      <span>{children}</span>
    </span>
  )
}
export type { FeedbackTone }
