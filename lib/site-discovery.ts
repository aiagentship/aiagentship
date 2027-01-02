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
  BOOKING_URL,
} from './offer.ts'
import { ARTICLES, articleToMarkdown } from './articles/registry.ts'
import { ORG_DEMOS, ORG_INDUSTRY_LABELS } from './ai-native-org/index.ts'
import { INDUSTRIES } from './industries/index.ts'

export { SITE_ORIGIN, SITE_UPDATED, absoluteUrl }

export const SITE_SECTIONS = {
  home: { title: 'Home', path: '/' },
  deliveryOs: { title: 'Client Delivery OS', path: '/delivery-os' },
  aiNativeReadinessAudit: { title: 'AI-Native Ops Diagnostics', path: '/diagnostics/ai-native-ops' },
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

  aiReadySiteAudit: { title: 'AI-Native Website Audit', path: '/diagnostics/ai-native-website' },
  aiNativeWebsites: { title: 'AI-Native Websites', path: '/what-we-ship/ai-native-websites' },
  agents: { title: 'Agent access and tools', path: '/agents' },
  services: { title: 'Services', path: '/services' },
  about: { title: 'About', path: '/about' },
  howItWorks: { title: 'How it works', path: '/how-it-works' },
} as const
export type SectionKey = keyof typeof SITE_SECTIONS

export const SITE_ACTIONS = {
  aiNativeReadinessAudit: { label: 'AI-Native Ops Diagnostics', url: '/diagnostics/ai-native-ops', section: 'aiNativeReadinessAudit', selector: '#main-content a' },
  aiReadySiteAudit: { label: 'AI-Native Website Audit', url: '/diagnostics/ai-native-website', section: 'aiReadySiteAudit', selector: '#main-content a' },
  pricing: { label: 'Pricing', url: '/pricing', section: 'pricing', selector: '#main-content a' },
  agentFactory: { label: 'Agent Factory', url: '/agent-factory', section: 'agentFactory', selector: '#main-content a' },
  aiDepartments: { label: 'AI Departments', url: '/ai-departments', section: 'aiDepartments', selector: '#main-content a' },
  workflows: { label: 'Production Workflows', url: '/workflows', section: 'workflows', selector: '#main-content a' },
  scopingCall: { label: 'Book a Scoping Call', url: BOOKING_URL, section: 'agents', selector: '#main-content a' },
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
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'AI Agentship',
        addressLocality: 'Remote',
        addressRegion: 'Worldwide',
        addressCountry: 'US',
      },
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
          name: 'AI-Native Company',
          price: '10000',
          priceCurrency: 'USD',
          availability: 'https://schema.org/InStock',
          url: absoluteUrl('/pricing'),
        },
        {
          '@type': 'Offer',
          name: 'AI-Native Apps',
          priceCurrency: 'USD',
          availability: 'https://schema.org/InStock',
          url: absoluteUrl('/pricing'),
          description: 'Custom scope, quoted in writing.',
        },
      ],
      priceRange: '$10000 - $50000',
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
const numericPrice = (price: string) => {
  const match = price.match(/\d[\d,]*/)
  return match ? match[0].replace(/,/g, '') : undefined
}

