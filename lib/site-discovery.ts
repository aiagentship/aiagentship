// Discovery layer: structured data + machine-readable markdown, all sourced from lib/offer.ts.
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
} from './offer.ts'
import { ARTICLES, articleToMarkdown } from './articles/registry.ts'
import { ORG_DEMOS, ORG_INDUSTRY_LABELS } from './ai-native-org/index.ts'
import { INDUSTRIES } from './industries/index.ts'

export { SITE_ORIGIN, SITE_UPDATED, absoluteUrl }

export const SITE_SECTIONS = {
  home: { title: 'Home', path: '/' },
  problem: { title: 'The problem', path: '/#problem' },
  solution: { title: 'Build a company brain', path: '/#solution' },
  beforeAfter: { title: 'Before and after', path: '/#before-after' },
  included: { title: "What's included", path: '/#included' },
  who: { title: 'Who this is for', path: '/#who' },
  how: { title: 'How it works', path: '/#how-it-works' },
  demo: { title: 'Live proof: the demo', path: '/#demo' },
  audit: { title: 'Free Agent-Ready Website Audit', path: '/audit' },
  pricing: { title: 'Pricing', path: '/#pricing' },
  faq: { title: 'Questions and answers', path: '/#faq' },
  contact: { title: 'Contact and next steps', path: '/contact' },
  services: { title: 'Services', path: '/services' },
  about: { title: 'About', path: '/about' },
  framework: { title: 'AI-Native Org Build template', path: '/framework' },
  agents: { title: 'Agent access and tools', path: '/agents' },
} as const
export type SectionKey = keyof typeof SITE_SECTIONS

export const SITE_ACTIONS = {
  audit: { label: CTAS.primary.label, url: CTAS.primary.url, section: 'audit', selector: '#audit a' },
  demo: { label: 'See the AI Agentship Demo', url: CTAS.secondary.url, section: 'demo', selector: '#demo a' },
  sprint: { label: CTAS.sprint.label, url: CTAS.sprint.url, section: 'pricing', selector: '#pricing a' },
  contact: { label: 'Contact AI Agentship', url: '/contact', section: 'contact', selector: '#contact a' },
  framework: { label: 'Get the AI-Native Org Build', url: '/framework', section: 'pricing', selector: '#pricing a' },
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
      knowsAbout: [...CATEGORY_LANGUAGE],
      sameAs: ['https://linkedin.com/company/aiagentship', 'https://github.com/aiagentship'],
      founder: {
        '@type': 'Person',
        name: 'AI Agentship',
        jobTitle: BRAND.founderRole,
        url: absoluteUrl('/about'),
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
      name: 'AI-Native Org Foundation Build',
      url: absoluteUrl('/services'),
      serviceType: ['AI-native organization setup', 'Company brain build', 'Agent workforce design'],
      description: BRAND.positioningNote,
      provider: { '@id': absoluteUrl('/#organization') },
      areaServed: 'Worldwide',
      offers: {
        '@type': 'Offer',
        price: '2500',
        priceCurrency: 'USD',
        url: absoluteUrl('/pricing'),
      },
    },
    {
      '@type': 'FAQPage',
      '@id': absoluteUrl('/#faq'),
      url: absoluteUrl('/#faq'),
      mainEntity: FAQS.map(({ q, a }) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: { '@type': 'Answer', text: a },
      })),
    },
  ],
}

export const serializeJsonLd = (value: unknown) => JSON.stringify(value).replace(/</g, '\\u003c')

// Pricing page structured data: ItemList of Service entries with parsed price offers.
export const pricingStructuredData = () => {
  const parseNumbers = (price: string) =>
    (price.match(/[\d,]+/g) ?? []).map((value) => Number(value.replace(/,/g, ''))).filter(Number.isFinite)
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: `${BRAND.name} pricing`,
    itemListElement: publicPlans.map((plan, index) => {
      const numbers = parseNumbers(plan.price)
      const offers =
        numbers.length === 0
          ? { '@type': 'Offer', price: '0', priceCurrency: 'USD', url: plan.url }
          : numbers.length === 1
            ? { '@type': 'Offer', price: String(numbers[0]), priceCurrency: 'USD', url: plan.url }
            : {
                '@type': 'Offer',
                priceSpecification: {
                  '@type': 'PriceSpecification',
                  minPrice: numbers[0],
                  maxPrice: numbers[numbers.length - 1],
                  priceCurrency: 'USD',
                },
                url: plan.url,
              }
      return {
        '@type': 'ListItem',
        position: index + 1,
        item: {
          '@type': 'Service',
          name: plan.title,
          description: plan.description,
          url: plan.url,
          provider: { '@id': absoluteUrl('/#organization') },
          offers,
        },
      }
    }),
  }
}

