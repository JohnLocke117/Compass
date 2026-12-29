import s from "./Notice.module.css"
export type FeedbackTone = "neutral" | "success" | "error" | "warning" | "info"
export function Mark({ tone }: { tone: FeedbackTone }) {
  return (
    <svg
      className={s.mark}
      aria-hidden="true"
      viewBox="0 0 24 24"
      stroke="currentColor"
      fill="none"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {tone === "warning" ? (
        <path d="M12 3 1.5 21h21Z M12 10v4m0 3v.1" />
      ) : (
        <>
          <circle cx="12" cy="12" r="9.5" />
          <path
            d={
              tone === "success"
                ? "m8 12 3 3 5-6"
                : tone === "error"
                  ? "M9 9l6 6m0-6-6 6"
                  : "M12 16v-5m0-3v-.1"
            }
          />
        </>
      )}
    </svg>
  )
}
