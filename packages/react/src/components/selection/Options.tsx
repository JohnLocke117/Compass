import styles from "./Options.module.css"
export interface SelectionOption {
  value: string
  label: string
  disabled?: boolean
}
export function OptionMark({ selected }: { selected: boolean }) {
  return (
    <svg
      aria-hidden="true"
      className={styles.mark}
      visibility={selected ? "visible" : "hidden"}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
    >
      <path d="m4 12 5 5L20 6" />
    </svg>
  )
}
export function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      aria-hidden="true"
      className={styles.chevron}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
    >
      <path d={open ? "m6 15 6-6 6 6" : "m6 9 6 6 6-6"} />
    </svg>
  )
}
