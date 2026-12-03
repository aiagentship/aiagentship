// Email and lead tracking for the AI-Native Org Audit.
//
// Own transport and OWN templates, completely separate from the Agent-Ready
// audit's email code (lib/audit/report-email.ts is never imported or modified).
// Reuses only the generic Plunk HTTP shape; keys come from server env only:
//   PLUNK_SECRET_KEY  — send transactional email
//   PLUNK_PUBLIC_KEY  — track events (falls back to the secret key)
//
// Templates defined here (new, not shared with any other audit):
//   visitor result email   — org-audit.visitor-result
//   operator notification  — org-audit.operator-notify

const PLUNK_API = 'https://next-api.useplunk.com'
const TIMEOUT_MS = 10_000

export type PlunkOutcome = { ok: boolean; error?: string; emailSent?: boolean }

function key(mode: 'send' | 'track'): string | undefined {
  if (mode === 'send') return process.env.PLUNK_SECRET_KEY
  return process.env.PLUNK_PUBLIC_KEY || process.env.PLUNK_SECRET_KEY
}

async function plunkPost(
  mode: 'send' | 'track',
  path: string,
  payload: Record<string, unknown>,
): Promise<PlunkOutcome> {
  const auth = key(mode)
  if (!auth) return { ok: false, error: mode === 'send' ? 'plunk_secret_key_missing' : 'plunk_key_missing' }
  try {
    const response = await fetch(`${PLUNK_API}${path}`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${auth}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    })
    if (!response.ok) return { ok: false, error: `plunk_http_${response.status}` }
    // Plunk can answer 200 with success:false; treat that as a failure too so
    // `emailSent` never reports a send that did not happen.
    const body = (await response.json().catch(() => null)) as
      | { success?: boolean; error?: { code?: string } }
      | null
    if (body?.success === false) return { ok: false, error: body.error?.code || 'plunk_rejected' }
    return { ok: true }
  } catch {
    return { ok: false, error: 'plunk_unreachable' }
  }
}

/* ------------------------------------------------------------------ */
/* Contact properties and events                                      */
/* ------------------------------------------------------------------ */

export type LeadProperties = {
  email: string
  company?: string
  domain: string
  overallScore: number
  topWorkflows: string[]
  topAgents: string[]
  resultUrl: string
  runId: string
}

/**
 * Create or update the contact and record a completion event.
 * Property names are the ones this engine owns; they are additive.
 */
export async function trackLead(properties: LeadProperties): Promise<PlunkOutcome> {
  const outcome = await plunkPost('track', '/v1/track', {
    event: 'org_audit_completed',
    email: properties.email,
    data: {
      company: properties.company ?? properties.domain,
      domain: properties.domain,
      overall_score: properties.overallScore,
      top_3_workflows: properties.topWorkflows.slice(0, 3).join('; '),
      top_3_agents: properties.topAgents.slice(0, 3).join('; '),
      result_link: properties.resultUrl,
      run_id: properties.runId,
      source: 'ai-native-org-audit',
    },
  })
  return outcome
}

/* ------------------------------------------------------------------ */
/* Email templates (this engine's own copy)                            */
/* ------------------------------------------------------------------ */

export type VisitorEmailInput = {
  to: string
  domain: string
  overallScore: number
  topWorkflows: string[]
  resultUrl: string
  bookingUrl: string
}

