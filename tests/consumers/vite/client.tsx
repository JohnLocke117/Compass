import { hydrateRoot } from "react-dom/client"
import { Example } from "./Example"
import "./host.css"
import "@johnlocke117/compass-ui/styles.css"
import "@johnlocke117/compass-ui/fonts.css"

hydrateRoot(document.getElementById("root")!, <Example />)
