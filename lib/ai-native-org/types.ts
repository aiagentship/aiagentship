// AI-Native Org demo catalog: one entry per demo company variation.
// Content-only module: no engine code, no external calls.

export const ORG_INDUSTRIES = ['agencies', 'consulting', 'accounting', 'legal'] as const

export type OrgIndustry = (typeof ORG_INDUSTRIES)[number]

export interface OrgDemo {
  slug: string
  name: string
  industry: OrgIndustry
  tagline: string
  summary: string
  workflow: [string, string, string, string, string]
  agents: [string, string, string, string, string]
  brain: [string, string, string, string, string, string]
  stack: [string, string, string, string, string, string]
  guardrails: [string, string, string]
  outputs: [string, string, string]
}

export const ORG_INDUSTRY_LABELS: Record<OrgIndustry, string> = {
  agencies: 'Agencies',
  consulting: 'Consulting',
  accounting: 'Accounting',
  legal: 'Legal',
}
