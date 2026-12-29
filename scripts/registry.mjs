import assert from "node:assert/strict"
import { setTimeout as delay } from "node:timers/promises"

export async function registryReady(
  { name, version, integrity },
  { latest = false, request = globalThis.fetch } = {},
) {
  const endpoint = "https://registry.npmjs.org/" + name.replace("/", "%2f")
  const response = await request(latest ? endpoint : endpoint + "/" + version, {
    signal: globalThis.AbortSignal.timeout(15000),
    cache: "no-store",
  })
  if (response.status === 404) return false
  assert.equal(response.status, 200, "Registry lookup failed")
  const data = await response.json()
  const published = latest ? data.versions?.[version] : data
  if (latest && !published) return false
  assert.equal(published.name, name)
  assert.equal(published.version, version)
  assert.equal(
    published.dist.integrity,
    integrity,
    "Registry version differs from the approved archive",
  )
  return !latest || data["dist-tags"]?.latest === version
}

// npm can expose the tarball several minutes before the package index catches up.
export async function waitForRegistry(release, { request, pause = delay, retries = 60 } = {}) {
  for (let attempt = 0; attempt <= retries; attempt++) {
    if (await registryReady(release, { latest: true, request })) return
    if (attempt < retries) await pause(10000)
  }
  throw new Error("npm latest has not converged. Check the registry before retrying verification.")
}
