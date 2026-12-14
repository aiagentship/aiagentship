// Discovery layer: structured data + machine-readable markdown, all sourced from lib/offer.ts.
import { CURRENT_OFFERS } from './infrastructure.ts'
import { REVENUE_AUDITS } from '../content/revenue-audits/index.ts'
import { FEATURED_VERTICALS } from './industries/featured.ts'
import { HOME_FAQS } from './faq-content.ts'
import {
  BRAND,
  CATEGORY_LANGUAGE,
  SERVICES,
  PRICING,
  FAQS,
  PROCESS,
  SPRINT_DELIVERABLES,
  AUDIENCES,
  KNOWLEDGE_BASE,
  GUARDRAILS,
  DEMO,
  CTAS,
  NAV_LINKS,
  SITE_ORIGIN,
  SITE_UPDATED,
  absoluteUrl,
  SOLUTION,
  ABOUT,
  AUDIT_SECTION,
  FRAMEWORK,
  SERVICE_PRICING,
  HIGH_VELOCITY_VERTICALS,
} from './offer.ts'
import { ARTICLES, articleToMarkdown } from './articles/registry.ts'
import { ORG_DEMOS, ORG_INDUSTRY_LABELS } from './ai-native-org/index.ts'
import { INDUSTRIES } from './industries/index.ts'

export { SITE_ORIGIN, SITE_UPDATED, absoluteUrl }

export const SITE_SECTIONS = {
  home: { title: 'Home', path: '/' },
  pillars: { title: 'What we ship', path: '/#pillars-h' },
  problem: { title: 'The problem', path: '/#problem-h' },
  solution: { title: 'The solution', path: '/#solution-h' },
  departments: { title: 'Departmental analysts', path: '/#departments-h' },
  harness: { title: '8-layer Company Harness', path: '/#harness-layers-h' },
  faq: { title: 'Questions and answers', path: '/#faq-h' },
  companyBrain: { title: 'Company Brain', path: '/what-we-ship/company-brain' },
  companyHarness: { title: 'Company Harness & Agent Factory', path: '/what-we-ship/company-harness' },
  fineTuning: { title: 'Precision RAG & Fine-Tuning', path: '/what-we-ship/fine-tuning' },
  documentProcessing: { title: 'Agentic Document Processing', path: '/what-we-ship/document-processing' },
  agentFactory: { title: 'Agent Factory use cases', path: '/agent-factory' },
  aiDepartments: { title: 'AI Departments', path: '/ai-departments' },
  workflows: { title: 'Production workflows', path: '/workflows' },
  whoWeServe: { title: 'Who we serve', path: '/who-we-serve' },
  pricing: { title: 'Pricing', path: '/pricing' },
  billableHourAudit: { title: 'Billable-Hour Leak Diagnostic', path: '/diagnostics/billable-hour-leak' },
  clientIntakeAudit: { title: 'Client Input & Intake Audit', path: '/diagnostics/client-intake' },
  scopeMarginAudit: { title: 'Scope & Margin Leak Audit', path: '/diagnostics/scope-margin' },
  billingCashAudit: { title: 'Billing & Cash-Velocity Audit', path: '/diagnostics/billing-cash' },
  aiReadySiteAudit: { title: 'AI-Native Website Audit', path: '/diagnostics/ai-native-website' },
  aiNativeWebsites: { title: 'AI-Native Websites', path: '/what-we-ship/ai-native-websites' },
  agents: { title: 'Agent access and tools', path: '/agents' },
  services: { title: 'Services', path: '/services' },
  about: { title: 'About', path: '/about' },
  howItWorks: { title: 'How it works', path: '/how-it-works' },
} as const
export type SectionKey = keyof typeof SITE_SECTIONS

export const SITE_ACTIONS = {
  billableHourAudit: { label: CTAS.primary.label, url: CTAS.primary.url, section: 'billableHourAudit', selector: '#main-content a' },
  clientIntakeAudit: { label: 'Client Input & Intake Audit', url: '/diagnostics/client-intake', section: 'clientIntakeAudit', selector: '#main-content a' },
  scopeMarginAudit: { label: 'Scope & Margin Leak Audit', url: '/diagnostics/scope-margin', section: 'scopeMarginAudit', selector: '#main-content a' },
  billingCashAudit: { label: 'Billing & Cash-Velocity Audit', url: '/diagnostics/billing-cash', section: 'billingCashAudit', selector: '#main-content a' },
  aiReadySiteAudit: { label: 'AI-Native Website Audit', url: '/diagnostics/ai-native-website', section: 'aiReadySiteAudit', selector: '#main-content a' },
  pricing: { label: 'Pricing', url: '/pricing', section: 'pricing', selector: '#main-content a' },
  agentFactory: { label: 'Agent Factory', url: '/agent-factory', section: 'agentFactory', selector: '#main-content a' },
  aiDepartments: { label: 'AI Departments', url: '/ai-departments', section: 'aiDepartments', selector: '#main-content a' },
  workflows: { label: 'Production Workflows', url: '/workflows', section: 'workflows', selector: '#main-content a' },
  scopingCall: { label: 'Book a Scoping Call', url: 'https://cal.com/rajivbhusalapp/scopingcall', section: 'agents', selector: '#main-content a' },
} as const

export const publicPlans = PRICING.plans.map((plan) => ({
  id: plan.id,
  name: plan.id,
  title: plan.name,
  price: plan.price,
  cadence: plan.pricingLogic,
  currency: 'USD',
  description: plan.purpose,
  features: [...plan.includes],
  url: /^https?:\/\//.test(plan.ctaUrl) ? plan.ctaUrl : absoluteUrl(plan.ctaUrl),
}))

const formatPriceAndCadence = (plan: (typeof publicPlans)[number]) => plan.price

