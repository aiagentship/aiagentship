export type BookableAuditType =
  | 'company-brain'
  | 'company-harness'
  | 'agent-factory'
  | 'document-workflow'
  | 'ai-ready-site'
  | 'billable-hour-leak'
  | 'client-input-intake'
  | 'scope-margin-leak'
  | 'delivery-deadline-risk'
  | 'billable_leak'
  | 'client_intake'
  | 'scope_margin'
  | 'delivery_risk'

const FALLBACK_BOOKING_URL = 'https://cal.com/rajivbhusalapp/scopingcall'

/**
 * One dedicated Cal.com link per audit, resolved server-side only.
 * Any unset variable falls back to the scoping-call link.
 */
export function bookingUrlFor(auditType: string): string {
  // The AI-Ready Site audit runs entirely on the website; it has no booking step.
  if (auditType === 'ai-ready-site') return ''
  const links: Record<string, string | undefined> = {
    'company-brain': process.env.CAL_BOOKING_COMPANY_BRAIN,
    'company-harness': process.env.CAL_BOOKING_COMPANY_HARNESS,
    'agent-factory': process.env.CAL_BOOKING_AGENT_FACTORY,
    'document-workflow': process.env.CAL_BOOKING_ADP,
  }
  return links[auditType]?.trim() || FALLBACK_BOOKING_URL
}
