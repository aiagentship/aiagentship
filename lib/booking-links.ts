import { BOOKING_URL } from './offer.ts'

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
  | 'agent_workforce'
  | 'ai_native_readiness'

// One primary booking link for the whole site, defined in lib/offer.ts.
export const RECOVERY_PLAN_URL = BOOKING_URL
export const AI_NATIVE_WEBSITE_URL = BOOKING_URL
export const DELIVERY_OPERATIONS_URL = BOOKING_URL

/**
 * One unified Cal.com link for every bookable diagnostic.
 * Resolved server-side only.
 */
export function bookingUrlFor(_auditType: string): string {
  return BOOKING_URL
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
