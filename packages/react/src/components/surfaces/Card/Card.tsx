import type { ComponentPropsWithRef, ReactNode } from "react"
import { Status, type FeedbackTone } from "../../feedback/Status"
import s from "./Card.module.css"
interface Summary {
  heading: string
  status?: { tone: FeedbackTone; label: string }
  metadata?: string
  description?: string
}
export type CardProps = Summary &
  (
    | (Omit<ComponentPropsWithRef<"article">, "dangerouslySetInnerHTML"> & {
        href?: never
        destination?: never
      })
    | (Omit<ComponentPropsWithRef<"a">, "children" | "dangerouslySetInnerHTML"> & {
        href: string
        destination: string
        children?: never
      })
  )
export function Card({ heading, status, metadata, description, className, ...props }: CardProps) {
  const content: ReactNode = (
    <>
      <span className={s.header}>
        <span className={s.title}>{heading}</span>
        {status && (
          <Status size="sm" tone={status.tone}>
            {status.label}
          </Status>
        )}
      </span>
      {description && <span>{description}</span>}
      {metadata && <span className={s.meta}>{metadata}</span>}
    </>
  )
  const classes = [s.card, className].filter(Boolean).join(" ")
  if (props.href !== undefined) {
    const { destination, ...link } = props
    return (
      <a {...link} className={classes}>
        {content}
        <span className={s.destination}>
          {destination} <span aria-hidden="true">→</span>
        </span>
      </a>
    )
  }
  const { children, ...article } = props
  return (
    <article {...article} className={classes}>
      {content}
      {children != null && <div className={s.actions}>{children}</div>}
    </article>
  )
}
