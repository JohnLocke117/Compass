import { defineConfig } from "@playwright/test"
import { join } from "node:path"

const root = process.env.CONSUMER_DIR
if (!root) throw new Error("Run npm run test:consumers to prepare the isolated apps")
const apps = [
  {
    name: "vite",
    command: "node_modules/.bin/vite preview --host 127.0.0.1 --strictPort --port 6121",
    url: "http://127.0.0.1:6121",
  },
  {
    name: "next",
    command: "node_modules/.bin/next start --hostname 127.0.0.1 --port 6122",
    url: "http://127.0.0.1:6122",
  },
]
export default defineConfig({
  testMatch: "consumer.spec.ts",
  reporter: "list",
  outputDir: "../../test-results/consumers",
  webServer: apps.map(({ name, command, url }) => ({ cwd: join(root, name), command, url })),
  projects: apps.map(({ name, url }) => ({ name, use: { baseURL: url } })),
  use: { channel: "chromium", trace: "retain-on-failure", screenshot: "only-on-failure" },
})