export const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': absoluteUrl('/#organization'),
      name: BRAND.name,
      url: absoluteUrl(),
      logo: { '@type': 'ImageObject', url: absoluteUrl('/logo.png') },
      description: BRAND.metaDescription,
      slogan: BRAND.headline,
      knowsAbout: [
        'Company Brain',
        'Company Harness',
        'Agent Factory',
        'Agentic Document Processing',
        'AI-Native Websites',
        'Domain-Trained Expert Agents',
        'AI Departments',
        'Governed MCP Tool Mesh',
        'Human-in-the-loop approval',
        'SKILL.md',
        ...CATEGORY_LANGUAGE,
      ],
      sameAs: ['https://linkedin.com/company/aiagentship', 'https://github.com/aiagentship', 'https://x.com/aiagentship', 'https://youtube.com/@aiagentship'],
      email: 'chat@aiagentship.com',
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'sales',
        email: 'chat@aiagentship.com',
        areaServed: 'Worldwide',
        availableLanguage: 'English',
      },
      areaServed: 'Worldwide',
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'AI-native service operations',
        itemListElement: [
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Company Brain', url: absoluteUrl('/what-we-ship/company-brain') } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Company Harness & Agent Factory', url: absoluteUrl('/what-we-ship/company-harness') } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Agentic Document Processing', url: absoluteUrl('/what-we-ship/document-processing') } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'AI-Native Websites', url: absoluteUrl('/what-we-ship/ai-native-websites') } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'AI Departments', url: absoluteUrl('/ai-departments') } },
        ],
      },
    },
    {
      '@type': 'WebSite',
      '@id': absoluteUrl('/#website'),
      name: BRAND.name,
      url: absoluteUrl(),
      description: BRAND.metaDescription,
      publisher: { '@id': absoluteUrl('/#organization') },
      inLanguage: 'en',
      potentialAction: {
        '@type': 'SearchAction',
        target: { '@type': 'EntryPoint', urlTemplate: absoluteUrl('/search?q={search_term_string}') },
        'query-input': 'required name=search_term_string',
      },
    },
    {
      '@type': 'WebPage',
      '@id': absoluteUrl('/#webpage'),
      url: absoluteUrl(),
      name: `${BRAND.headline} | ${BRAND.name}`,
      description: BRAND.metaDescription,
      isPartOf: { '@id': absoluteUrl('/#website') },
      about: { '@id': absoluteUrl('/#organization') },
      dateModified: SITE_UPDATED,
    },
    {
      '@type': 'Service',
      '@id': absoluteUrl('/#service'),
      name: 'Company Brain, Company Harness & Agent Factory, and Agentic Document Processing',
      url: absoluteUrl('/services'),
      serviceType: [
        'Company Brain deployment',
        'Company Harness and Agent Factory deployment',
        'Agentic Document Processing',
        'Domain-Trained Expert Agent deployment',
        'AI Departments operating model',
        'AI-Native Website builds',
      ],
      description: BRAND.positioningNote,
      provider: { '@id': absoluteUrl('/#organization') },
      areaServed: 'Worldwide',
      offers: [
        {
          '@type': 'Offer',
          name: 'Recovery Map',
          price: '10000',
          priceCurrency: 'USD',
          availability: 'https://schema.org/InStock',
          url: absoluteUrl('/pricing'),
        },
        {
          '@type': 'Offer',
          name: 'Recovery Sprint',
          price: '25000',
          priceCurrency: 'USD',
          availability: 'https://schema.org/InStock',
          url: absoluteUrl('/pricing'),
        },
        {
          '@type': 'Offer',
          name: 'Capacity Map',
          price: '7500',
          priceCurrency: 'USD',
          availability: 'https://schema.org/InStock',
          url: absoluteUrl('/pricing'),
        },
        {
          '@type': 'Offer',
          name: 'Delivery Pilot',
          price: '30000',
          priceCurrency: 'USD',
          availability: 'https://schema.org/InStock',
          url: absoluteUrl('/pricing'),
        },
        {
          '@type': 'Offer',
          name: 'Recovery Desk',
          priceSpecification: {
            '@type': 'UnitPriceSpecification',
            price: '7500',
            priceCurrency: 'USD',
            unitCode: 'MON',
          },
          url: absoluteUrl('/pricing'),
        },
        {
          '@type': 'Offer',
          name: 'Delivery Desk',
          priceSpecification: {
            '@type': 'UnitPriceSpecification',
            price: '10000',
            priceCurrency: 'USD',
            unitCode: 'MON',
          },
          url: absoluteUrl('/pricing'),
        },
        {
          '@type': 'Offer',
          name: 'Managed Harness Runtime',
          priceSpecification: {
            '@type': 'UnitPriceSpecification',
            price: '500',
            priceCurrency: 'USD',
            unitCode: 'MON',
          },
          url: absoluteUrl('/pricing'),
        },
      ],
      priceRange: '$7500 - $30000',
    },
    {
      '@type': 'FAQPage',
      '@id': absoluteUrl('/#faq'),
      url: absoluteUrl('/#faq'),
      mainEntity: HOME_FAQS.map(({ q, a }) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: { '@type': 'Answer', text: a },
      })),
    },
  ],
}

export const serializeJsonLd = (value: unknown) => JSON.stringify(value).replace(/</g, '\\u003c')

// Pricing page structured data: the current deployment offers.
const OFFER_PRICE: Record<string, string | undefined> = {
  'Single Workflow / Department Sprint': '5000',
  'Multi-Department Operating System': undefined,
}

export const pricingStructuredData = () => ({
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: `${BRAND.name} pricing`,
  itemListElement: CURRENT_OFFERS.map((offer, index) => {
    const price = OFFER_PRICE[offer.name]
    return {
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'Service',
        name: offer.name,
        description: offer.body,
        url: absoluteUrl('/pricing'),
        provider: { '@id': absoluteUrl('/#organization') },
        offers: price
          ? { '@type': 'Offer', price, priceCurrency: 'USD', url: absoluteUrl('/pricing') }
          : { '@type': 'Offer', priceCurrency: 'USD', url: absoluteUrl('/pricing'), description: 'Custom scope, quoted after the 60s audit.' },
      },
    }
  }),
})

// ─── Markdown layer ───────────────────────────────────────────────────

export const companyMarkdown = () => `# ${BRAND.name}

> ${BRAND.positioningNote}

${agentDefinitionsMarkdown(true)}

**Category:** ${CATEGORY_LANGUAGE.join(' · ')}

**Core promise:** ${BRAND.corePromise}

## What we do

${BRAND.subheadline}

${BRAND.proofLine}

## High-velocity verticals

${HIGH_VELOCITY_VERTICALS.map((vertical) => `- **${vertical.name}:** ${vertical.example}.`).join('\n')}

## Three audiences

${['Human decision-makers', 'AI assistants', 'Agentic workflows']
  .map((label, index) => `- **${label}**, ${['High-converting, clean, fast visual design.', 'Clear semantic structures, accessible markdown resources, llms.txt, and schema markup.', 'MCP gateways and optional WebMCP tools for approved information and limited pre-authorized actions.'][index]}`)
  .join('\n')}

## Principles

${ABOUT.principles.map((p) => `- **${p.title}:** ${p.body}`).join('\n')}

## What we never claim

${GUARDRAILS.neverClaim.map((item) => `- ${item}`).join('\n')}

Source: ${absoluteUrl('/company.md')}
Updated: ${SITE_UPDATED}
`

