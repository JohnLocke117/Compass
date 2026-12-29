import { connection } from "next/server"
import { Example } from "../Example"

export default async function Page() {
  await connection()
  return <Example />
}
