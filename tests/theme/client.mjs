import { createElement } from "react"
import { hydrateRoot } from "react-dom/client"
import { App } from "./app.mjs"
import "@johnlocke117/compass-ui/styles.css"
import "@johnlocke117/compass-ui/fonts.css"

const root = hydrateRoot(document.querySelector("#root"), createElement(App), {
  onRecoverableError(error) {
    throw error
  },
})
window.unmount = () => root.unmount()
