// Vérifie qu'une lecture Redis en échec n'écrase jamais les données du back-office.
// Usage : pnpm test:cms
import assert from 'node:assert/strict'
import { registerHooks } from 'node:module'

registerHooks({ resolve: (s, ctx, next) => next(s === './types' ? './types.ts' : s, ctx) })
process.env.KV_REST_API_URL = 'http://redis.test'
process.env.KV_REST_API_TOKEN = 'test'

let stored = JSON.stringify({ version: 1, collections: { articles: { upserts: { a: { id: 'a' } }, deleted: [] } } })
let failRead = true
globalThis.fetch = async (_url, { body }) => {
  const [command, , value] = JSON.parse(body)
  if (command === 'GET') return failRead ? new Response('', { status: 503 }) : Response.json({ result: stored })
  stored = value
  return Response.json({ result: 'OK' })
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
console.log('Sauvegarde du back-office : OK')
