import type { ComponentPropsWithRef } from "react"
import s from "./Skeleton.module.css"
export type SkeletonProps = Omit<
  ComponentPropsWithRef<"span">,
  "children" | "dangerouslySetInnerHTML"
> & { shape?: "text" | "rectangle" | "circle" }
export function Skeleton({ shape = "text", className, ...props }: SkeletonProps) {
  return (
    <span
      {...props}
      aria-hidden="true"
      className={[s.root, s[shape], className].filter(Boolean).join(" ")}
    />
  )
}
