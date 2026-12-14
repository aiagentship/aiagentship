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
  | 'billing_cash'

export const RECOVERY_PLAN_URL = 'https://cal.com/rajivbhusalapp/ai-recovery-plan-call'
export const AI_NATIVE_WEBSITE_URL = 'https://cal.com/rajivbhusalapp/ai-native-website-development'

/**
 * One unified Cal.com link for every bookable diagnostic.
 * Resolved server-side only.
 */
export function bookingUrlFor(auditType: string): string {
  if (auditType === 'ai-ready-site') return AI_NATIVE_WEBSITE_URL
  return process.env.CAL_BOOKING_RECOVERY_PLAN?.trim() || RECOVERY_PLAN_URL
}

/** Prefill the Cal.com booking form from the submitted diagnostic. */
export function withBookingContact(url: string, name?: string, email?: string): string {
  if (!url) return ''
  try {
    const booking = new URL(url)
    if (name?.trim()) booking.searchParams.set('name', name.trim())
    if (email?.trim()) booking.searchParams.set('email', email.trim())
    return booking.toString()
  } catch {
    return url
  }
}
