import type { ComponentPropsWithRef, ReactNode } from "react"
import s from "./Metric.module.css"
export type MetricProps = Omit<ComponentPropsWithRef<"figure">, "dangerouslySetInnerHTML"> & {
  label: string
  value: string | number
  children?: ReactNode
}
export function Metric({ label, value, children, className, ...props }: MetricProps) {
  return (
    <figure {...props} className={[s.root, className].filter(Boolean).join(" ")}>
      <figcaption>{label}</figcaption>
      <span className={s.value}>{value}</span>
      {children}
    </figure>
  )
}
