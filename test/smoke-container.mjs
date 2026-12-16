import assert from 'node:assert/strict'
const url = 'http://127.0.0.1:8080'
const r = await fetch(url + '/health', {headers: {Origin: 'https://cryptocenter.finance'}})
assert.equal(r.status, 200)
assert.equal(r.headers.get('access-control-allow-origin'), 'https://cryptocenter.finance')
assert.equal((await r.json()).ok, true)
assert.equal((await fetch(url + '/api/labels/invalid')).status, 400)
console.log('health, CORS and input validation passed')