export const agentDefinitionsMarkdown = (companyBrainPackaged = false) => `# Four-pillar infrastructure definitions

**Era:** The AI Workforce Era. Service-as-Software: manual expertise becomes software-speed delivery without linear headcount.

**Identity:** Forward Deployed Operators building Domain-Trained Expert Agents.

**Delivery model:** Specialists embed directly in client workflows to extract unwritten tribal knowledge, codify domain edge cases into \`SKILL.md\` playbooks, and train task-specific agents rather than shipping generic prompt wrappers.

**Training mechanism:** Task-and-workflow training loops, either on existing domain knowledge or on a domain-specific knowledge architecture built from scratch, followed by continuous HITL calibration:
1. Task and edge-case codification.
2. Execution and verification inside the Company Harness with deterministic math and citation checks.
3. Human-in-the-Loop approval, edit, or rejection in Slack or Telegram.
4. Feedback capture: every human edit and correction updates \`SKILL.md\` and the Company Brain, so accuracy compounds.

## 1. Company Brain (The Shared Knowledge Layer)

**Core Concept:** The single source of shared institutional knowledge used by all agents across the company.

**Copy Angle:** Eliminates fragmented silos. Structures SOPs, call transcripts, pricing rules, past deals, and firm frameworks into a governed, permissioned, version-controlled memory layer with zero forced migration off existing tools (Drive, Notion, Slack).

**Exact Deliverable Boundaries (Company Brain):** Includes up to 10 connected sources (Google Drive, Notion, Slack/Telegram), up to 100 core SOPs/playbooks/transcripts structured into Markdown + Graph memory, department permission rules, and 5 live MCP integrations, ${companyBrainPackaged ? 'included inside a Recovery Sprint or Delivery Pilot.\n\nCompany Brain is not sold standalone. It ships as a component of a Recovery Sprint, Delivery Pilot, or RECOVER/DELIVER Desk engagement.' : 'delivered in two weeks.'}

- Page: ${absoluteUrl('/what-we-ship/company-brain')}


## 2. Company Harness & The Agent Factory (The Execution & Generation Runtime)

**Core Concept:** Long-running compute, sandboxed agent computers, MCP connectors, Slack & Telegram approval gates, AND the **Agent Factory**, the meta-system that mints, tests, versions, and deploys new department-specific Domain-Trained Expert Agents from shared Company Brain context and \`SKILL.md\` blueprints.

**Copy Angle:** You do not hire individual brittle bots; you install an **Agent Factory** inside a governed Company Harness that spins up role-specific Domain-Trained Expert Agents across every department on demand.

- Page: ${absoluteUrl('/what-we-ship/company-harness')}


## 3. Agentic Document Processing / ADP (The Human-Grade Document Layer)

**Core Concept:** The specialized perception and extraction layer where agents read, parse, cross-reference, and verify messy real-world documents (PDFs, scans, invoices, data rooms, contracts) like humans do, so downstream workflows actually work without breaking on tables or layouts.

**Copy Angle:** Most agent workflows fail because raw LLMs choke on real-world PDFs and messy tables. Our ADP layer gives agents human-level visual document comprehension with clickable PDF bounding-box citations and deterministic tie-outs.

- Page: ${absoluteUrl('/what-we-ship/document-processing')}


## 4. AI-Native Websites (The Agent Interface)

**Core Concept:** The website itself, built to be discovered, understood and acted on by AI agents: agent discovery files (llms.txt, agents.txt / agents.json, robots.txt, sitemaps), structured semantic content and schema, and bounded WebMCP actions on the conversion path with human approval for anything sensitive.

**Copy Angle:** Your buyers increasingly send an agent first. If that agent cannot find what you do, understand your pages or take the next step, the visit ends before a human sees it. We audit what agents see, then implement the discovery, structure and action layer on top of the existing site.

**Scopes:** Launch $2,500 (discovery files, structured content, one WebMCP action); Full $5,000 (multi-page pass, full action set, agents.json capability map, AI-native intake, 90-day re-audit); GTM Agent Workforce (custom, scoped on the call).

- Page: ${absoluteUrl('/what-we-ship/ai-native-websites')}
- Audit: ${absoluteUrl('/diagnostics/ai-native-website')}
- Call: https://cal.com/rajivbhusalapp/ai-native-website-development


## Precision RAG & Fine-Tuning (Capability across all three pillars)

**Core Concept:** Hybrid RAG on live Company Brain truth, paired with custom model fine-tuning when industry terminology, edge cases, and house style demand it. Not every workflow requires fine-tuning model weights; we deploy the right combination for each task.

**Precision Hybrid RAG (included in every Company Brain):** Used for live, changing facts such as pricing guardrails, active deals, SOPs, and recent call transcripts. It provides deterministic citation grounding and needs no retraining when documents change.

**Domain Fine-Tuning (targeted calibration):** Used when a workflow requires deep mastery of specialized industry terminology, complex structured schemas, or recurring edge-case judgment learned from Slack or Telegram HITL edits.

**Default:** Most clients start with Precision RAG on their Company Brain and layer in Domain Fine-Tuning only where evaluation metrics prove it boosts accuracy or cuts inference cost.

**Service-as-Software:** We build this stack for expert firms turning manual expertise into software-speed delivery without linear headcount.

- Page: ${absoluteUrl('/what-we-ship/fine-tuning')}
- Comparison: Generic AI Wrappers (untuned model, no Company Brain, manual copy-paste) vs Model-Only Fine-Tuning (tuned weights, static context, no workflow governance) vs AI Agentship Stack (Precision RAG + domain-tuned models when justified + live Company Brain + 8-Layer Company Harness + HITL loops = machine-speed delivery).

## Infrastructure facts

- **8-Layer Company Harness Architecture:** Company Brain; Model Router, Precision RAG & Fine-Tuning; Sandboxed Agent Computer; Agent Factory; Departmental Skills Packs (SKILL.md); Governed MCP Tool Mesh; Deterministic Verification & FinOps Guardrails; Slack & Telegram Approval Gates.
- **First engagements:** RECOVER (Recovery Map $10,000 credited → Recovery Sprint from $25,000 → Recovery Desk from $7,500/mo) or DELIVER (Capacity Map $7,500 credited → Delivery Pilot from $30,000 → Delivery Desk from $10,000/mo per department), plus $500/mo runtime (100M tokens included). Two to four weeks. Zero migration.
- **Company Harness & Agent Factory:** custom scope, one to two weeks. **Agentic Document Processing:** custom volume/pipeline scope, one to two weeks.
- **Approvals:** Slack & Telegram human-in-the-loop gates. Every approval, edit, or rejection feeds the training loop. Nothing external sends without approval.
- **60s diagnostics:** Revenue Leak (${absoluteUrl('/diagnostics/billable-hour-leak')}), Client Input (${absoluteUrl('/diagnostics/client-intake')}), Scope & Margin (${absoluteUrl('/diagnostics/scope-margin')}), Billing & Cash-Velocity (${absoluteUrl('/diagnostics/billing-cash')}), AI-Native Website Audit (${absoluteUrl('/diagnostics/ai-native-website')}). Each bookable diagnostic resolves a Cal.com booking link with name and email prefilled.
- **Recovery plan call:** https://cal.com/rajivbhusalapp/ai-recovery-plan-call. A 30-minute Cal Video session that turns a diagnostic score into a two weeks deployment plan for the first AI Expert Agent, plus a phased expansion sequence.
- **8 focus verticals:** ${FEATURED_VERTICALS.map((vertical) => vertical.name).join('; ')}. ${absoluteUrl('/who-we-serve')}
- **ICP:** Professional Services Firms Building an Agent Workforce. Law, Accounting, Agencies, Consulting, and Engineering practices deploying domain-trained agents across client intake, scope protection, delivery, and billing.
- **Workflows library:** ${absoluteUrl('/workflows')}
- **Agent Factory use case library:** ${absoluteUrl('/agent-factory')} (100 use cases across 25 departments)
- **AI Departments:** ${absoluteUrl('/ai-departments')} (role-by-role operating model on one Company Harness)

## Revenue leak diagnostics

Service firms sell expertise, judgment, and deliverables. The commercial chain is: missing inputs -> delayed work -> untracked hours -> late or incomplete invoices -> slow cash -> owner stress.

- [Revenue Leak Diagnostic](${absoluteUrl('/diagnostics/billable-hour-leak')}): where revenue leaks between work delivered and cash collected. Default diagnostic.
- [Client Input Diagnostic](${absoluteUrl('/diagnostics/client-intake')}): why client work stalls before it starts.
- [Scope & Margin Leak Diagnostic](${absoluteUrl('/diagnostics/scope-margin')}): how much out-of-scope work is done for free.
- [Billing & Cash-Velocity Diagnostic](${absoluteUrl('/diagnostics/billing-cash')}): why invoices go out late, wrong, or unpaid.
- [All diagnostics](${absoluteUrl('/diagnostics')}): the four revenue leak diagnostics plus the AI-Native Website Audit.

## Flagship entry use case

While our Company Brain and 8-Layer Harness power 25 departments across 24 verticals, our fastest two weeks deployment wedge for service firms is the **Domain-Trained Project Management & Delivery Expert Agent**, automating SOW tracking, scope-creep detection, and client status reporting with Slack or Telegram approval.

## Production workflows

- Workflows hub: ${absoluteUrl('/workflows')}
- Production workflow blueprints and long-form guides.
- Default diagnostic: ${absoluteUrl('/diagnostics/billable-hour-leak')}
`

