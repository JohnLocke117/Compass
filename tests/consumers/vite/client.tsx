import { hydrateRoot } from "react-dom/client"
import { Example } from "./Example"
import "./host.css"
import "compass-ui/styles.css"
import "compass-ui/fonts.css"

hydrateRoot(document.getElementById("root")!, <Example />)