function escapeHtml(value: string): string {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function scoreWord(score: number): string {
  if (score >= 70) return 'a strong base to build on'
  if (score >= 45) return 'a workable base with clear gaps'
  return 'an early-stage base, which is normal at this size'
}

/** The visitor's result email: link plus a short honest summary. */
export function buildVisitorEmail(input: VisitorEmailInput): { subject: string; body: string } {
  const workflows = input.topWorkflows.length
    ? input.topWorkflows.map((name) => `<li>${escapeHtml(name)}</li>`).join('')
    : '<li>Your workflow map, once you have answered the questions</li>'

  const subject = `Your AI-Native Org Audit for ${input.domain}`

  const body = `
<p>Hi,</p>
<p>Your AI-Native Org Audit for <strong>${escapeHtml(input.domain)}</strong> is ready.</p>
<p><a href="${escapeHtml(input.resultUrl)}">Open your blueprint</a> to see your readiness scores, workflow map, Company Brain map, department map, agent team design with skills and suggested tools, and the 14-day roadmap.</p>
<p><strong>Overall readiness: ${input.overallScore}/100.</strong> That is ${scoreWord(input.overallScore)}.</p>
<p>Your top workflows to look at first:</p>
<ul>${workflows}</ul>
<p>If you would rather have it built for you, <a href="${escapeHtml(input.bookingUrl)}">book 15-minute scoping call</a> and we will walk through the AI-Native Org Foundation Build.</p>
<p>This audit is guidance based on public information and your answers. It does not guarantee outcomes.</p>
<p>Want it deleted? Reply to this email and we will remove your run.</p>
<hr style="border:none;border-top:1px solid #e5e5e5;margin:24px 0" />
<p style="font-size:12px;color:#666">
  AI Agentship &middot; aiagentship.com &middot; Building AI-native organizations for B2B service firms.<br />
  You are receiving this because you requested an AI-Native Org Audit. To unsubscribe from future emails,
  <a href="mailto:hello@aiagentship.com?subject=Unsubscribe" style="color:#666">click here</a>.
</p>
`.trim()

  return { subject, body }
}

export type OperatorEmailInput = {
  domain: string
  email: string
  overallScore: number
  topWorkflows: string[]
  topAgents: string[]
  resultUrl: string
  costUsd: number
}

/** The operator notification: the same details plus run economics. */
export function buildOperatorEmail(input: OperatorEmailInput): { subject: string; body: string } {
  const subject = `Org audit completed: ${input.domain} (${input.overallScore}/100)`
  const list = (items: string[]) =>
    items.length ? items.map((item) => `<li>${escapeHtml(item)}</li>`).join('') : '<li>none</li>'

  const body = `
<p>An AI-Native Org Audit just completed.</p>
<table cellpadding="6" border="1" style="border-collapse:collapse">
<tr><td><strong>Domain</strong></td><td>${escapeHtml(input.domain)}</td></tr>
<tr><td><strong>Visitor</strong></td><td>${escapeHtml(input.email)}</td></tr>
<tr><td><strong>Overall score</strong></td><td>${input.overallScore}/100</td></tr>
<tr><td><strong>Run cost</strong></td><td>$${input.costUsd.toFixed(4)}</td></tr>
<tr><td><strong>Result</strong></td><td><a href="${escapeHtml(input.resultUrl)}">${escapeHtml(input.resultUrl)}</a></td></tr>
</table>
<p><strong>Top 3 workflows</strong></p>
<ul>${list(input.topWorkflows)}</ul>
<p><strong>Top 3 agents</strong></p>
<ul>${list(input.topAgents)}</ul>
`.trim()

  return { subject, body }
}

function fromFields(): Record<string, unknown> {
  const name = process.env.PLUNK_FROM_NAME?.trim()
  const email = process.env.PLUNK_FROM_EMAIL?.trim()
  if (!email) return {}
  // Plunk's /v1/send takes the sender as `from`: a string or {name, email}.
  // (A top-level `name` exists but is deprecated; `fromName` is not a field.)
  return { from: name ? { name, email } : email }
}

/** Send a transactional email through Plunk. */
export async function sendEmail(input: {
  to: string
  subject: string
  body: string
  type: string
}): Promise<PlunkOutcome> {
  return plunkPost('send', '/v1/send', {
    // The recipient field on /v1/send is `to` (not `email`); sending `email`
    // instead is a 422 validation error and the mail never goes out.
    to: input.to,
    subject: input.subject,
    body: input.body,
    ...fromFields(),
    // Tag so this engine's mail is distinguishable from every other template.
    data: { template: `org-audit.${input.type}`, source: 'ai-native-org-audit' },
  })
}

/** Convenience: send the visitor email and track the lead in one call. */
export async function sendVisitorResult(input: VisitorEmailInput & { properties: LeadProperties }): Promise<{
  emailSent: boolean
  tracked: boolean
}> {
  const template = buildVisitorEmail(input)
  const sent = await sendEmail({ to: input.to, subject: template.subject, body: template.body, type: 'visitor-result' })
  const tracked = await trackLead(input.properties)
  return { emailSent: Boolean(sent.ok), tracked: Boolean(tracked.ok) }
}

/** Convenience: notify the operator. */
export async function sendOperatorNotify(input: OperatorEmailInput): Promise<boolean> {
  const to = process.env.ORG_AUDIT_NOTIFY_EMAIL?.trim() || process.env.PLUNK_FROM_EMAIL?.trim()
  if (!to) return false
  const template = buildOperatorEmail(input)
  const sent = await sendEmail({ to, subject: template.subject, body: template.body, type: 'operator-notify' })
  return Boolean(sent.ok)
}