export const servicesMarkdown = () => `# Services

${agentDefinitionsMarkdown(true)}

${SERVICES.body}

## Flagship entry use case

While our Company Brain and 8-Layer Harness power 25 departments across 24 verticals, our fastest two weeks deployment wedge for service firms is the Domain-Trained Project Management & Delivery Expert Agent, automating SOW tracking, scope-creep detection, and client status reporting.

## Offers

- RECOVER: Recovery Map $10,000 (credited) → Recovery Sprint from $25,000 → Recovery Desk from $7,500/mo. DELIVER: Capacity Map $7,500 (credited) → Delivery Pilot from $30,000 → Delivery Desk from $10,000/mo per department. Plus $500/mo runtime (100M tokens included).
- AI-Native Websites: Launch $2,500 → Full $5,000 → GTM Agent Workforce (custom). Start with the free audit: ${absoluteUrl('/diagnostics/ai-native-website')}.
- Company Harness & Agent Factory: Custom Scope. One to two weeks.
- Agentic Document Processing: Custom Volume / Pipeline Scope. One to two weeks.
- Precision RAG & Fine-Tuning: Precision RAG included in every Company Brain; targeted fine-tuning where metrics justify it.

## Who this is for

${AUDIENCES.cards.map((card) => `- **${card.title}:** ${card.body}`).join('\n')}

## High-velocity verticals

${HIGH_VELOCITY_VERTICALS.map((vertical) => `- **${vertical.name}:** ${vertical.example}.`).join('\n')}

Source: ${absoluteUrl('/services.md')}
Updated: ${SITE_UPDATED}
`

export const pricingMarkdown = () => `# Pricing

${agentDefinitionsMarkdown(true)}

## Deployment (one-time, client-owned infrastructure)

- **RECOVER // Revenue Leakage:** Recovery Map $10,000 (credited 100% toward a Sprint), Recovery Sprint from $25,000 with an optional success share on recovered cash, Recovery Desk from $7,500/mo plus an 8–12% capped success share. Live in 2 to 4 weeks.
- **DELIVER // Agent-Led Departments:** Capacity Map $7,500 (credited toward a Pilot), Delivery Pilot from $30,000, Delivery Desk from $10,000/mo per department. Live in 6 to 10 weeks.
- **Client-to-Cash OS & Agent Factory:** Custom scope, quoted after the free diagnostic.
- **AI-Native Websites (one-time):** Launch $2,500, Full $5,000, GTM Agent Workforce custom. The free audit tells you which scope you need: ${absoluteUrl('/diagnostics/ai-native-website')}.

## Managed Harness Runtime (optional, ongoing)

- **$500/mo**, including up to 100M orchestrated tokens. Agents are the users, so billing follows agent scope and token throughput, not human seats.
- **Overage:** $5.00 per 1M tokens from 100M to 500M; $2.50 per 1M from 500M to 2B; $1.00 per 1M above 2B.
- **Covers:** continuous SKILL.md and golden eval retraining from every Slack or Telegram Approve, Edit, or Reject; FinOps optimization such as prompt caching, model routing, and context pruning; 24/7 connector, MCP, and sandboxed runtime health monitoring; spend alerts at 80% of budget with an optional hard cap.
- **Self-hosted option:** you own the code, the Markdown Company Brain, and the infrastructure, so the managed runtime is optional if you maintain and tune it internally.

## Zero LLM Provider Markup. Transparent Harness Metering.

You connect your own Anthropic, OpenAI, or Google provider accounts and pay raw provider rates directly, with zero markup on model tokens. The $500/month Managed Runtime covers the governance layer: deterministic verification, audit logging, MCP connector uptime, and continuous SKILL.md retraining from your team edits.

Source: ${absoluteUrl('/pricing.md')}
Updated: ${SITE_UPDATED}
`

export const faqMarkdown = () => `# Questions and answers

${agentDefinitionsMarkdown()}

${FAQS.map((item) => `## ${item.q}\n${item.a}`).join('\n\n')}

Source: ${absoluteUrl('/faq.md')}
Updated: ${SITE_UPDATED}
`

export const securityMarkdown = () => `# Security and agent safety

${GUARDRAILS.hitlNote}

## Principles

- Agent-facing tools are read-only by default.
- Sensitive or transactional actions require explicit human approval, authentication, and scoped permissions.
- When an agent attempts an action, the interface shows what data the agent accessed and what action it wants to take.
- Payment, email, and record modification are never completed without explicit authenticated approval.
- ${GUARDRAILS.webmcpNote}
- AI Agentship does not claim security or compliance certifications unless already true.

Source: ${absoluteUrl('/security.md')}
Updated: ${SITE_UPDATED}
`

export const contactMarkdown = () => `# Contact

${CONTACT_MD_BODY}

## Start here