// ─── Markdown layer ───────────────────────────────────────────────────

export const companyMarkdown = () => `# ${BRAND.name}

> ${BRAND.positioningNote}

${agentDefinitionsMarkdown()}

**Category:** ${CATEGORY_LANGUAGE.join(' · ')}

**Core promise:** ${BRAND.corePromise}

## What we do

${BRAND.subheadline}

${BRAND.proofLine}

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

export const agentDefinitionsMarkdown = () => `# Three-pillar infrastructure definitions

## 1. Company Brain (The Shared Knowledge Layer)

**Core Concept:** The single source of shared institutional knowledge used by all agents across the company.

**Copy Angle:** Eliminates fragmented silos. Structures SOPs, call transcripts, pricing rules, past deals, and firm frameworks into a governed, permissioned, version-controlled memory layer with zero forced migration off existing tools (Drive, Notion, Slack).

- Page: ${absoluteUrl('/what-we-ship/company-brain')}
- Audit: ${absoluteUrl('/audits/company-brain')}

## 2. Company Harness & The Agent Factory (The Execution & Generation Runtime)

**Core Concept:** Long-running compute, sandboxed agent computers, MCP connectors, Slack & Telegram approval gates, AND the **Agent Factory**, the meta-system that mints, tests, versions, and deploys new department-specific AI Strategy Analysts from shared Company Brain context and \`SKILL.md\` blueprints.

**Copy Angle:** You do not hire individual brittle bots; you install an **Agent Factory** inside a governed Company Harness that spins up role-specific AI Strategy Analysts across every department on demand.

- Page: ${absoluteUrl('/what-we-ship/company-harness')}
- Audit: ${absoluteUrl('/audits/company-harness')}

## 3. Agentic Document Processing / ADP (The Human-Grade Document Layer)

**Core Concept:** The specialized perception and extraction layer where agents read, parse, cross-reference, and verify messy real-world documents (PDFs, scans, invoices, data rooms, contracts) like humans do, so downstream workflows actually work without breaking on tables or layouts.

**Copy Angle:** Most agent workflows fail because raw LLMs choke on real-world PDFs and messy tables. Our ADP layer gives agents human-level visual document comprehension with clickable PDF bounding-box citations and deterministic tie-outs.

- Page: ${absoluteUrl('/what-we-ship/document-processing')}
- Audit: ${absoluteUrl('/audits/document-workflow')}

## Infrastructure facts

- **8-Layer Company Harness Architecture:** Company Brain; Model Router (frontier & private open models); Sandboxed Agent Computer; Agent Factory; Departmental Skills Packs (SKILL.md); Governed MCP Tool Mesh; Deterministic Verification & FinOps Guardrails; Slack & Telegram Approval Gates.
- **Company Brain Deployment:** $2,500 one-time + optional $500/mo FinOps Care. 5-7 business days. Zero migration.
- **Company Harness & Agent Factory:** custom scope, 7-14 business days. **Agentic Document Processing:** custom volume/pipeline scope, 5-10 business days.
- **Approvals:** Slack & Telegram human-in-the-loop gates. Nothing external sends without approval.
- **24 target industries:** ${absoluteUrl('/who-we-serve')}
- **Workflows library:** ${absoluteUrl('/workflows')}
- **Agent Factory use case library:** ${absoluteUrl('/agent-factory')} (100 use cases across 25 departments)
- **AI Departments:** ${absoluteUrl('/ai-departments')} (role-by-role operating model on one Company Harness)

## Production workflows

- Workflows hub: ${absoluteUrl('/workflows')}
- 10 production workflows and 8 long-form guides.
- Default audit: ${absoluteUrl('/audits/company-brain')}
`

export const servicesMarkdown = () => `# Services

${agentDefinitionsMarkdown()}

${SERVICES.body}

${SERVICES.items.map((item) => `## ${item.title}\n${item.summary}\n\n${item.body}`).join('\n\n')}

## Who this is for

${AUDIENCES.cards.map((card) => `- **${card.title}:** ${card.body}`).join('\n')}

