import { promises as fs } from 'node:fs'
import path from 'node:path'
import { randomUUID } from 'node:crypto'
import { fileURLToPath } from 'node:url'

const directory = path.dirname(fileURLToPath(import.meta.url))
const dataDir = path.join(directory, 'data')
const storePath = path.join(dataDir, 'messages.json')

async function ensureStore() {
  await fs.mkdir(dataDir, { recursive: true })
  try {
    await fs.access(storePath)
  } catch {
    await fs.writeFile(storePath, '[]', 'utf8')
  }
}

/**
 * Persists a validated contact message.
 * Uses a local JSON file so the portfolio works without any external database setup.
 */
export async function saveMessage(message) {
  await ensureStore()
  const existing = JSON.parse(await fs.readFile(storePath, 'utf8'))
  const record = {
    id: randomUUID(),
    receivedAt: new Date().toISOString(),
    ...message,
  }
  existing.push(record)
  await fs.writeFile(storePath, JSON.stringify(existing, null, 2), 'utf8')
  return record
}