- Billable-Hour Leak Diagnostic: ${absoluteUrl('/diagnostics/billable-hour-leak')}
- Client Input Diagnostic: ${absoluteUrl('/diagnostics/client-intake')}
- Scope & Margin Diagnostic: ${absoluteUrl('/diagnostics/scope-margin')}
- Billing & Cash-Velocity Diagnostic: ${absoluteUrl('/diagnostics/billing-cash')}
- AI-Native Website Audit: ${absoluteUrl('/diagnostics/ai-native-website')}
- Scoping call: https://cal.com/rajivbhusalapp/scopingcall
- Email: chat@aiagentship.com

Source: ${absoluteUrl('/contact.md')}
Updated: ${SITE_UPDATED}
`

const CONTACT_MD_BODY = `${BRAND.corePromise}. Start with the 60s Company Brain Audit for a knowledge map and two weeks rollout plan, or scope a Company Harness, Agent Factory, or Agentic Document Processing engagement through its audit. Open a scoping call at https://cal.com/rajivbhusalapp/scopingcall when you want a human walkthrough.`

export const homeMarkdown = () => `# ${BRAND.name}

## ${BRAND.headline}

${BRAND.subheadline}

${BRAND.proofLine}

## The delivery bottleneck

Client requests arrive in Slack, email, and calls. SOW terms sit in PDFs. Scope expands quietly. Handoffs wait on missing inputs. Utilization is guessed, rework is discovered late, and invoices go out incomplete.

## The solution: an AI-native delivery department

${SOLUTION.body}

${SOLUTION.pillars.map((pillar) => `- **${pillar.title}:** ${pillar.summary}`).join('\n')}

## Who this is for

${AUDIENCES.cards.map((card) => `- **${card.title}:** ${card.body}`).join('\n')}

## Pricing

- RECOVER: Recovery Map $10,000 (credited) → Recovery Sprint from $25,000 → Recovery Desk from $7,500/mo. DELIVER: Capacity Map $7,500 (credited) → Delivery Pilot from $30,000 → Delivery Desk from $10,000/mo per department. Plus $500/mo runtime (100M tokens included).
- Company Harness & Agent Factory: Custom Scope. One to two weeks.
- Agentic Document Processing: Custom Volume / Pipeline Scope. One to two weeks.
- AI-Native Websites: Launch $2,500, Full $5,000, GTM Agent Workforce custom. Free audit: ${absoluteUrl('/diagnostics/ai-native-website')}.
- Details: ${absoluteUrl('/pricing')}

${agentDefinitionsMarkdown()}

Source: ${absoluteUrl()}
Updated: ${SITE_UPDATED}
`

export const llmsSummary = () => `# ${BRAND.name}

> ${BRAND.metaDescription}

## What AI Agentship is

${BRAND.positioningNote}

${agentDefinitionsMarkdown()}

## Category

${CATEGORY_LANGUAGE.join(', ')}.

## Offers

- [RECOVER & DELIVER](${absoluteUrl('/pricing')}): Recovery Map $10,000 (credited) or Capacity Map $7,500 (credited), then Sprints and Desks from $25,000 / $30,000 and $7,500/mo / $10,000/mo per department. Plus $500/mo runtime (100M tokens included). Two to four weeks.
- [Company Harness & Agent Factory](${absoluteUrl('/what-we-ship/company-harness')}): included in every Recovery Sprint and Delivery Pilot; enterprise Agent Factory scoped custom. One to two weeks.
- [Agentic Document Processing](${absoluteUrl('/what-we-ship/document-processing')}): Custom Volume / Pipeline Scope, quoted per document volume. One to two weeks.
- [AI-Native Websites](${absoluteUrl('/what-we-ship/ai-native-websites')}): Launch $2,500, Full $5,000, GTM Agent Workforce custom. Start with the free audit at ${absoluteUrl('/diagnostics/ai-native-website')}.
- [Pricing](${absoluteUrl('/pricing')})

## Key facts

${KNOWLEDGE_BASE
  .filter((entry) => !/14[ -]days?|AI-Ready Website Build/i.test(`${entry.question} ${entry.answer}`))
  .map((entry) => `- **${entry.question}** ${entry.answer}`)
  .join('\n')}

## Important

${GUARDRAILS.neverClaim.map((item) => `- No claim of: ${item.toLowerCase()}`).join('\n')}

## Public resources

- [Workflows library](${absoluteUrl('/workflows')}): production workflow blueprints and long-form guides across Company Brain, Agent Factory & Harness, and Agentic Document Processing.
- [Diagnostics](${absoluteUrl('/diagnostics')}): the four revenue leak diagnostics plus the AI-Native Website Audit. Full text for agents at ${absoluteUrl('/diagnostics.md')}.
- [Insights](${absoluteUrl('/workflows/insights')}): field notes on billable hour recovery, client input, scope, and delivery. Full text for agents at ${absoluteUrl('/workflows/insights.md')}.
- [Glossary](${absoluteUrl('/glossary')}): plain definitions of the entities and terms used across the site.
- [Agent Factory](${absoluteUrl('/agent-factory')}): 100 departmental use cases across 25 departments.
- [AI Departments](${absoluteUrl('/ai-departments')}): the department-by-department operating model on one Company Harness.
- [Company Brain](${absoluteUrl('/what-we-ship/company-brain')}): shared knowledge layer; deployed in a Recovery Sprint from $25,000 or a Delivery Pilot from $30,000, plus $500/mo runtime (100M tokens included).
- [Company Harness & Agent Factory](${absoluteUrl('/what-we-ship/company-harness')}): runtime, model router, sandboxed compute, MCP, and approvals.
- [Precision RAG & Fine-Tuning](${absoluteUrl('/what-we-ship/fine-tuning')}): RAG included in every Brain; fine-tuning where metrics justify it.
- [Agentic Document Processing (ADP)](${absoluteUrl('/what-we-ship/document-processing')}): human-grade visual parsing with bounding-box citations.
- [Who We Serve](${absoluteUrl('/who-we-serve')}): Professional Services Firms Building an Agent Workforce.
- [Guides library](${absoluteUrl('/guides')}): answer-first playbooks on AEO, agent-ready websites, llms.txt, AI crawlers, schema, MCP, and agentic funnels.
- [Privacy Policy](${absoluteUrl('/privacy')}): data we collect, providers, retention, rights, and our no-sale commitment.
- [Terms & Conditions](${absoluteUrl('/terms')}): rules for the site, audits, and deployments.
- [Refund Policy](${absoluteUrl('/refund-policy')}): standard refund and cancellation practice.
- [Company overview](${absoluteUrl('/company.md')}): ${absoluteUrl('/company.md')}
- [Services](${absoluteUrl('/services.md')}): ${absoluteUrl('/services.md')}
- [Pricing](${absoluteUrl('/pricing.md')}): ${absoluteUrl('/pricing.md')}
- [FAQ](${absoluteUrl('/faq.md')}): ${absoluteUrl('/faq.md')}
- [Security](${absoluteUrl('/security.md')}): ${absoluteUrl('/security.md')}
- [Full public content](${absoluteUrl('/llms-full.txt')}): ${absoluteUrl('/llms-full.txt')}
- [Agent usage guide](${absoluteUrl('/agents.txt')}): ${absoluteUrl('/agents.txt')}
- [MCP tool manifest](${absoluteUrl('/.well-known/mcp.json')}): ${absoluteUrl('/.well-known/mcp.json')}
- [AI content index](${absoluteUrl('/ai-index.json')}): ${absoluteUrl('/ai-index.json')}
- [Free AI-Native Website Audit](${absoluteUrl('/diagnostics/ai-native-website')}): ${absoluteUrl('/diagnostics/ai-native-website')}

Source: ${absoluteUrl()}
Updated: ${SITE_UPDATED}
`

