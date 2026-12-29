import type { ComponentPropsWithRef, ReactNode } from "react"
import { Link } from "../../actions/Link"
import s from "./ListItem.module.css"
export type ListItemProps = Omit<
  ComponentPropsWithRef<"li">,
  "children" | "dangerouslySetInnerHTML"
> & {
  label: string
  description?: string
  leadingIcon?: ReactNode
  trailing?: ReactNode
  href?: string
}
export function ListItem({
  label,
  description,
  leadingIcon,
  trailing,
  href,
  className,
  ...props
}: ListItemProps) {
  return (
    <li {...props} className={[s.item, className].filter(Boolean).join(" ")}>
      {leadingIcon && (
        <span className={s.icon} aria-hidden>
          {leadingIcon}
        </span>
      )}
      <div className={s.content}>
        {href ? <Link href={href}>{label}</Link> : <span className={s.title}>{label}</span>}
        {description && <span className={s.detail}>{description}</span>}
      </div>
      {trailing}
    </li>
  )
}
