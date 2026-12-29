"use client"
import { createContext, useContext, useState, useId, useLayoutEffect, type ReactNode } from "react"

function useQueue() {
  const [queue, update] = useState<string[]>([])
  const [modalCount, count] = useState(0)
  return { queue, update, modalCount, count }
}
const Queue = createContext<ReturnType<typeof useQueue> | null>(null)
export function NotificationQueue({ children }: { children: ReactNode }) {
  return <Queue value={useQueue()}>{children}</Queue>
}

export function useModalNotifications() {
  const count = useContext(Queue)?.count
  useLayoutEffect(() => {
    if (!count) return
    count((n) => n + 1)
    return () => count((n) => n - 1)
  }, [count])
}

export function useNotification(open: boolean) {
  const id = useId()
  const context = useContext(Queue)
  const update = context?.update
  useLayoutEffect(() => {
    if (!open || !update) return
    update((ids) => [...ids, id])
    return () => update((ids) => ids.filter((entry) => entry !== id))
  }, [id, open, update])
  return open && !!context && !context.modalCount && context.queue.slice(0, 3).includes(id)
}
