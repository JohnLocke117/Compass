import type { ComponentPropsWithRef, ReactNode } from "react"
import { Mark, type FeedbackTone } from "../Notice"
import shared from "../Notice.module.css"
import { Button } from "../../actions/Button"
import s from "./Alert.module.css"
export type AlertProps = Omit<
  ComponentPropsWithRef<"div">,
  "children" | "dangerouslySetInnerHTML"
> & { heading: string; action?: { label: string; onClick: () => void } } & {
  tone?: FeedbackTone
  children?: ReactNode
}
export function Alert({
  tone = "neutral",
  className,
  children,
  heading,
  action,
  ...props
}: AlertProps) {
  return (
    <div
      {...props}
      className={[s.root, shared[tone], shared.notice, className].filter(Boolean).join(" ")}
    >
      <Mark tone={tone} />
      <div className={shared.content}>
        <div>{heading}</div>
        {children != null && <div className={shared.detail}>{children}</div>}
        {action && (
          <div className={shared.actions}>
            <Button size="sm" appearance="secondary" onClick={action.onClick}>
              {action.label}
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
