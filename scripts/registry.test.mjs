import assert from "node:assert/strict"
import test from "node:test"
import { registryReady, waitForRegistry } from "./registry.mjs"

const release = { name: "@johnlocke117/compass-ui", version: "0.1.0", integrity: "sha512-expected" }
const { name, version, integrity } = release
const entry = { name, version, dist: { integrity } }
const index = (latest) => ({
  status: 200,
  json: async () => ({ versions: { [version]: entry }, "dist-tags": { latest } }),
})

test("an existing version can skip publication before latest catches up", async () => {
  assert.equal(
    await registryReady(release, {
      request: async () => ({ status: 200, json: async () => entry }),
    }),
    true,
  )
  const results = [{ status: 404 }, index("0.0.0"), index(version)]
  await waitForRegistry(release, {
    request: async () => results.shift(),
    pause: async () => {},
    retries: 2,
  })
  assert.equal(results.length, 0)
})

test("stop on a mismatch or registry error and bound the visibility wait", async () => {
  await assert.rejects(
    waitForRegistry({ ...release, integrity: "other" }, { request: async () => index(version) }),
    /differs/,
  )
  await assert.rejects(
    registryReady(release, { request: async () => ({ status: 503 }) }),
    /lookup failed/,
  )
  await assert.rejects(
    waitForRegistry(release, { request: async () => index("0.0.0"), retries: 0 }),
    /not converged/,
  )
})