## How it works

${PROCESS.steps.map((step) => `${step.n}. **${step.title}**, ${step.body}`).join('\n')}

Source: ${absoluteUrl('/services.md')}
Updated: ${SITE_UPDATED}
`

export const pricingMarkdown = () => `# Pricing

${agentDefinitionsMarkdown()}

## Core infrastructure offers

- **Company Brain Deployment:** $2,500 one-time deployment + $500/mo FinOps, Sync & Governance Retainer. 5-7 business days. Includes ingestion and structuring, permissioned access, continuous sync, and live MCP integration.
- **Company Harness & Agent Factory:** Custom Scope, scoped via the 60s Harness Audit. 7-14 business days.
- **Agentic Document Processing / ADP:** Custom Volume / Pipeline Scope, scoped via the 60s Document Audit. 5-10 business days.
- **Ownership:** Clients own 100% of code, SKILL.md files, Markdown Company Brain, and infrastructure. Direct pass-through API/compute billing. Zero token markup.
- **Primary action:** Map Your Company Brain (60s Audit) -> ${absoluteUrl('/audits/company-brain')}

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

- Free AI-Native Org Audit: ${absoluteUrl('/ai-native-org-audit')}
- Free Agent-Ready Website Audit: ${absoluteUrl('/audit')}
- Book 15-minute scoping call: ${CTAS.booking.url}
- Contact form: ${absoluteUrl('/contact')}

Source: ${absoluteUrl('/contact.md')}
Updated: ${SITE_UPDATED}
`

const CONTACT_MD_BODY = `${BRAND.corePromise}. Start with the free AI-Native Org Audit to get a plan for your company brain and agent workforce, or the free Agent-Ready Website Audit to see where your site is unclear. Book 15-minute scoping call to scope the AI-Native Org Foundation Build.`

export const homeMarkdown = () => `# ${BRAND.name}

## ${BRAND.headline}

${BRAND.subheadline}

${BRAND.proofLine}

## The problem

Your website was built for humans and Google. The next buyer may be an agent. If your positioning, docs, pricing, integrations, and FAQs are unclear, AI systems may summarize your company incorrectly, or overlook it entirely.

## The solution: build a company brain

${SOLUTION.body}

${SOLUTION.pillars.map((pillar) => `- **${pillar.title}:** ${pillar.summary}`).join('\n')}

## Who this is for

${AUDIENCES.cards.map((card) => `- **${card.title}:** ${card.body}`).join('\n')}

## Pricing

${publicPlans.map((plan) => `### ${plan.title}: ${formatPriceAndCadence(plan)}\n${plan.description}`).join('\n\n')}

## Questions and answers

${FAQS.map((item) => `### ${item.q}\n${item.a}`).join('\n\n')}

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

- [Company Brain Deployment](${absoluteUrl('/what-we-ship/company-brain')}): $2,500 one-time + $500/mo FinOps, Sync & Governance Retainer. 5-7 business days.
- [Company Harness & Agent Factory](${absoluteUrl('/what-we-ship/company-harness')}): Custom Scope, scoped via the 60s Harness Audit. 7-14 business days.
- [Agentic Document Processing](${absoluteUrl('/what-we-ship/document-processing')}): Custom Volume / Pipeline Scope, scoped via the 60s Document Audit. 5-10 business days.
- [Pricing](${absoluteUrl('/pricing')})

- Company Brain: $2,500 one-time + $500/mo FinOps, Sync & Governance Retainer. Company Harness & Agent Factory and Agentic Document Processing are scoped separately. See ${absoluteUrl('/pricing')}.

## Key facts

${KNOWLEDGE_BASE.map((entry) => `- **${entry.question}** ${entry.answer}`).join('\n')}

## Important

${GUARDRAILS.neverClaim.map((item) => `- No claim of: ${item.toLowerCase()}`).join('\n')}

## Public resources

