import type { ReactNode } from "react"
import "../host.css"
import "compass-ui/styles.css"
import "compass-ui/fonts.css"

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="data:," />
      </head>
      <body>{children}</body>
    </html>
  )
}
