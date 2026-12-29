"use client"
import { useLayoutEffect } from "react"
export function useInertBackground(content: HTMLElement | null) {
  // Radix hides siblings from the accessibility tree while trapping focus.
  // Restore interactivity before its close handler returns focus to the trigger.
  useLayoutEffect(() => {
    if (content?.isConnected) {
      const background = Array.from(content.ownerDocument.body.children).filter(
        (node): node is HTMLElement =>
          node instanceof HTMLElement &&
          !node.inert &&
          !node.contains(content) &&
          !node.matches("[aria-live], [role=status], [role=alert], script, style"),
      )
      for (const node of background) node.inert = true
      return () => {
        for (const node of background) node.inert = false
      }
    }
  }, [content])
}