- [Guides library](${absoluteUrl('/guides')}): answer-first playbooks on AEO, agent-ready websites, llms.txt, AI crawlers, schema, MCP, and agentic funnels.
- [AI-Native Org demo library](${absoluteUrl('/ai-native-org')}): demo companies for agencies, consulting, accounting and legal firms, each with workflow, agent team, brain, stack, guardrails, and outputs.
- [Agentic Document Processing (ADP)](${absoluteUrl('/adp')}): our thesis and architecture for ADP, the production infrastructure for document-centric workflows.
- [Document Workflow Audit](${absoluteUrl('/document-audit')}): free diagnostic that maps your document bottlenecks and designs the agentic document processing pipeline your team needs.
- [Who We Serve](${absoluteUrl('/who-we-serve')}): dedicated agentic document processing workflows for ${INDUSTRIES.length} industries.
${ARTICLES.map((article) => `- [${article.title}](${absoluteUrl(`/guides/${article.slug}`)}): ${article.description}`).join('\n')}
- [Company overview](${absoluteUrl('/company.md')}): ${absoluteUrl('/company.md')}
- [Services](${absoluteUrl('/services.md')}): ${absoluteUrl('/services.md')}
- [Pricing](${absoluteUrl('/pricing.md')}): ${absoluteUrl('/pricing.md')}
- [FAQ](${absoluteUrl('/faq.md')}): ${absoluteUrl('/faq.md')}
- [Security](${absoluteUrl('/security.md')}): ${absoluteUrl('/security.md')}
- [Full public content](${absoluteUrl('/llms-full.txt')}): ${absoluteUrl('/llms-full.txt')}
- [Agent usage guide](${absoluteUrl('/agents.txt')}): ${absoluteUrl('/agents.txt')}
- [MCP tool manifest](${absoluteUrl('/.well-known/mcp.json')}): ${absoluteUrl('/.well-known/mcp.json')}
- [AI content index](${absoluteUrl('/ai-index.json')}): ${absoluteUrl('/ai-index.json')}
- [Free AI-readiness audit](${absoluteUrl('/audit')}): ${absoluteUrl('/audit')}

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

## Boundaries

Tools inspect public data or update page navigation. They do not complete purchases, subscribe, send messages, submit forms, or book appointments. Sensitive actions require explicit human approval, authentication, and scoped permissions. No credential or personal information is required to use the read-only tools.

## Published markdown

