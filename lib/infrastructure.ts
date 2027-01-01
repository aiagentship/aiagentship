import { COMPANY_HARNESS_PRICING } from './offer.ts'
import { DELIVERY_ENGINE_PRICING } from './pricing-delivery.ts'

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
    audit: '/diagnostics/ai-native-ops',
  },
  {
    id: 'company-harness',
    name: 'Company Harness',
    role: 'Execution and generation runtime',
    definition:
      'Long-running compute, sandboxed agent computers, Model Router, MCP connectors, Slack and Telegram approval gates, and the Agent Factory, the meta-system that mints, tests, versions, and deploys department-specific Domain-Trained Expert Agents from shared Company Brain context and SKILL.md blueprints. HITL edits and edge-case overrides retrain the agents and update the golden evaluation set.',
    page: '/what-we-ship/company-harness',
    audit: '/diagnostics/ai-native-ops',
  },
  {
    id: 'agentic-document-processing',
    name: 'Agentic Document Processing',
    role: 'Human-grade document layer',
    definition:
      'The specialized perception and extraction layer where agents read, parse, cross-reference, and verify messy real-world documents such as PDFs, scans, invoices, data rooms, and contracts like humans do, with clickable PDF bounding-box citations and deterministic tie-outs.',
    page: '/what-we-ship/document-processing',
    audit: '/diagnostics/ai-native-ops',
  },
]

export const PRECISION_RAG_FINE_TUNING = {
  id: 'precision-rag-fine-tuning',
  name: 'Precision RAG & Fine-Tuning',
  role: 'Retrieval + model calibration capability',
  definition:
    'Hybrid RAG on live Company Brain truth, paired with custom model fine-tuning when industry terminology, edge cases, and house style demand it. Precision Hybrid RAG is included in every Company Brain and handles live, changing facts with deterministic citation grounding. Domain Fine-Tuning is targeted calibration for specialized terminology, complex structured schemas, or recurring edge-case judgment learned from Slack or Telegram HITL edits. Most clients start with Precision RAG and layer in fine-tuning only where evaluation metrics prove it boosts accuracy or cuts inference cost.',
  page: '/what-we-ship/fine-tuning',
  audit: '/diagnostics/ai-native-ops',
} as const

export const CURRENT_OFFERS = DELIVERY_ENGINE_PRICING.tiers.map((tier) => {
  const withFounding = tier as typeof tier & { standardPrice?: string; foundingPrice?: string; foundingLabel?: string }
  return {
    id: tier.id,
    name: tier.name,
    badge: tier.badge,
    price: tier.price,
    standardPrice: withFounding.standardPrice,
    foundingPrice: withFounding.foundingPrice,
    foundingLabel: withFounding.foundingLabel,
    meta: tier.meta,
    body: tier.body,
    bestFor: tier.bestFor,
    includes: [...tier.includes],
    cta: tier.cta,
    href: tier.href,
  }
})

export const OWNERSHIP_NOTE = COMPANY_HARNESS_PRICING.financialFootnote
