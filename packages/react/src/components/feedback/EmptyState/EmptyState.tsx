import type { ComponentPropsWithRef, ReactNode } from "react"
import s from "./EmptyState.module.css"
export type EmptyStateProps = Omit<ComponentPropsWithRef<"div">, "dangerouslySetInnerHTML"> & {
  heading: string
  action?: ReactNode
}
export function EmptyState({ heading, children, action, className, ...props }: EmptyStateProps) {
  return (
    <div {...props} className={[s.root, className].filter(Boolean).join(" ")}>
      <div className={s.copy}>
        <strong>{heading}</strong>
        {children}
      </div>
      {action}
    </div>
  )
}
