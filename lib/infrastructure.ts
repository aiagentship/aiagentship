import { COMPANY_HARNESS_PRICING } from './offer'

export type InfrastructurePillar = {
  id: string
  name: string
  role: string
  definition: string
  page: string
  audit: string
}

export const INFRASTRUCTURE_PILLARS: InfrastructurePillar[] = [
  {
    id: 'company-brain',
    name: 'Company Brain',
    role: 'Shared knowledge layer',
    definition:
      'The single source of shared institutional knowledge used by all agents across the company: SOPs, call transcripts, pricing rules, past deals, and firm frameworks in a governed, permissioned, version-controlled memory layer with zero forced migration off Drive, Notion, or Slack.',
    page: '/what-we-ship/company-brain',
    audit: '/audits/company-brain',
  },
  {
    id: 'company-harness',
    name: 'Company Harness',
    role: 'Execution and generation runtime',
    definition:
      'Long-running compute, sandboxed agent computers, Model Router, MCP connectors, Slack and Telegram approval gates, and the Agent Factory, the meta-system that mints, tests, versions, and deploys department-specific Domain-Trained Expert Agents from shared Company Brain context and SKILL.md blueprints. HITL edits and edge-case overrides retrain the agents and update the golden evaluation set.',
    page: '/what-we-ship/company-harness',
    audit: '/audits/company-harness',
  },
  {
    id: 'agentic-document-processing',
    name: 'Agentic Document Processing',
    role: 'Human-grade document layer',
    definition:
      'The specialized perception and extraction layer where agents read, parse, cross-reference, and verify messy real-world documents such as PDFs, scans, invoices, data rooms, and contracts like humans do, with clickable PDF bounding-box citations and deterministic tie-outs.',
    page: '/what-we-ship/document-processing',
    audit: '/audits/document-workflow',
  },
]

export const DOMAIN_FINE_TUNING = {
  id: 'domain-fine-tuning',
  name: 'Domain Fine-Tuning',
  role: 'Model + Company Brain calibration capability',
  definition:
    'Custom model fine-tuning and rubric calibration on your industry terminology, edge cases, schemas, and Slack or Telegram approval feedback loops. Fine-tuned open-weight models are paired with a live Company Brain and the 8-Layer Company Harness, because weights alone go stale and context alone cannot teach domain language.',
  page: '/what-we-ship/fine-tuning',
  audit: '/audits/company-harness',
} as const

export const CURRENT_OFFERS = COMPANY_HARNESS_PRICING.tiers.map((tier) => ({
  name: tier.name,
  price: tier.price,
  meta: tier.meta,
  body: tier.body,
  bestFor: tier.bestFor,
  includes: [...tier.includes],
  cta: tier.cta,
}))

export const OWNERSHIP_NOTE = COMPANY_HARNESS_PRICING.financialFootnote
