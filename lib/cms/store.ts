// Stockage serveur du back-office.
// - Base Upstash Redis (Vercel → Storage → Upstash for Redis) si les variables
//   KV_REST_API_URL / KV_REST_API_TOKEN (ou UPSTASH_REDIS_REST_URL / _TOKEN)
//   sont définies : les modifications sont partagées par tous les visiteurs.
// - Sinon, fichier local .data/cms.json (développement, hébergement classique).
//   Sur Vercel sans base, l'enregistrement est refusé (disque en lecture seule).
import { promises as fs } from 'node:fs'
import path from 'node:path'
import { EMPTY_CMS, type CmsData } from './types'

const DATA_KEY = 'fif:cms:data:v1'
const IMAGE_PREFIX = 'fif:cms:img:'
const LOCAL_DIR = path.join(process.cwd(), '.data')
const LOCAL_FILE = path.join(LOCAL_DIR, 'cms.json')

function redisConfig() {
  const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN
  return url && token ? { url: url.replace(/\/$/, ''), token } : null
}

export type StorageMode = 'redis' | 'file' | 'unavailable'

export function storageMode(): StorageMode {
  if (redisConfig()) return 'redis'
  return process.env.VERCEL ? 'unavailable' : 'file'
}

async function redis(command: (string | number)[]) {
  const cfg = redisConfig()!
  const res = await fetch(cfg.url, {
    method: 'POST',
    headers: { Authorization: `Bearer ${cfg.token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(command),
  })
  if (!res.ok) throw new Error(`Base de données indisponible (${res.status})`)
  const json = (await res.json()) as { result?: unknown; error?: string }
  if (json.error) throw new Error(json.error)
  return json.result
}

function normalize(raw: unknown): CmsData {
  if (!raw || typeof raw !== 'object') return structuredClone(EMPTY_CMS)
  const d = raw as Partial<CmsData>
  return {
    version: d.version ?? 0,
    collections: d.collections ?? {},
    sheets: d.sheets ?? {},
    settings: { ...EMPTY_CMS.settings, ...(d.settings ?? {}) },
    private: d.private ?? {},
  }
}

/** Lève une erreur si la lecture échoue : des données vides seraient réenregistrées par updateCms. */
export async function readCms(): Promise<CmsData> {
  return parse(await readText())
}

const parse = (text: string) => normalize(text ? JSON.parse(text) : null)

async function readText(): Promise<string> {
  const mode = storageMode()
  if (mode === 'redis') return ((await redis(['GET', DATA_KEY])) as string | null) ?? ''
  if (mode === 'file') {
    return fs.readFile(LOCAL_FILE, 'utf8').catch((e: NodeJS.ErrnoException) => {
      if (e.code === 'ENOENT') return ''
      throw e
    })
  }
  return ''
}

// Écrit seulement si les données commencent toujours par ARGV[1] (leur version à la lecture).
const WRITE_IF_UNCHANGED = `
local current = redis.call('GET', KEYS[1]) or ''
if (ARGV[1] == '' and current ~= '') or string.sub(current, 1, #ARGV[1]) ~= ARGV[1] then return 0 end
redis.call('SET', KEYS[1], ARGV[2])
return 1`

async function writeText(before: string, text: string): Promise<boolean> {
  if (storageMode() === 'redis') {
    const expected = before.match(/^\{"version":\d+,/)?.[0] ?? before
    return (await redis(['EVAL', WRITE_IF_UNCHANGED, 1, DATA_KEY, expected, text])) === 1
  }
  await fs.mkdir(LOCAL_DIR, { recursive: true })
  await fs.writeFile(LOCAL_FILE, text)
  return true
}

export class StorageUnavailableError extends Error {}

const MAX_ATTEMPTS = 8
// shortcut: file d'attente propre à ce processus, le mode fichier suppose donc un seul serveur (sinon, utiliser Redis).
let queue: Promise<unknown> = Promise.resolve()

/** Lit, modifie puis enregistre les données ; incrémente la version.
 *  `mutate` est rejouée sur les données à jour si un autre enregistrement a eu lieu entre-temps. */
export function updateCms(mutate: (data: CmsData) => void): Promise<CmsData> {
  const run = queue.then(() => applyUpdate(mutate))
  queue = run.catch(() => {})
  return run
}

async function applyUpdate(mutate: (data: CmsData) => void): Promise<CmsData> {
  if (storageMode() === 'unavailable') throw new StorageUnavailableError('Aucune base de données n’est connectée : connectez Upstash Redis au projet Vercel pour enregistrer les modifications.')
  for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt++) {
    if (attempt) await new Promise((r) => setTimeout(r, Math.random() * 100 * attempt))
    const before = await readText()
    const data = parse(before)
    mutate(data)
    data.version = Math.max(data.version + 1, Date.now())
    if (await writeText(before, JSON.stringify(data))) return data
  }
  throw new Error('D’autres modifications sont en cours : réessayez dans un instant.')
}

// --- Images envoyées depuis le back-office ---------------------------------
export async function saveImage(id: string, contentType: string, base64: string) {
  const mode = storageMode()
  if (mode === 'unavailable') throw new StorageUnavailableError('Aucune base de données n’est connectée.')
  const value = JSON.stringify({ contentType, base64 })
  if (mode === 'redis') await redis(['SET', IMAGE_PREFIX + id, value])
  else {
    await fs.mkdir(path.join(LOCAL_DIR, 'images'), { recursive: true })
    await fs.writeFile(path.join(LOCAL_DIR, 'images', `${id}.json`), value)
  }
}

export async function readImage(id: string): Promise<{ contentType: string; data: Buffer } | null> {
  if (!/^[a-z0-9-]+$/i.test(id)) return null
  try {
    const mode = storageMode()
    let raw: string | null = null
    if (mode === 'redis') raw = (await redis(['GET', IMAGE_PREFIX + id])) as string | null
    else if (mode === 'file') raw = await fs.readFile(path.join(LOCAL_DIR, 'images', `${id}.json`), 'utf8').catch(() => null)
    if (!raw) return null
    const { contentType, base64 } = JSON.parse(raw) as { contentType: string; base64: string }
    return { contentType, data: Buffer.from(base64, 'base64') }
  } catch {
    return null
  }
}
