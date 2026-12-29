import type { ComponentPropsWithRef } from "react"
import s from "./ProgressBar.module.css"
export type ProgressBarProps = Omit<
  ComponentPropsWithRef<"div">,
  | "children"
  | "role"
  | "aria-valuenow"
  | "aria-valuemin"
  | "aria-valuemax"
  | "dangerouslySetInnerHTML"
> &
  ({ "aria-label": string } | { "aria-labelledby": string }) & { shape?: "linear" | "low-wave" } & (
    | { state?: "determinate" | "paused" | "error"; value: number }
    | { state: "indeterminate" | "complete"; value?: never }
  )
export function ProgressBar({
  shape = "linear",
  state = "determinate",
  value,
  className,
  ...props
}: ProgressBarProps) {
  const amount =
    state === "indeterminate"
      ? undefined
      : state === "complete"
        ? 100
        : Math.max(0, Math.min(100, Number.isFinite(value) ? (value ?? 0) : 0))
  return (
    <div
      {...props}
      data-empty={amount === 0 || undefined}
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={amount}
      className={[s.root, s[state], className].filter(Boolean).join(" ")}
    >
      <div className={s.segment} style={{ width: (amount ?? 100 / 3) + "%" }}>
        <div className={shape === "linear" ? s.linear : s.wave} />
      </div>
    </div>
  )
}
