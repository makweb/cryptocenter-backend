// Historical public inputs for the fixed examples in compliance-test.mjs.
// Preload in the offline test process only. This file is not copied into runtime.
import assert from 'node:assert/strict'
const fixtures = new Map([
  ['/api/ecosystem', { projects: { terravault: { maxSupply: 12000 } } }],
  ['/api/public/index-signal', { ok: true, index: { current: 0.902, apy: 104 } }],
  ['/api/pool-analytics', {}],
])
const seen = new Set()
globalThis.fetch = async input => {
  const url = new URL(input)
  assert.equal(url.origin, 'https://admin.bergapp.com')
  assert(fixtures.has(url.pathname))
  seen.add(url.pathname)
  return Response.json(fixtures.get(url.pathname))
}
process.on('exit', () => assert.equal(seen.size, fixtures.size))