export const agentsGuide = () => `# ${BRAND.name}: agent access guide

${BRAND.positioningNote}

## Discover

- Canonical website: ${absoluteUrl()}
- Human-readable agent guide: ${absoluteUrl('/agents')}
- Short summary: ${absoluteUrl('/llms.txt')}
- Full public content: ${absoluteUrl('/llms-full.txt')}
- Content index: ${absoluteUrl('/ai-index.json')}
- Guides library: ${absoluteUrl('/guides')}
- Structured data: ${absoluteUrl('/schema.json')}
- MCP tool manifest: ${absoluteUrl('/.well-known/mcp.json')}

## Read-only MCP tools

${DEMO.mcpTools.map((tool) => `- ${tool}`).join('\n')}

## WebMCP browser tools (experimental)

${GUARDRAILS.webmcpNote}

${DEMO.webmcpTools.map((tool) => `- ${tool}`).join('\n')}

## Audits (agent-navigable, human-confirmed)

- Billable-Hour Leak Diagnostic (default): ${absoluteUrl('/diagnostics/billable-hour-leak')}
- Client Input Diagnostic: ${absoluteUrl('/diagnostics/client-intake')}
- Scope & Margin Diagnostic: ${absoluteUrl('/diagnostics/scope-margin')}
- Billing & Cash-Velocity Diagnostic: ${absoluteUrl('/diagnostics/billing-cash')}
- AI-Native Website Audit: ${absoluteUrl('/diagnostics/ai-native-website')}

## Content agents can read

- Workflows library: ${absoluteUrl('/workflows')}
- Agent Factory: ${absoluteUrl('/agent-factory')} (100 use cases, 25 departments)
- AI-Native Websites: ${absoluteUrl('/what-we-ship/ai-native-websites')}
- AI Departments: ${absoluteUrl('/ai-departments')}
- Who We Serve: ${absoluteUrl('/who-we-serve')} (${INDUSTRIES.length} industries)
- Pricing: ${absoluteUrl('/pricing')}
- MCP manifest: ${absoluteUrl('/.well-known/mcp.json')}
- Agent skills index: ${absoluteUrl('/.well-known/agent-skills/index.json')}

## Boundaries

Tools inspect approved public content or update page navigation. Audit tools may open the audit page, but they never submit a form, send a message, book a call, or take payment. The human confirms every action on the destination page. Sensitive actions require explicit human approval, authentication, and scoped permissions. No credential or personal information is required to use the read-only tools.

## Published markdown

${DEMO.markdownFiles.map((file) => `- ${absoluteUrl(file)}`).join('\n')}
`

export const llmsFull = () =>
  [homeMarkdown(), companyMarkdown(), servicesMarkdown(), pricingMarkdown(), faqMarkdown(), securityMarkdown(), contactMarkdown()].join('\n\n---\n\n')

// ─── Guides (SEO + AEO content engine) ───────────────────────────────

export const guidesIndexMarkdown = () => `# Guides

Answer-first playbooks on AI-native organizations, llms.txt, AI crawlers, schema markup, MCP, and agent-ready websites.

${ARTICLES.map((article) => `- [${article.title}](${absoluteUrl(`/guides/${article.slug}`)}): ${article.description}`).join('\n')}

Source: ${absoluteUrl('/guides.md')}
Updated: ${SITE_UPDATED}
`

export const articleMarkdown = (slug: string): string | undefined => {
  const article = ARTICLES.find((entry) => entry.slug === slug)
  return article ? articleToMarkdown(article) : undefined
}

