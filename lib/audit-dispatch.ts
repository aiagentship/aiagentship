export type DispatchResult =
  | { ok: true; status: 'processing' | 'queued_local' }
  | { ok: false; status: 'webhook_error'; error: string }

export type DispatchTarget = 'audit' | 'website'

/**
 * Where a payload goes.
 * - audit: the shared throughput diagnostic webhook (revenue diagnostics, blueprints).
 * - website: the dedicated AI-native website audit workflow (N8N_WEBSITE_WEBHOOK_URL).
 */
function webhookFor(target: DispatchTarget): string | undefined {
  if (target === 'website') return process.env.N8N_WEBSITE_WEBHOOK_URL
  return process.env.N8N_AUDIT_WEBHOOK_URL || process.env.N8N_QUOTE_WEBHOOK_URL
}

/**
 * Single server-side exit for every audit form. The n8n URL never reaches the browser.
 * Without a configured URL the standardized payload is logged so the UI still works locally.
 */
export async function dispatchAudit(payload: object, target: DispatchTarget = 'audit'): Promise<DispatchResult> {
  const webhook = webhookFor(target)
  if (!webhook) {
    console.info('[audit-dispatch] no n8n audit webhook configured; standardized payload:', JSON.stringify(payload))
    return { ok: true, status: 'queued_local' }
  }

  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), 10000)
  try {
    const response = await fetch(webhook, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal,
    })
    if (!response.ok) return { ok: false, status: 'webhook_error', error: `n8n responded with ${response.status}.` }
    return { ok: true, status: 'processing' }
  } catch (error) {
    const message = error instanceof Error && error.name === 'AbortError' ? 'n8n webhook timed out after 10s.' : error instanceof Error ? error.message : 'n8n webhook failed.'
    console.warn('[audit-dispatch]', message)
    return { ok: false, status: 'webhook_error', error: message }
  } finally {
    clearTimeout(timeout)
  }
}
