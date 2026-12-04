// Server-side Plunk (useplunk.com) client.
// Keys live only in server environment variables, never in client code, URLs, or logs.
//   PLUNK_SECRET_KEY (sk_*), required for sending email (/v1/send).
//   PLUNK_API_KEY is accepted as a server-only alias.
//   PLUNK_PUBLIC_KEY  (pk_*), event tracking (/v1/track); the secret key is preferred when present.

const PLUNK_API = 'https://next-api.useplunk.com'

const TIMEOUT_MS = 10_000

type PlunkResult = { ok: boolean; error?: string; emailId?: string; status?: string }

function serverKey(mode: 'send' | 'track'): string | undefined {
  if (mode === 'send') return process.env.PLUNK_SECRET_KEY || process.env.PLUNK_API_KEY
  // /v1/track accepts either key, but some projects issue send-only secret keys;
  // prefer the public key when available so tracking never depends on send scopes.
  return process.env.PLUNK_PUBLIC_KEY || process.env.PLUNK_SECRET_KEY || process.env.PLUNK_API_KEY
}

async function plunkPost(
  mode: 'send' | 'track',
  path: string,
  payload: Record<string, unknown>,
): Promise<PlunkResult> {
  const key = serverKey(mode)
  if (!key) return { ok: false, error: mode === 'send' ? 'plunk_secret_key_missing' : 'plunk_key_missing' }
  try {
    const response = await fetch(`${PLUNK_API}${path}`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    })
    const body = (await response.json().catch(() => null)) as
      | { success?: boolean; error?: { code?: string; message?: string }; data?: { emails?: { email?: string; status?: string }[] } }
      | null
    if (!response.ok || body?.success === false) {
      // Only the machine-readable error code is surfaced, never request headers or keys.
      return { ok: false, error: body?.error?.code || `http_${response.status}` }
    }
    const first = body?.data?.emails?.[0]
    return { ok: true, emailId: first?.email, status: first?.status }
  } catch {
    return { ok: false, error: 'network_error' }
  }
}

/**
 * Record a contact event in Plunk. Auto-creates or upserts the contact.
 * Works with either key (the public key is enough for tracking).
 */
export function trackPlunkEvent(input: {
  email: string
  event: string
  data?: Record<string, unknown>
}): Promise<PlunkResult> {
  return plunkPost('track', '/v1/track', {
    email: input.email,
    event: input.event,
    ...(input.data ? { data: input.data } : {}),
  })
}

/** Send a transactional email through Plunk. Requires PLUNK_SECRET_KEY (sk_*). */
export function sendPlunkEmail(input: {
  to: string
  subject: string
  body: string
  replyTo?: string
  /** Sender address. Defaults to PLUNK_FROM_EMAIL (+ PLUNK_FROM_NAME) env vars. Required by Plunk. */
  from?: string | { name?: string; email: string }
  /** Custom headers to pass through to the sent message (e.g. List-Unsubscribe). */
  headers?: Record<string, string>
}): Promise<PlunkResult> {
  const envFrom = process.env.PLUNK_FROM_EMAIL
  const envName = process.env.PLUNK_FROM_NAME
  const from =
    input.from ??
    (envFrom ? (envName ? { name: envName, email: envFrom } : envFrom) : undefined)
  return plunkPost('send', '/v1/send', {
    to: input.to,
    subject: input.subject,
    body: input.body,
    ...(from ? { from } : {}),
    ...(input.replyTo ? { replyTo: input.replyTo } : {}),
    ...(input.headers ? { headers: input.headers } : {}),
  })
}

/**
 * Unsubscribe a contact in Plunk (POST /v1/contacts/unsubscribe).
 * Works with either secret or public key. Best effort: never throws.
 */
export async function unsubscribePlunkContact(email: string): Promise<PlunkResult> {
  const key = process.env.PLUNK_SECRET_KEY || process.env.PLUNK_PUBLIC_KEY || process.env.PLUNK_API_KEY
  if (!key) return { ok: false, error: 'plunk_key_missing' }
  try {
    const response = await fetch(`${PLUNK_API}/v1/contacts/unsubscribe`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ email }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    })
    if (!response.ok) return { ok: false, error: `http_${response.status}` }
    return { ok: true }
  } catch {
    return { ok: false, error: 'network_error' }
  }
}
