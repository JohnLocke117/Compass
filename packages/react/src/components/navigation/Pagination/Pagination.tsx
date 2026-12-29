import type { ComponentPropsWithRef } from "react"
import s from "./Pagination.module.css"
export type PaginationProps = Omit<
  ComponentPropsWithRef<"nav">,
  "children" | "dangerouslySetInnerHTML"
> & { previous?: string; next?: string; previousLabel?: string; nextLabel?: string } & (
    | {
        pages: readonly (number | null)[]
        current: number
        hrefForPage: (page: number) => string
        pageLabel?: (page: number) => string
        position?: never
      }
    | { position?: string; pages?: never; current?: never; hrefForPage?: never; pageLabel?: never }
  )
export function Pagination({
  previous,
  next,
  previousLabel = "Previous page",
  nextLabel = "Next page",
  pages,
  current,
  hrefForPage,
  pageLabel = (n) => "Page " + n,
  position,
  "aria-label": label = "Pagination",
  ...props
}: PaginationProps) {
  function step(href: string | undefined, name: string, back: boolean) {
    return (
      <a
        className={s.item}
        href={href}
        role="link"
        aria-disabled={!href || undefined}
        aria-label={name}
      >
        <svg aria-hidden viewBox="0 0 20 20">
          <path
            d={back ? "m12 5-5 5 5 5" : "m8 5 5 5-5 5"}
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>
      </a>
    )
  }
  return (
    <nav {...props} aria-label={label}>
      <div className={s.list}>
        {step(previous, previousLabel, true)}
        {pages && hrefForPage
          ? pages.map((n, i) =>
              n === null ? (
                <span key={"gap" + i} aria-hidden className={s.gap}>
                  …
                </span>
              ) : (
                <a
                  className={s.item}
                  key={n}
                  href={hrefForPage(n)}
                  aria-label={pageLabel(n)}
                  aria-current={current === n ? "page" : undefined}
                >
                  {n}
                </a>
              ),
            )
          : position}
        {step(next, nextLabel, false)}
      </div>
    </nav>
  )
}
