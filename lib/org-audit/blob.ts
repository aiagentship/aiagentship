// Vercel Blob plumbing for the AI-Native Org Audit.
//
// Every API route runs on its own serverless instance, so the file store can
// never be shared between `create`, `start`, `answers` and `result`. When a
// Blob store is configured (`BLOB_STORE_ID` or `BLOB_READ_WRITE_TOKEN`, which
// is the case on every Vercel deployment after `vercel storage connect`), rows
// are stored one blob each under `org_audit/` and every instance reads the
// same data. Without it — local dev and tests — callers fall back to files.
//
// Authentication is resolved by @vercel/blob itself: on Vercel it exchanges
// the function's OIDC token (`x-vercel-oidc-token`) for short-lived store
// credentials, so no long-lived secret sits in the environment.

import { del as blobDel, get as blobGet, list as blobList, put as blobPut } from '@vercel/blob'

/** True when a shared Blob store is configured; false means the file store. */
export const blobEnabled = Boolean(process.env.BLOB_STORE_ID || process.env.BLOB_READ_WRITE_TOKEN)

const ROOT = 'org_audit'

/** Blob pathname for one row: `org_audit/<kind>/<id>.json`. */
export const blobPath = (kind: string, id: string) => `${ROOT}/${kind}/${id}.json`

const prefixFor = (kind: string) => `${ROOT}/${kind}/`

/**
 * Read one row. Returns null when the blob does not exist or is not valid
 * JSON. `useCache: false` bypasses the CDN so a run written by one instance
 * is visible to the next one immediately.
 */
export async function blobRead<T>(kind: string, id: string): Promise<T | null> {
  const found = await blobGet(blobPath(kind, id), { access: 'private', useCache: false })
  if (!found || found.statusCode !== 200) return null
  try {
    const parsed = JSON.parse(await streamText(found.stream)) as T
    return parsed && typeof parsed === 'object' ? parsed : null
  } catch {
    return null
  }
}

/**
 * Write one row, overwriting what is there. Errors propagate on purpose: a
 * swallowed write would resurface later as a missing run, which is exactly the
 * bug this backend exists to fix.
 */
export async function blobWrite(kind: string, id: string, value: unknown): Promise<void> {
  await blobPut(blobPath(kind, id), JSON.stringify(value), {
    access: 'private',
    allowOverwrite: true,
    contentType: 'application/json',
  })
}

/** Every row under a kind with the time it was last written. */
export async function blobListRows(kind: string): Promise<{ id: string; uploadedAt: Date }[]> {
  const prefix = prefixFor(kind)
  const rows: { id: string; uploadedAt: Date }[] = []
  let cursor: string | undefined
  do {
    const page = await blobList({ prefix, limit: 1000, cursor })
    for (const blob of page.blobs) {
      const id = blob.pathname.slice(prefix.length).replace(/\.json$/, '')
      if (id) rows.push({ id, uploadedAt: blob.uploadedAt })
    }
    cursor = page.hasMore ? page.cursor : undefined
  } while (cursor)
  return rows
}

/** Delete one row. Deleting a row that is not there is not an error. */
export async function blobRemove(kind: string, id: string): Promise<void> {
  await blobDel(blobPath(kind, id))
}

async function streamText(stream: ReadableStream<Uint8Array>): Promise<string> {
  const reader = stream.getReader()
  const chunks: Uint8Array[] = []
  for (;;) {
    const { done, value } = await reader.read()
    if (done) break
    if (value) chunks.push(value)
  }
  const total = chunks.reduce((sum, chunk) => sum + chunk.length, 0)
  const out = new Uint8Array(total)
  let offset = 0
  for (const chunk of chunks) {
    out.set(chunk, offset)
    offset += chunk.length
  }
  return new TextDecoder().decode(out)
}