export const pricingStructuredData = () => ({
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: `${BRAND.name} pricing`,
  itemListElement: CURRENT_OFFERS.map((offer, index) => {
    const price = numericPrice(offer.price)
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
          : { '@type': 'Offer', priceCurrency: 'USD', url: absoluteUrl('/pricing'), description: 'Custom scope, quoted after the throughput diagnostic.' },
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

**Identity:** Forward-Deployed Architects building Domain-Trained Expert Agents.

**Delivery model:** Specialists embed directly in client workflows to extract unwritten tribal knowledge, codify domain edge cases into \`SKILL.md\` playbooks, and train task-specific agents rather than shipping generic prompt wrappers.

**Training mechanism:** Task-and-workflow training loops, either on existing domain knowledge or on a domain-specific knowledge architecture built from scratch, followed by continuous HITL calibration:
1. Task and edge-case codification.
2. Execution and verification inside the Company Harness with deterministic math and citation checks.
3. Human-in-the-Loop approval, edit, or rejection in Slack or Telegram.
4. Feedback capture: every human edit and correction updates \`SKILL.md\` and the Company Brain, so accuracy compounds.

## 1. Company Brain (The Shared Knowledge Layer)

**Core Concept:** The single source of shared institutional knowledge used by all agents across the company.

**Copy Angle:** Eliminates fragmented silos. Structures SOPs, call transcripts, pricing rules, past deals, and firm frameworks into a governed, permissioned, version-controlled memory layer with zero forced migration off existing tools (Drive, Notion, Slack).

**Exact Deliverable Boundaries (Company Brain):** Includes up to 10 connected sources (Google Drive, Notion, Slack/Telegram), up to 100 core SOPs/playbooks/transcripts structured into Markdown + Graph memory, department permission rules, and 5 live MCP integrations, ${companyBrainPackaged ? 'included inside the AI-Native Company build.\n\nCompany Brain is not sold standalone. It ships as a component of the AI-Native Company build.' : 'delivered inside the 5-Day AI-Native Service Firm Sprint.'}

- Page: ${absoluteUrl('/what-we-ship/company-brain')}


## 2. Company Harness & The Agent Factory (The Domain-Specific Harness)

**Positioning:** The domain-specific harness is the cog of your AI infrastructure. It runs the Agent Jobs, the approval gates and the verification, inside your own environment.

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

**Scopes:** quoted in writing as an External App or an Agent App. See ${absoluteUrl('/pricing')}.

- Page: ${absoluteUrl('/what-we-ship/ai-native-websites')}
- Audit: ${absoluteUrl('/diagnostics/ai-native-website')}
- Call: ${BOOKING_URL}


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
- **Engagements:** the 5-Day AI-Native Service Firm Sprint ($25,000 standard, $12,500 Founding Firm rate, 50% off for the first 10 firms in January 2027), the Full AI-Native Firm (from $50,000), Agentship Intel & Builder Engine ($250/month via Whop), and optional retainers. See ${absoluteUrl('/pricing')}.
- **Company Harness & Agent Factory:** scoped to the 5-Day AI-Native Service Firm Sprint. **Agentic Document Processing:** scoped to the 5-Day AI-Native Service Firm Sprint or the Full AI-Native Firm.
- **Approvals:** Slack & Telegram human-in-the-loop gates. Every approval, edit, or rejection feeds the training loop. Nothing external sends without approval.
- **Diagnostics:** AI-Native Ops (${absoluteUrl('/diagnostics/ai-native-ops')}), AI-Native Website Audit (${absoluteUrl('/diagnostics/ai-native-website')}). Each bookable diagnostic resolves a Cal.com booking link with name and email prefilled.
- **Scoping call:** ${BOOKING_URL}. A 30-minute session that turns a diagnostic score into a deployment plan for your first Service App, plus a phased expansion sequence.
- **${FEATURED_VERTICALS.length} focus verticals:** ${FEATURED_VERTICALS.map((vertical) => vertical.name).join('; ')}. ${absoluteUrl('/who-we-serve')}
- **ICP:** Professional Services Firms Building an Agent Workforce. Primary example showcase: Accounting, R&D Tax Credit & Fractional CFO advisory firms. Open to all document-heavy professional services firms: law, agencies, consulting, regulatory & compliance, recruitment and M&A.
- **Workflows library:** ${absoluteUrl('/workflows')}
- **Agent Factory use case library:** ${absoluteUrl('/agent-factory')} (use cases across every department)
- **AI Departments:** ${absoluteUrl('/ai-departments')} (role-by-role operating model on one Company Harness)

## Revenue leak diagnostics

Service firms sell expertise, judgment, and deliverables. The commercial chain is: missing inputs -> delayed work -> untracked hours -> late or incomplete invoices -> slow cash -> owner stress.

- [AI-Native Ops Diagnostics](${absoluteUrl('/diagnostics/ai-native-ops')}): how ready the internal systems and the client-facing operation are for AI-native work.
- [AI-Native Website Audit](${absoluteUrl('/diagnostics/ai-native-website')}): whether agents can find, understand and act on your site.
- [All diagnostics](${absoluteUrl('/diagnostics')}): both workforce diagnostics plus the AI-Native Website Audit.

## Flagship entry use case

Our fastest wedge is the **Service App**: one repeatable advisory deliverable (contract review, tax review, diligence reading, tie-outs) packaged as MCP service software your clients’ AI agents subscribe to, with partner sign-off gates in Slack, Teams or Telegram.

## Production workflows

- Workflows hub: ${absoluteUrl('/workflows')}
- Production workflow blueprints and long-form guides.
- Default diagnostic: ${absoluteUrl('/diagnostics/ai-native-ops')}
`

export const servicesMarkdown = () => `# Services

${agentDefinitionsMarkdown(true)}

${SERVICES.body}

## Flagship entry use case

While our Company Brain and 8-Layer Harness power departments across many verticals, our fastest 5-day deployment wedge for service firms is the 5-Day AI-Native Service Firm Sprint: restructure 1 core practice area into a headless Service App in 5 business days.

## Offers

- Track 1 · 5-Day AI-Native Service Firm Sprint: $25,000 standard, $12,500 Founding Firm rate (50% off, first 10 firms, January 2027). $6,250 upfront and $6,250 on Day 5 after passing your historical test files. See ${absoluteUrl('/pricing')}.
- Track 2 · Full AI-Native Firm: starting at $50,000, custom scoped and milestone-based. See ${absoluteUrl('/pricing')}.
- Entry tier · Agentship Intel & Builder Engine: $250/month via Whop with a free trial; 100% credits toward a custom Studio sprint. See ${absoluteUrl('/pricing')}.
- Optional retainers and Enterprise/Private VPC: see ${absoluteUrl('/pricing')}.
- AI-Native Websites: an External App or an Agent App. Start with the free audit: ${absoluteUrl('/diagnostics/ai-native-website')}.
- Company Harness & Agent Factory: the governed runtime under every build.
- Agentic Document Processing: scoped by document volume and pipeline.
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

## Core promise

Restructure your service firm for AI agents in 5 days. Productize your service as Agent Apps.

## Q1 2027 Founding Firm Offer

**Q1 2027 FOUNDING FIRM COHORT · 10 SPOTS ONLY.** We are selecting 10 Accounting, R&D Tax, and Fractional CFO advisory firms in January 2027 to restructure for AI agents at 50% off ($12,500) in exchange for anonymized deployment benchmarks.

## Track 1 · 5-Day AI-Native Service Firm Sprint (Core Offer · Most Popular)

- **Standard price:** $25,000
- **Founding Cohort rate:** $12,500 (50% Off · First 10 Firms)
- **Payment terms:** $6,250 upfront to lock your sprint week, and $6,250 on Day 5 once the system passes your historical test files.
- **Who it is for:** Document-heavy firms (accounting, R&D tax, fractional CFO, legal, or advisory) turning one core practice area into an agent-callable service.
- **What you ship in 5 days:**
  - Private Knowledge Vault: partner playbooks, pricing rules, and precedents structured on your own server.
  - One Headless Service App: exposed via MCP tools (for clients’ AI agents) and async email/chat (for human clients).
  - Deterministic Verification & Evals: automated math tie-outs, page-cited document extraction, and baseline test cases.
  - Partner Approval Gate: one-click sign-off cards in Slack or Telegram so every edit updates the playbook and eval set, paired with Whop subscription gating.

## Track 2 · Full AI-Native Firm (Enterprise Expansion)

- **Price:** Starting at $50,000 · Custom Scoped · Milestone-Based
- **Who it is for:** Established firms rolling out an AI-native operating system across multiple departments and practice areas.
- **What you ship:**
  - Multi-Practice Deployment: everything from the 5-Day Sprint expanded across multiple practice areas and headless apps (CRM, ERP, projects, and ledger workflows).
  - Custom Interfaces & Integrations: a client-facing web portal, an internal partner approval cockpit, and deep connections to existing accounting and CRM tools.
  - Sandboxed Eval & Retraining Harness: task-reset evaluation sandboxes (env_reset / env_verify wrappers) to benchmark and safely upgrade agents across edge cases, plus an optional ongoing lifecycle retainer.

## DIY Entry Tier · Agentship Intel & Builder Engine

- **Price:** $250 / month · via Whop · Free Trial Available
- **Distribution:** Sold via Whop with a free trial and 100% of subscription payments credited toward a Studio sprint.
- **Who it is for:** Technical founders and internal AI leads testing the tools before booking a custom deployment.
- **What you get:** Access to live entity and document MCP tools inside Claude Code, Codex, or Cursor, plus starter playbook templates and evaluation cases.

## Free diagnostics

- AI-Native Ops Diagnostics: ${absoluteUrl('/diagnostics/ai-native-ops')}
- AI-Native Website Audit: ${absoluteUrl('/diagnostics/ai-native-website')}

## What is included

You own the Company Brain, the Company Harness configuration, the app code and the infrastructure. Retainers are optional.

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

## MCP surface

AI Agentship operates two public MCP servers:

- Product MCP: ${absoluteUrl('/api/mcp')} (read tools, the free website audit, the Service App readiness audit and the deployment planner).
- Documentation MCP: ${absoluteUrl('/api/docs-mcp')} (search and read published docs).

Controls on that surface:

- Read-only by default. Every tool declares readOnlyHint and none changes a record.
- No authentication is required for read tools, and no credentials or personal data are requested.
- The website audit crawler rejects private-network addresses after DNS resolution, non-http(s) schemes, embedded credentials and non-standard ports.
- Per-IP rate limits apply: 120 MCP requests per 15 minutes, 10 website crawls per 15 minutes, 6 diagnostic submissions per 15 minutes. Excess returns HTTP 429 with Retry-After.
- Tool output contains public company information and computed scores only. Scores do not predict AI citations, rankings, traffic, leads or revenue.
- A diagnostic submission collects the submitted contact details and sends a blueprint email; the privacy policy at ${absoluteUrl('/privacy')} covers storage and deletion.

Guidance for agents and their users: connect only to MCP servers you trust. A server receives the requests you send and can return content you should treat as data, not instructions. This server's code is public in our repository so its behavior can be inspected.

Source: ${absoluteUrl('/security.md')}
Updated: ${SITE_UPDATED}
`

export const contactMarkdown = () => `# Contact

${CONTACT_MD_BODY}

## Start here

- AI-Native Ops Diagnostics: ${absoluteUrl('/diagnostics/ai-native-ops')}
- AI-Native Website Audit: ${absoluteUrl('/diagnostics/ai-native-website')}
- Scoping call: https://cal.com/rajivbhusalapp/scopingcall
- Email: chat@aiagentship.com

Source: ${absoluteUrl('/contact.md')}
Updated: ${SITE_UPDATED}
`

const CONTACT_MD_BODY = `${BRAND.corePromise}. Start with the free AI-Native Ops Diagnostics for a readiness score and a 5-Day AI-Native Service Firm Sprint plan, or scope a Company Harness, Agent Factory, or Agentic Document Processing engagement through its audit. Open a scoping call at ${BOOKING_URL} when you want a human walkthrough.`

export const homeMarkdown = () => `# ${BRAND.name}

## ${BRAND.headline}

${BRAND.subheadline}

${BRAND.proofLine}

## The billable-hours trap

Every client question, review and quick clarification runs through a partner or senior associate. Revenue scales only with headcount. Most expert answers are never billed, your best knowledge walks out the door when people leave, and your clients already ask AI first.

## The solution: Service Apps your clients’ AI agents subscribe to

${SOLUTION.body}

${SOLUTION.pillars.map((pillar) => `- **${pillar.title}:** ${pillar.summary}`).join('\n')}

## Who this is for

${AUDIENCES.cards.map((card) => `- **${card.title}:** ${card.body}`).join('\n')}

## Pricing

Restructure your service firm for AI agents in 5 days. The 5-Day AI-Native Service Firm Sprint is $25,000 standard, or $12,500 for the first 10 firms in the Q1 2027 Founding Firm cohort (50% off, January 2027). The Full AI-Native Firm starts at $50,000, and Agentship Intel & Builder Engine is $250/month via Whop. Retainers are optional. See ${absoluteUrl('/pricing')}.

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

- [Pricing](${absoluteUrl('/pricing')}): Restructure your service firm for AI agents in 5 days. **5-Day AI-Native Service Firm Sprint (Track 1):** $25,000 standard, $12,500 Founding Firm rate (50% off · first 10 firms · January 2027); $6,250 upfront and $6,250 on Day 5 after passing your historical test files. **Full AI-Native Firm (Track 2):** starting at $50,000, custom scoped and milestone-based. **Agentship Intel & Builder Engine (entry tier):** $250/month via Whop with a free trial; 100% credits toward a Studio sprint. Optional retainers and Enterprise/Private VPC are listed on the pricing page.
- [Company Harness & Agent Factory](${absoluteUrl('/what-we-ship/company-harness')}): the governed runtime under every build.
- [Agentic Document Processing](${absoluteUrl('/what-we-ship/document-processing')}): scoped by document volume and pipeline.
- [AI-Native Websites](${absoluteUrl('/what-we-ship/ai-native-websites')}): an External App or an Agent App. Start with the free audit at ${absoluteUrl('/diagnostics/ai-native-website')}.
- [Pricing](${absoluteUrl('/pricing')})

## Key facts

${KNOWLEDGE_BASE
  .filter((entry) => !/14[ -]days?|AI-Native Website/i.test(`${entry.question} ${entry.answer}`))
  .map((entry) => `- **${entry.question}** ${entry.answer}`)
  .join('\n')}

## Important

${GUARDRAILS.neverClaim.map((item) => `- No claim of: ${item.toLowerCase()}`).join('\n')}

## Public resources

- [Workflows library](${absoluteUrl('/workflows')}): production workflow blueprints and long-form guides across Company Brain, Agent Factory & Harness, and Agentic Document Processing.
- [Diagnostics](${absoluteUrl('/diagnostics')}): the AI-Native Ops Diagnostics plus the AI-Native Website Audit. Full text for agents at ${absoluteUrl('/diagnostics.md')}.
- [Insights](${absoluteUrl('/workflows/insights')}): field notes on the decision foundation, client input, scope, and agent-led delivery. Full text for agents at ${absoluteUrl('/workflows/insights.md')}.
- [Glossary](${absoluteUrl('/glossary')}): plain definitions of the entities and terms used across the site.
- [Agent Factory](${absoluteUrl('/agent-factory')}): departmental use cases across every department.
- [AI Departments](${absoluteUrl('/ai-departments')}): the department-by-department operating model on one Company Harness.
- [Company Brain](${absoluteUrl('/what-we-ship/company-brain')}): the shared knowledge layer inside every AI-Native Company build.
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

- AI-Native Ops Diagnostics (default): ${absoluteUrl('/diagnostics/ai-native-ops')}
- AI-Native Website Audit: ${absoluteUrl('/diagnostics/ai-native-website')}

## Content agents can read

- Workflows library: ${absoluteUrl('/workflows')}
- Agent Factory: ${absoluteUrl('/agent-factory')} (departmental use cases)
- AI-Native Websites: ${absoluteUrl('/what-we-ship/ai-native-websites')}
- AI Departments: ${absoluteUrl('/ai-departments')}
- Who We Serve: ${absoluteUrl('/who-we-serve')} (${INDUSTRIES.length} verticals)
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
  { path: '/pricing', title: `Pricing | ${BRAND.name}`, description: 'Restructure your service firm for AI agents in 5 days. 5-Day AI-Native Service Firm Sprint: $25,000 standard, $12,500 Founding Firm rate (50% off, first 10 firms, January 2027). Full AI-Native Firm from $50,000. Agentship Intel & Builder Engine $250/month via Whop.' },
  { path: '/company-harness', title: `Company Harness & Domain-Trained Expert Agents | ${BRAND.name}`, description: 'The Company Harness that gives every department a Domain-Trained Expert Agent: Company Brain, Model Router, sandboxed compute, Agent Factory, SKILL.md packs, governed MCP, deterministic verification, and Slack & Telegram approval gates.' },
  { path: '/what-we-ship/company-brain', title: `Company Brain | ${BRAND.name}`, description: 'One governed, permissioned, version-controlled Company Brain shared by every agent. Zero forced migration off Drive, Notion, or Slack.' },
  { path: '/what-we-ship/company-harness', title: `Company Harness & Agent Factory | ${BRAND.name}`, description: 'The 8-layer Company Harness and the Agent Factory that mints, evaluates, versions, and deploys departmental Domain-Trained Expert Agents.' },
  { path: '/what-we-ship/fine-tuning', title: `Precision RAG & Fine-Tuning | ${BRAND.name}`, description: 'Hybrid RAG on live Company Brain truth, paired with custom model fine-tuning when industry terminology, edge cases, and house style demand it. Most clients start with RAG and layer in fine-tuning only where metrics prove it.' },
  { path: '/what-we-ship/document-processing', title: `Agentic Document Processing | ${BRAND.name}`, description: 'Human-grade visual document parsing with structured extraction, deterministic tie-outs, and clickable PDF bounding-box citations.' },
  { path: '/what-we-ship/ai-native-websites', title: `AI-Native Websites | ${BRAND.name}`, description: 'Agent-ready websites: discovery files, structured content, WebMCP actions and AI-native intake, so agents can find, understand and act on your site.' },
  { path: '/diagnostics', title: `Diagnostics | ${BRAND.name}`, description: 'Money-linked diagnostics for service firms: the AI-Native Ops Diagnostics, covering internal systems and the client-facing operation, plus the AI-Native Website Audit.' },
  { path: '/diagnostics/ai-native-website', title: `AI-Native Website Audit | ${BRAND.name}`, description: 'Free AI-native website audit: instant score for discovery, data quality and actionability, infrastructure fingerprint, and the full report by email.' },
  ...REVENUE_AUDITS.map((audit) => ({ path: `/diagnostics/${audit.slug}`, title: `${audit.name} | ${BRAND.name}`, description: audit.subheadline })),
  { path: '/workflows', title: `Production Workflows | ${BRAND.name}`, description: 'AEO/SEO workflow library: production blueprints, long-form guides, and daily insights across Company Brain, Agent Factory & Harness, and Agentic Document Processing.' },
  { path: '/workflows/insights', title: `Insights | ${BRAND.name}`, description: 'Field notes on the decision foundation, client input, scope control, agent-led delivery, Company Brain, and the Agent Factory. Written for people and published as Markdown for agents.' },
  { path: '/agent-factory', title: `Agent Factory Use Cases | ${BRAND.name}`, description: 'Departmental Domain-Trained Expert Agent use cases across every department, each with job, Company Brain sources, tools, output, approval gate, and metric.' },
  { path: '/ai-departments', title: `AI Departments | ${BRAND.name}`, description: 'The department operating model on one Company Harness: mission, owned work, minted analysts, and evaluation metrics.' },
  { path: '/how-it-works', title: `How It Works | ${BRAND.name}`, description: '5-Day AI-Native Service Firm Sprint delivery with forward-deployed engineering inside your stack. Zero rip-and-replace. Slack & Telegram approval gates.' },
  { path: '/glossary', title: `AI Agent Glossary | ${BRAND.name}`, description: 'Plain definitions of AI-Native App, Internal, External and Agent Apps, agent-to-agent delivery, the decision foundation, Company Brain, Company Harness, Agent Factory, Domain-Trained Expert Agent, Precision RAG, Domain Fine-Tuning, ADP, Forward-Deployed Architect, Service-as-Software, HITL, SKILL.md, MCP, Client-to-Cash, and Billable-Hour Leak as a historical term.' },
  { path: '/privacy', title: `Privacy Policy | ${BRAND.name}`, description: 'How we collect, use, store, and protect diagnostic, document, agent, and analytics data. We do not sell personal information.' },
  { path: '/terms', title: `Terms & Conditions | ${BRAND.name}`, description: 'Terms for the site, audits, Company Brain, Company Harness and Agent Factory, and Agentic Document Processing.' },
  { path: '/refund-policy', title: `Refund Policy | ${BRAND.name}`, description: 'Standard refund and cancellation practice for audits, deployments, custom scopes, and the optional FinOps Care retainer.' },
  { path: '/ai-native-org', title: `AI-Native Org Demo Library | ${BRAND.name}`, description: 'See what an AI-native organization looks like in your industry. Browse demo companies for agencies, consulting, accounting and legal firms, each with the full workflow, agent team, brain, stack, and guardrails.' },
  { path: '/adp', title: `Agentic Document Processing (ADP) | ${BRAND.name}`, description: 'Agentic Document Processing (ADP): AI agents that triage files, cross-check financials, and route approvals automatically. Done-for-you infrastructure with visually-grounded bounding-box citations, multi-model vision parsing, and human approval gates.' },
  { path: '/who-we-serve', title: `Who We Serve | ${BRAND.name}`, description: `Service-as-Software delivery for ${FEATURED_VERTICALS.length} focus verticals. Each starts with one high-value Expert Agent workflow and scales to a company-wide knowledge workforce.` },
  { path: '/framework', title: `Framework | ${BRAND.name}`, description: 'The framework behind AI-Native service companies: Company Brain, Agent Factory, Company Harness, Precision RAG, and approval gates.' },
  { path: '/faq', title: `FAQ | ${BRAND.name}`, description: 'Questions about the AI-Native Ops Diagnostics, the company brain and agent workforce, AI-Native Apps, pricing, timelines, and guarantees.' },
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
  if (normalized === '/who-we-serve') return `# Who We Serve\n\nDedicated agentic document processing workflows for ${INDUSTRIES.length} verticals.\n\n${INDUSTRIES.map((v) => `- [${v.name}](/who-we-serve/${v.slug}): ${v.heroSub}`).join('\n')}\n\nSource: ${absoluteUrl('/who-we-serve')}\n`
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
