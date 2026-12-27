import { bookingUrlFor } from './booking-links'

export const AUDIT_TYPES = ['company-brain', 'company-harness', 'agent-factory', 'document-workflow', 'ai-ready-site', 'billable-hour-leak', 'client-input-intake', 'scope-margin-leak', 'delivery-deadline-risk', 'billable_leak', 'client_intake', 'scope_margin', 'delivery_risk', 'billing_cash', 'agent_workforce', 'ai_native_readiness'] as const
export type AuditType = (typeof AUDIT_TYPES)[number]

export const AUDIT_NAMES: Record<AuditType, string> = {
  'company-brain': 'Company Brain',
  'company-harness': 'Company Harness',
  'agent-factory': 'Agent Factory',
  'document-workflow': 'Document Workflow',
  'ai-ready-site': 'AI-Native Website Audit',
  'billable-hour-leak': 'Billable-Hour Leak',
  'client-input-intake': 'Client Input & Intake',
  'scope-margin-leak': 'Scope & Margin Leak',
  'delivery-deadline-risk': 'Delivery & Deadline Risk',
  billable_leak: 'Billable-Hour Leak',
  client_intake: 'Client Input & Intake',
  scope_margin: 'Scope & Margin Leak',
  delivery_risk: 'Delivery & Deadline Risk',
  billing_cash: 'Billing & Cash-Velocity',
  agent_workforce: 'Agent Workforce',
  ai_native_readiness: 'AI-Native Ops',
}

export type AuditSubmission = {
  audit_type: AuditType
  source_page: string
  submitted_at: string
  company_name: string
  website_url: string
  email: string
  team_size?: string
  organization_stage?: string
  booking_url?: string
  answers: Record<string, unknown>
}

export function isAuditType(value: unknown): value is AuditType {
  return typeof value === 'string' && (AUDIT_TYPES as readonly string[]).includes(value)
}

export function normalizeWebsiteUrl(value: unknown): string {
  const raw = String(value ?? '').trim().slice(0, 300)
  if (!raw) return ''
  return /^https?:\/\//i.test(raw) ? raw : `https://${raw}`
}

export function isValidEmail(value: string): boolean {
  return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(value)
}

export function auditPayload(input: {
  audit_type: AuditType
  source_page?: string
  company_name?: string
  website_url?: string
  email?: string
  team_size?: string
  organization_stage?: string
  answers?: Record<string, unknown>
}): AuditSubmission {
  return {
    audit_type: input.audit_type,
    source_page: (input.source_page ?? '/').slice(0, 300),
    submitted_at: new Date().toISOString(),
    company_name: String(input.company_name ?? '').trim().slice(0, 160),
    website_url: normalizeWebsiteUrl(input.website_url),
    email: String(input.email ?? '').trim().slice(0, 320),
    team_size: input.team_size ? String(input.team_size).slice(0, 60) : undefined,
    organization_stage: input.organization_stage ? String(input.organization_stage).slice(0, 60) : undefined,
    booking_url: bookingUrlFor(input.audit_type) || undefined,
    answers: input.answers ?? {},
  }
}
