// AI-Native Org demo catalog: aggregates the per-industry data files.
import type { OrgDemo, OrgIndustry } from './types.ts'
import { ORG_INDUSTRIES } from './types.ts'
import { AGENCY_DEMOS } from './agencies.ts'
import { CONSULTING_DEMOS } from './consulting.ts'
import { ACCOUNTING_DEMOS } from './accounting.ts'
import { LEGAL_DEMOS } from './legal.ts'

export type { OrgDemo, OrgIndustry } from './types.ts'
export { ORG_INDUSTRIES, ORG_INDUSTRY_LABELS } from './types.ts'

export const ORG_DEMOS: OrgDemo[] = [
  ...AGENCY_DEMOS,
  ...CONSULTING_DEMOS,
  ...ACCOUNTING_DEMOS,
  ...LEGAL_DEMOS,
]

export function getOrgDemo(slug: string): OrgDemo | undefined {
  return ORG_DEMOS.find((demo) => demo.slug === slug)
}

export function orgDemosByIndustry(industry: OrgIndustry): OrgDemo[] {
  return ORG_DEMOS.filter((demo) => demo.industry === industry)
}

export const ORG_INDUSTRY_ORDER: readonly OrgIndustry[] = ORG_INDUSTRIES
