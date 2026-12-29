import { createElement } from "react"
import { hydrateRoot } from "react-dom/client"
import { App } from "./app.mjs"
import "compass-ui/styles.css"
import "compass-ui/fonts.css"

const root = hydrateRoot(document.querySelector("#root"), createElement(App), {
  onRecoverableError(error) {
    throw error
  },
})
window.unmount = () => root.unmount()