${DEMO.markdownFiles.map((file) => `- ${absoluteUrl(file)}`).join('\n')}
`

export const llmsFull = () =>
  [homeMarkdown(), companyMarkdown(), servicesMarkdown(), pricingMarkdown(), faqMarkdown(), securityMarkdown(), contactMarkdown(), guidesIndexMarkdown()].join('\n\n---\n\n')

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
  { path: '/audit', title: `Free Agent-Ready Website Audit | ${BRAND.name}`, description: 'Get a free online assessment of how clearly your website serves buyers, AI assistants, and agents.' },
  { path: '/agent-skills', title: `Free Agent Skill Generator | ${BRAND.name}`, description: 'Describe an agent you want and get a complete, copy-paste-ready SKILL.md for Claude Code, OpenCode, Cursor and similar harnesses. Free, no sign-up.' },
  { path: '/ai-cost-estimator', title: `Free AI Cost Estimator | ${BRAND.name}`, description: 'Compare what your monthly workload costs across LLMs, add tooling, and see the break-even against the human hours it replaces. Free, no sign-up.' },
  { path: '/model-recommender', title: `Free AI Model Recommender | ${BRAND.name}`, description: 'Set your priorities for intelligence, speed, cost and context and get a ranked list of the best AI models for your use case. Free, no sign-up.' },
  { path: '/agent-cookbook', title: `Free Agent Cookbook | ${BRAND.name}`, description: 'A filterable library of copy-ready agent recipes with trigger, tools, time-to-value, handoff flow, SKILL.md and workflow JSON. Generate a custom recipe for your own workflow. Free, no sign-up.' },
  { path: '/pricing', title: `Pricing | ${BRAND.name}`, description: 'Both audits are free. The AI-Native Org Foundation Build is $2,500 one time, delivered in 14 days. Enterprise rollouts start at $25,000, and the Agent Workforce Kit is $350 for teams that build their own.' },
  { path: '/ai-native-org', title: `AI-Native Org Demo Library | ${BRAND.name}`, description: 'See what an AI-native organization looks like in your industry. Browse demo companies for agencies, consulting, accounting and legal firms, each with the full workflow, agent team, brain, stack, and guardrails.' },
  { path: '/adp', title: `Agentic Document Processing (ADP) | ${BRAND.name}`, description: 'Agentic Document Processing (ADP): AI agents that triage files, cross-check financials, and route approvals automatically. Done-for-you infrastructure with visually-grounded bounding-box citations, multi-model vision parsing, and human approval gates.' },
  { path: '/document-audit', title: `Document Audit | ${BRAND.name}`, description: 'Get your document pipeline blueprint and fixed-price quote in 60 seconds. Pick your document types, drop in your domain, and we send the audit of how your documents flow today, plus exact monthly compute cost and a fixed-price build quote as a PDF. Under a minute, no call.' },
  { path: '/org-audit', title: `AI-Native Org Audit | ${BRAND.name}`, description: 'See what your AI-native organization would look like. Free plan for the company brain and agent workforce your business needs.' },
  { path: '/who-we-serve', title: `Who We Serve | ${BRAND.name}`, description: `Dedicated agentic document processing workflows for ${INDUSTRIES.length} industries.` },
  { path: '/framework', title: `AI-Native Org Framework | ${BRAND.name}`, description: 'The AI-Native Org build kit: company brain template, agent workflow patterns, MCP scaffold, llms.txt generator, and launch checklist.' },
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
  if (normalized === '/audit') return `# Free Agent-Ready Website Audit\n\n${AUDIT_SECTION.body}\n\n- Input: ${AUDIT_SECTION.inputLabel}\n- ${AUDIT_SECTION.microcopy}\n- The score covers Discovery (40%), Data Quality (40%), and Actionability (20%, Advanced).\n- The score does not predict AI citations, rankings, traffic, leads, or revenue.\n\nRun it here: ${absoluteUrl('/audit')}\n`
  if (normalized === '/framework') return `# AI-Native Org Framework\n\n${FRAMEWORK.body}\n\n${FRAMEWORK.includes.map((item) => '- ' + item).join('\n')}\n\n${FRAMEWORK.disclaimer}\n\nSource: ${absoluteUrl('/framework')}\n`
  if (normalized === '/guides') return guidesIndexMarkdown()
  if (normalized === '/agent-skills') return `# Free Agent Skill Generator\n\nDescribe an agent you want and get a complete, copy-paste-ready SKILL.md for Claude Code, OpenCode, Cursor and similar harnesses. Free, no sign-up.\n\nSource: ${absoluteUrl('/agent-skills')}\n`
  if (normalized === '/ai-cost-estimator') return `# Free AI Cost Estimator\n\nCompare what your monthly workload costs across LLMs, add tooling, and see the break-even against the human hours it replaces. Free, no sign-up.\n\nSource: ${absoluteUrl('/ai-cost-estimator')}\n`
  if (normalized === '/model-recommender') return `# Free AI Model Recommender\n\nSet your priorities for intelligence, speed, cost and context and get a ranked list of the best AI models for your use case. Free, no sign-up.\n\nSource: ${absoluteUrl('/model-recommender')}\n`
  if (normalized === '/agent-cookbook') return `# Free Agent Cookbook\n\nA filterable library of copy-ready agent recipes with trigger, tools, time-to-value, handoff flow, SKILL.md and workflow JSON. Generate a custom recipe for your own workflow. Free, no sign-up.\n\nSource: ${absoluteUrl('/agent-cookbook')}\n`
  if (normalized === '/adp') return `# Agentic Document Processing (ADP)\n\nADP is the use of AI agents to autonomously handle document-centric workflows. We build and deploy the production infrastructure: tools, orchestration, and checks that triage files, cross-check financials, and route approvals automatically, with visually-grounded bounding-box citations on every field.\n\nSource: ${absoluteUrl('/adp')}\n`
  if (normalized === '/document-audit') return `# Document Audit\n\nGet your document pipeline blueprint and fixed-price quote in 60 seconds. Pick your document types, drop in your domain, and we send the audit of how your documents flow today, plus exact monthly compute cost and a fixed-price build quote as a PDF. Under a minute, no call.\n\nSource: ${absoluteUrl('/document-audit')}\n`
  if (normalized === '/org-audit') return `# AI-Native Org Audit\n\nSee what your AI-native organization would look like. Free plan for the company brain and agent workforce your business needs.\n\nSource: ${absoluteUrl('/org-audit')}\n`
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
    guides: absoluteUrl('/guides'),
    rss: absoluteUrl('/rss.xml'),
  },
  claims: { guarantees: false, note: 'AI Agentship does not guarantee AI citations, rankings, traffic, leads, revenue, or purchases.' },
})

export const navLinks = NAV_LINKS
