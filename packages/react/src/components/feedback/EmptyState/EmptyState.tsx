import type { ComponentPropsWithRef, ReactNode } from "react"
import s from "./EmptyState.module.css"
export type EmptyStateProps = Omit<ComponentPropsWithRef<"div">, "dangerouslySetInnerHTML"> & {
  icon?: ReactNode
  layout?: "inline" | "centered" | "onboarding"
  heading: string
  action?: ReactNode
}
export function EmptyState({
  heading,
  icon,
  layout,
  children,
  action,
  className,
  ...props
}: EmptyStateProps) {
  return (
    <div {...props} data-layout={layout} className={[s.root, className].filter(Boolean).join(" ")}>
      <div className={s.copy}>
        <strong>
          {icon && (
            <span aria-hidden="true" className={s.icon}>
              {icon}
            </span>
          )}
          {heading}
        </strong>
        {children}
      </div>
      {action}
    </div>
  )
}