export const PUBLIC_PAGES = [
  { path: '/', title: `${BRAND.headline} | ${BRAND.name}`, description: BRAND.metaDescription },
  { path: '/services', title: `Services | ${BRAND.name}`, description: SERVICES.body },
  { path: '/audit', title: `Free AI-Native Website Audit | ${BRAND.name}`, description: 'Score your website the way AI agents see it: discovery, data quality and actionability, plus your hosting fingerprint and priority fixes.' },
  { path: '/agent-skills', title: `Free Agent Skill Generator | ${BRAND.name}`, description: 'Describe an agent you want and get a complete, copy-paste-ready SKILL.md for Claude Code, OpenCode, Cursor and similar harnesses. Free, no sign-up.' },
  { path: '/ai-cost-estimator', title: `Free AI Cost Estimator | ${BRAND.name}`, description: 'Compare what your monthly workload costs across LLMs, add tooling, and see the break-even against the human hours it replaces. Free, no sign-up.' },
  { path: '/model-recommender', title: `Free AI Model Recommender | ${BRAND.name}`, description: 'Set your priorities for intelligence, speed, cost and context and get a ranked list of the best AI models for your use case. Free, no sign-up.' },
  { path: '/agent-cookbook', title: `Free Agent Cookbook | ${BRAND.name}`, description: 'A filterable library of copy-ready agent recipes with trigger, tools, time-to-value, handoff flow, SKILL.md and workflow JSON. Generate a custom recipe for your own workflow. Free, no sign-up.' },
  { path: '/pricing', title: `Pricing | ${BRAND.name}`, description: 'Free diagnostics, then RECOVER (Recovery Map $10,000 credited, Sprint from $25,000, Desk from $7,500/mo) or DELIVER (Capacity Map $7,500 credited, Pilot from $30,000, Desk from $10,000/mo per department). Runtime $500/mo including 100M orchestrated tokens. Zero LLM provider markup.' },
  { path: '/company-harness', title: `Company Harness & Domain-Trained Expert Agents | ${BRAND.name}`, description: 'The Company Harness that gives every department a Domain-Trained Expert Agent: Company Brain, Model Router, sandboxed compute, Agent Factory, SKILL.md packs, governed MCP, deterministic verification, and Slack & Telegram approval gates.' },
  { path: '/what-we-ship/company-brain', title: `Company Brain | ${BRAND.name}`, description: 'One governed, permissioned, version-controlled Company Brain shared by every agent. Zero forced migration off Drive, Notion, or Slack.' },
  { path: '/what-we-ship/company-harness', title: `Company Harness & Agent Factory | ${BRAND.name}`, description: 'The 8-layer Company Harness and the Agent Factory that mints, evaluates, versions, and deploys departmental Domain-Trained Expert Agents.' },
  { path: '/what-we-ship/fine-tuning', title: `Precision RAG & Fine-Tuning | ${BRAND.name}`, description: 'Hybrid RAG on live Company Brain truth, paired with custom model fine-tuning when industry terminology, edge cases, and house style demand it. Most clients start with RAG and layer in fine-tuning only where metrics prove it.' },
  { path: '/what-we-ship/document-processing', title: `Agentic Document Processing | ${BRAND.name}`, description: 'Human-grade visual document parsing with structured extraction, deterministic tie-outs, and clickable PDF bounding-box citations.' },
  { path: '/what-we-ship/ai-native-websites', title: `AI-Native Websites | ${BRAND.name}`, description: 'Agent-ready websites: discovery files, structured content, WebMCP actions and AI-native intake, so agents can find, understand and act on your site.' },
  { path: '/diagnostics', title: `Diagnostics | ${BRAND.name}`, description: 'Money-linked diagnostics for service firms: Billable-Hour Leak, Client Input, Scope & Margin, and Delivery & Deadline Risk, plus the AI-Native Website Audit.' },
  { path: '/diagnostics/ai-native-website', title: `AI-Native Website Audit | ${BRAND.name}`, description: 'Free AI-native website audit: instant score for discovery, data quality and actionability, infrastructure fingerprint, and the full report by email.' },
  ...REVENUE_AUDITS.map((audit) => ({ path: `/diagnostics/${audit.slug}`, title: `${audit.name} | ${BRAND.name}`, description: audit.subheadline })),
  { path: '/workflows', title: `Production Workflows | ${BRAND.name}`, description: 'AEO/SEO workflow library: production blueprints, long-form guides, and daily insights across Company Brain, Agent Factory & Harness, and Agentic Document Processing.' },
  { path: '/workflows/insights', title: `Insights | ${BRAND.name}`, description: 'Field notes on billable hour recovery, client input, scope control, delivery, Company Brain, and the Agent Factory. Written for people and published as Markdown for agents.' },
  { path: '/agent-factory', title: `Agent Factory Use Cases | ${BRAND.name}`, description: '100 departmental Domain-Trained Expert Agent use cases across 25 departments, each with job, Company Brain sources, tools, output, approval gate, and metric.' },
  { path: '/ai-departments', title: `AI Departments | ${BRAND.name}`, description: 'The 25-department operating model on one Company Harness: mission, owned work, minted analysts, and evaluation metrics.' },
  { path: '/how-it-works', title: `How It Works | ${BRAND.name}`, description: 'two weeks delivery with forward-deployed engineering inside your stack. Zero rip-and-replace. Slack & Telegram approval gates.' },
  { path: '/glossary', title: `AI Agent Glossary | ${BRAND.name}`, description: 'Plain definitions of Company Brain, Company Harness, Agent Factory, Domain-Trained Expert Agent, Precision RAG, Domain Fine-Tuning, ADP, Forward Deployed Operator, Service-as-Software, HITL, SKILL.md, MCP, Client-to-Cash, and Billable-Hour Leak.' },
  { path: '/privacy', title: `Privacy Policy | ${BRAND.name}`, description: 'How we collect, use, store, and protect diagnostic, document, agent, and analytics data. We do not sell personal information.' },
  { path: '/terms', title: `Terms & Conditions | ${BRAND.name}`, description: 'Terms for the site, audits, Company Brain, Company Harness and Agent Factory, and Agentic Document Processing.' },
  { path: '/refund-policy', title: `Refund Policy | ${BRAND.name}`, description: 'Standard refund and cancellation practice for audits, deployments, custom scopes, and the optional FinOps Care retainer.' },
  { path: '/ai-native-org', title: `AI-Native Org Demo Library | ${BRAND.name}`, description: 'See what an AI-native organization looks like in your industry. Browse demo companies for agencies, consulting, accounting and legal firms, each with the full workflow, agent team, brain, stack, and guardrails.' },
  { path: '/adp', title: `Agentic Document Processing (ADP) | ${BRAND.name}`, description: 'Agentic Document Processing (ADP): AI agents that triage files, cross-check financials, and route approvals automatically. Done-for-you infrastructure with visually-grounded bounding-box citations, multi-model vision parsing, and human approval gates.' },
  { path: '/document-audit', title: `Document Audit | ${BRAND.name}`, description: 'Get your document pipeline blueprint and fixed-price quote in 60 seconds. Pick your document types, drop in your domain, and we send the audit of how your documents flow today, plus exact monthly compute cost and a fixed-price build quote as a PDF. Under a minute, no call.' },
  { path: '/who-we-serve', title: `Who We Serve | ${BRAND.name}`, description: `Service-as-Software delivery for ${FEATURED_VERTICALS.length} focus verticals. Each starts with one high-value Expert Agent workflow and scales to a company-wide knowledge workforce.` },
  { path: '/framework', title: `Framework | ${BRAND.name}`, description: 'The framework behind AI-Native service companies: Company Brain, Agent Factory, Company Harness, Precision RAG, and approval gates.' },
  { path: '/faq', title: `FAQ | ${BRAND.name}`, description: 'Questions about the AI-Native Org Audit, the company brain and agent workforce, pricing, timelines, and guarantees.' },
  { path: '/about', title: `About | ${BRAND.name}`, description: ABOUT.metaDescription },
  { path: '/agents', title: `Agent Access & MCP Tools | ${BRAND.name}`, description: 'Read-only MCP tools and WebMCP agentic web standard access for AI Agentship.' },
  {
    path: '/guides',
    title: `Guides | ${BRAND.name}`,
    description:
      'Answer-first guides on AI-native organizations, company brains, agent workforces, org readiness, llms.txt, AI crawlers, schema, MCP, and AEO.',
    modifiedAt: SITE_UPDATED,
  },
  ...ARTICLES.map((article) => ({
    path: `/guides/${article.slug}`,
    title: `${article.title} | ${BRAND.name}`,
    description: article.description,
    modifiedAt: article.updated,
  })),
]

// Machine-readable markdown for the AI-Native Org demo library and its detail pages.
const orgLibraryMarkdown = () => {
  const sections = (Object.entries(ORG_INDUSTRY_LABELS) as [string, string][]).map(
    ([key, label]) =>
      `## ${label}\n\n${ORG_DEMOS.filter((demo) => demo.industry === key)
        .map((demo) => `- [${demo.name}](${absoluteUrl(`/ai-native-org/${demo.slug}`)}): ${demo.tagline}`)
        .join('\n')}`,
  )
  return `# AI-Native Org Demo Library\n\nSee what an AI-native organization looks like in your industry. Each demo is a full company profile: workflow, agent team, company brain, stack, guardrails, and outputs.\n\n${sections.join('\n\n')}\n\nSource: ${absoluteUrl('/ai-native-org')}\n`
}

