import type { ComponentPropsWithRef, ReactNode } from "react"
import { Skeleton } from "../../feedback/Skeleton"
import s from "./Table.module.css"
export type TableProps = Omit<ComponentPropsWithRef<"table">, "dangerouslySetInnerHTML"> & {
  caption: string
  density?: "compact" | "default" | "touch"
  pinFirstColumn?: boolean
}
export function Table({
  caption,
  density = "default",
  pinFirstColumn,
  className,
  children,
  ...props
}: TableProps) {
  return (
    <div className={s.viewport} role="region" aria-label={caption} tabIndex={0}>
      <table
        {...props}
        className={[s.table, s[density], pinFirstColumn && s.pin, className]
          .filter(Boolean)
          .join(" ")}
      >
        <caption>{caption}</caption>
        {children}
      </table>
    </div>
  )
}
export type TableHeaderCellProps = Omit<
  ComponentPropsWithRef<"th">,
  "align" | "aria-sort" | "dangerouslySetInnerHTML" | "children"
> & { align?: "start" | "end" } & (
    | {
        sort?: "available" | "ascending" | "descending"
        onSort: (direction: "ascending" | "descending") => void
        children: string
      }
    | { sort?: never; onSort?: never; children: ReactNode }
  )
export function TableHeaderCell({
  align = "start",
  sort,
  onSort,
  children,
  className,
  scope = "col",
  ...props
}: TableHeaderCellProps) {
  const active = sort === "ascending" || sort === "descending"
  return (
    <th
      {...props}
      scope={scope}
      aria-sort={active ? sort : undefined}
      className={[s.heading, s[align], className].filter(Boolean).join(" ")}
    >
      {onSort ? (
        <button
          type="button"
          onClick={() => onSort(sort === "ascending" ? "descending" : "ascending")}
          className={s.sort}
        >
          {children}
          <svg aria-hidden viewBox="0 0 20 20" stroke="currentColor" strokeWidth="1.5" fill="none">
            <path
              d={
                sort === "ascending"
                  ? "M10 17V3m-6 6 6-6 6 6"
                  : sort === "descending"
                    ? "M10 3v14m-6-6 6 6 6-6"
                    : "M6 16V4M2 8l4-4 4 4m4-4v12m-4-4 4 4 4-4"
              }
            />
          </svg>
        </button>
      ) : (
        children
      )}
    </th>
  )
}
export type TableCellProps = Omit<
  ComponentPropsWithRef<"td">,
  "children" | "dangerouslySetInnerHTML"
> &
  (
    | {
        kind?: "text" | "identifier" | "number" | "selection" | "action"
        children: ReactNode
        description?: never
      }
    | { kind: "description"; children: string; description: string }
    | { kind: "loading" | "missing"; children?: never; description?: never; label?: string }
  )
export function TableCell({ className, ...props }: TableCellProps) {
  if (props.kind === "missing" || props.kind === "loading") {
    const { kind, label, ...rest } = props
    return (
      <td {...rest} className={[s.cell, s[kind], className].filter(Boolean).join(" ")}>
        {kind === "loading" ? <Skeleton style={{ width: "100%" }} /> : <span aria-hidden>—</span>}
        <span className={s.sr}>{label ?? (kind === "loading" ? "Loading" : "Not available")}</span>
      </td>
    )
  }
  const { kind = "text", description, children, ...rest } = props
  return (
    <td {...rest} className={[s.cell, s[kind], className].filter(Boolean).join(" ")}>
      {children}
      {description && <span className={s.detail}>{description}</span>}
    </td>
  )
}
