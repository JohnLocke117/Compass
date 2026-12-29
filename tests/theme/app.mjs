import { createElement as h, useEffect, useState } from "react"
import { createPortal } from "react-dom"
import { CompassProvider, CompassScope, useCompass } from "@johnlocke117/compass-ui"

function Probe({ id }) {
  const { mode, resolvedMode, setMode } = useCompass()
  return h(
    "button",
    { id, onClick: () => setMode(mode === "dark" ? "light" : "dark") },
    mode + "/" + resolvedMode,
  )
}

function Portal({ id = "portal" }) {
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  return mounted && createPortal(h(CompassScope, null, h(Probe, { id })), document.body)
}

export function App() {
  const [requested, request] = useState("none")
  return h(
    "main",
    null,
    h(Probe, { id: "outside" }),
    h(
      CompassProvider,
      { storageKey: "example", nonce: "test" },
      h(Probe, { id: "saved" }),
      h(Portal, { id: "livePortal" }),
      h(CompassScope, { mode: "light" }, h(Probe, { id: "preview" }), h(Portal)),
      h(CompassScope, { mode: "dark" }, h(Probe, { id: "night" })),
    ),
    h(CompassProvider, { mode: "light", onModeChange: request }, h(Probe, { id: "controlled" })),
    h("output", null, requested),
  )
}