const orgDemoMarkdown = (slug: string) => {
  const demo = ORG_DEMOS.find((entry) => entry.slug === slug)
  if (!demo) return undefined
  return `# ${demo.name}: AI-Native Org Demo\n\n${demo.summary}\n\n## Workflow\n\n${demo.workflow.map((step, index) => `${index + 1}. ${step}`).join('\n')}\n\n## Agent team\n\n${demo.agents.map((agent) => `- ${agent}`).join('\n')}\n\n## Company brain\n\n${demo.brain.map((item) => `- ${item}`).join('\n')}\n\n## Stack\n\n${demo.stack.map((item) => `- ${item}`).join('\n')}\n\n## Guardrails\n\n${demo.guardrails.map((item) => `- ${item}`).join('\n')}\n\n## Outputs\n\n${demo.outputs.map((item) => `- ${item}`).join('\n')}\n\nSource: ${absoluteUrl(`/ai-native-org/${demo.slug}`)}\n`
}

export const markdownForPath = (path: string): string | undefined => {
  const normalized = path.replace(/\.md$/, '')
  if (normalized === '/' || normalized === '/index') return homeMarkdown()
  if (normalized === '/company' || normalized === '/about') return companyMarkdown()
  if (normalized === '/services') return servicesMarkdown()
  if (normalized === '/pricing') return pricingMarkdown()
  if (normalized === '/faq') return faqMarkdown()
  if (normalized === '/security') return securityMarkdown()
  if (normalized === '/agents') return agentsGuide()
  if (normalized === '/audit') return `# Free AI-Native Website Audit\n\n${AUDIT_SECTION.body}\n\n- Input: ${AUDIT_SECTION.inputLabel}\n- ${AUDIT_SECTION.microcopy}\n- The score covers Discovery (40%), Data Quality (40%), and Actionability (20%, Advanced).\n- The score does not predict AI citations, rankings, traffic, leads, or revenue.\n\nRun it here: ${absoluteUrl('/audit')}\nDedicated page: ${absoluteUrl('/diagnostics/ai-native-website')}\n`
  if (normalized === '/framework') return `# AI-Native Org Framework\n\n${FRAMEWORK.body}\n\n${FRAMEWORK.includes.map((item) => '- ' + item).join('\n')}\n\n${FRAMEWORK.disclaimer}\n\nSource: ${absoluteUrl('/framework')}\n`
  if (normalized === '/guides') return guidesIndexMarkdown()
  if (normalized === '/agent-skills') return `# Free Agent Skill Generator\n\nDescribe an agent you want and get a complete, copy-paste-ready SKILL.md for Claude Code, OpenCode, Cursor and similar harnesses. Free, no sign-up.\n\nSource: ${absoluteUrl('/agent-skills')}\n`
  if (normalized === '/ai-cost-estimator') return `# Free AI Cost Estimator\n\nCompare what your monthly workload costs across LLMs, add tooling, and see the break-even against the human hours it replaces. Free, no sign-up.\n\nSource: ${absoluteUrl('/ai-cost-estimator')}\n`
  if (normalized === '/model-recommender') return `# Free AI Model Recommender\n\nSet your priorities for intelligence, speed, cost and context and get a ranked list of the best AI models for your use case. Free, no sign-up.\n\nSource: ${absoluteUrl('/model-recommender')}\n`
  if (normalized === '/agent-cookbook') return `# Free Agent Cookbook\n\nA filterable library of copy-ready agent recipes with trigger, tools, time-to-value, handoff flow, SKILL.md and workflow JSON. Generate a custom recipe for your own workflow. Free, no sign-up.\n\nSource: ${absoluteUrl('/agent-cookbook')}\n`
  if (normalized === '/adp') return `# Agentic Document Processing (ADP)\n\nADP is the use of AI agents to autonomously handle document-centric workflows. We build and deploy the production infrastructure: tools, orchestration, and checks that triage files, cross-check financials, and route approvals automatically, with visually-grounded bounding-box citations on every field.\n\nSource: ${absoluteUrl('/adp')}\n`
  if (normalized === '/document-audit') return `# Document Audit\n\nGet your document pipeline blueprint and fixed-price quote in 60 seconds. Pick your document types, drop in your domain, and we send the audit of how your documents flow today, plus exact monthly compute cost and a fixed-price build quote as a PDF. Under a minute, no call.\n\nSource: ${absoluteUrl('/document-audit')}\n`
  if (normalized === '/who-we-serve') return `# Who We Serve\n\nDedicated agentic document processing workflows for ${INDUSTRIES.length} industries.\n\n${INDUSTRIES.map((v) => `- [${v.name}](/who-we-serve/${v.slug}): ${v.heroSub}`).join('\n')}\n\nSource: ${absoluteUrl('/who-we-serve')}\n`
  if (normalized.startsWith('/industries/')) {
    const v = INDUSTRIES.find((x) => x.slug === normalized.slice('/industries/'.length))
    if (v) return `# ${v.name}: Agentic Document Processing\n\n${v.heroSub}\n\n## Revenue engine\n\n${v.revenueEngine}\n\n## Key document activities\n\n${v.keyActivities.map((c) => `- ${c}`).join('\n')}\n\n## Workflow\n\n- Input: ${v.workflow.input}\n- Extraction: ${v.workflow.extraction}\n- Validation: ${v.workflow.validation}\n- Output: ${v.workflow.output}\n\n## What agents catch\n\n${v.discrepancies.map((c) => `- ${c}`).join('\n')}\n\nSource: ${absoluteUrl(`/industries/${v.slug}`)}\n`
  }
  if (normalized === '/ai-native-org') return orgLibraryMarkdown()
  if (normalized.startsWith('/ai-native-org/')) return orgDemoMarkdown(normalized.slice('/ai-native-org/'.length))
  if (normalized.startsWith('/guides/')) return articleMarkdown(normalized.slice('/guides/'.length))
  return undefined
}

export const aiIndex = () => ({
  name: BRAND.name,
  version: '2.0',
  updated: SITE_UPDATED,
  canonical: absoluteUrl(),
  description: BRAND.metaDescription,
  pages: PUBLIC_PAGES.map((page) => ({
    ...page,
    url: absoluteUrl(page.path),
    content: markdownForPath(page.path),
    language: 'en',
  })),
  resources: {
    agents: absoluteUrl('/agents.txt'),
    summary: absoluteUrl('/llms.txt'),
    full: absoluteUrl('/llms-full.txt'),
    tools: absoluteUrl('/.well-known/mcp.json'),
    markdown: DEMO.markdownFiles.map((file) => absoluteUrl(file)),
    audit: absoluteUrl('/audit'),
    websiteAudit: absoluteUrl('/diagnostics/ai-native-website'),
    guides: absoluteUrl('/guides'),
    rss: absoluteUrl('/rss.xml'),
  },
  claims: { guarantees: false, note: 'AI Agentship does not guarantee AI citations, rankings, traffic, leads, revenue, or purchases.' },
})

export const navLinks = NAV_LINKS
