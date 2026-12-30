// Vérifie que ni une lecture Redis en échec, ni un enregistrement simultané
// n'écrasent les données du back-office.
// Usage : pnpm test:cms
import assert from 'node:assert/strict'
import { registerHooks } from 'node:module'

registerHooks({ resolve: (s, ctx, next) => next(s === './types' ? './types.ts' : s, ctx) })
process.env.KV_REST_API_URL = 'http://redis.test'
process.env.KV_REST_API_TOKEN = 'test'

let stored = JSON.stringify({ version: 1, collections: { articles: { upserts: { a: { id: 'a' } }, deleted: [] } } })
let failRead = true
globalThis.fetch = async (_url, { body }) => {
  const [command, ...args] = JSON.parse(body)
  if (command === 'GET') return failRead ? new Response('', { status: 503 }) : Response.json({ result: stored })
  assert.equal(command, 'EVAL')
  // Même règle que le script Lua de store.ts.
  const [, , , expected, text] = args
  const unchanged = expected ? stored.startsWith(expected) : !stored
  if (unchanged) stored = text
  return Response.json({ result: unchanged ? 1 : 0 })
}

const { updateCms } = await import('../lib/cms/store.ts')
const before = stored
const edit = (d) => { d.settings.tagline = 'nouveau' }

await assert.rejects(updateCms(edit), /503/)
assert.equal(stored, before)

failRead = false
await updateCms(edit)
assert.ok(JSON.parse(stored).collections.articles.upserts.a)
assert.equal(JSON.parse(stored).settings.tagline, 'nouveau')
// Un autre serveur enregistre entre la lecture et l'écriture : les deux modifications sont gardées.
let calls = 0
await updateCms((d) => {
  if (++calls === 1) {
    const other = JSON.parse(stored)
    other.version++
    other.settings.season = 'autre serveur'
    stored = JSON.stringify(other)
  }
  d.settings.address = 'ici'
})
assert.equal(calls, 2)
assert.equal(JSON.parse(stored).settings.season, 'autre serveur')
assert.equal(JSON.parse(stored).settings.address, 'ici')

// Premier enregistrement, base vide, puis plusieurs à la fois.
stored = ''
await Promise.all(['a', 'b', 'c'].map((id) => updateCms((d) => { d.sheets[id] = {} })))
assert.deepEqual(Object.keys(JSON.parse(stored).sheets).sort(), ['a', 'b', 'c'])
console.log('Sauvegarde du back-office : OK')
