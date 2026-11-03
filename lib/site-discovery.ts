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
  ABOUT,
  AUDIT_SECTION,
  FRAMEWORK,
} from './offer'

export { SITE_ORIGIN, SITE_UPDATED, absoluteUrl }

export const SITE_SECTIONS = {
  home: { title: 'Home', path: '/' },
  problem: { title: 'The problem', path: '/#problem' },
  solution: { title: 'Build an Agentic Funnel', path: '/#solution' },
  beforeAfter: { title: 'Before and after', path: '/#before-after' },
  included: { title: "What's included", path: '/#included' },
  who: { title: 'Who this is for', path: '/#who' },
  how: { title: 'How it works', path: '/#how-it-works' },
  demo: { title: 'Live proof: the demo', path: '/#demo' },
  audit: { title: 'Free Agentic Funnel Audit', path: '/audit' },
  pricing: { title: 'Pricing', path: '/#pricing' },
  faq: { title: 'Questions and answers', path: '/#faq' },
  contact: { title: 'Contact and next steps', path: '/contact' },
  services: { title: 'Services', path: '/services' },
  about: { title: 'About', path: '/about' },
  framework: { title: 'Agentic Funnel Framework template', path: '/framework' },
  agents: { title: 'Agent access and tools', path: '/agents' },
} as const
export type SectionKey = keyof typeof SITE_SECTIONS

export const SITE_ACTIONS = {
  audit: { label: 'Get an Agentic Funnel Audit', url: CTAS.primary.url, section: 'audit', selector: '#audit a' },
  demo: { label: 'See the AI Agentship Demo', url: CTAS.secondary.url, section: 'demo', selector: '#demo a' },
  sprint: { label: 'Get an Agentic Funnel Sprint', url: '/contact', section: 'pricing', selector: '#pricing a' },
  contact: { label: 'Contact AI Agentship', url: '/contact', section: 'contact', selector: '#contact a' },
  framework: { label: 'Get the Agentic Funnel Framework', url: '/framework', section: 'pricing', selector: '#pricing a' },
} as const

export const publicPlans = [
  {
    id: 'audit',
    name: 'audit',
    title: PRICING.plans[0].name,
    price: PRICING.plans[0].price,
    cadence: 'one-time',
    currency: 'USD',
    amount: 0,
    payment: 'none',
    description: PRICING.plans[0].purpose,
    features: [...PRICING.plans[0].includes],
    url: absoluteUrl('/audit'),
  },
  {
    id: 'sprint',
    name: 'sprint',
    title: PRICING.plans[1].name,
    price: PRICING.plans[1].price,
    cadence: 'from',
    currency: 'USD',
    amount: 2500,
    payment: 'project',
    description: PRICING.plans[1].purpose,
    features: [...PRICING.plans[1].includes],
    url: absoluteUrl('/contact'),
  },
]

const formatPriceAndCadence = (plan: (typeof publicPlans)[number]) =>
  plan.id === 'sprint' ? `${plan.price}` : plan.price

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
      name: 'Agentic Funnel Sprint',
      url: absoluteUrl('/services'),
      serviceType: ['Agentic Funnel design', 'AI-native website design', 'Agent-First Optimization (AEO)'],
      description: BRAND.positioningNote,
      provider: { '@id': absoluteUrl('/#organization') },
      areaServed: 'Worldwide',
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
    {
      '@type': 'Product',
      '@id': absoluteUrl('/#offer-framework'),
      name: 'Agentic Funnel Framework',
      description: 'A one-time template kit for building Agentic Funnels: starter template, llms.txt generator, Company Brain template, MCP scaffold, WebMCP snippet, and launch checklist.',
      brand: { '@type': 'Brand', name: BRAND.name },
      offers: {
        '@type': 'Offer',
        url: absoluteUrl('/framework'),
        price: '299',
        priceCurrency: 'USD',
        seller: { '@id': absoluteUrl('/#organization') },
      },
    },
  ],
}

export const serializeJsonLd = (value: unknown) => JSON.stringify(value).replace(/</g, '\\u003c')

// ─── Markdown layer ───────────────────────────────────────────────────

export const companyMarkdown = () => `# ${BRAND.name}

> ${BRAND.positioningNote}

**Category:** ${CATEGORY_LANGUAGE.join(' · ')}

**Core promise:** ${BRAND.corePromise}

## What we do

${BRAND.subheadline}

${BRAND.proofLine}

## Three audiences

${['Human decision-makers', 'AI assistants', 'Agentic workflows']
  .map((label, index) => `- **${label}** — ${['High-converting, clean, fast visual design.', 'Clear semantic structures, accessible markdown resources, llms.txt, and schema markup.', 'MCP gateways and optional WebMCP tools for approved information and limited pre-authorized actions.'][index]}`)
  .join('\n')}

## Principles

${ABOUT.principles.map((p) => `- **${p.title}:** ${p.body}`).join('\n')}

## What we never claim

${GUARDRAILS.neverClaim.map((item) => `- ${item}`).join('\n')}

Source: ${absoluteUrl('/company.md')}
Updated: ${SITE_UPDATED}
`

export const servicesMarkdown = () => `# Services

${SERVICES.body}

${SERVICES.items.map((item) => `## ${item.title}\n${item.summary}\n\n${item.body}`).join('\n\n')}

## Who this is for

${AUDIENCES.cards.map((card) => `- **${card.title}:** ${card.body}`).join('\n')}

## How it works

${PROCESS.steps.map((step) => `${step.n}. **${step.title}** — ${step.body}`).join('\n')}

Source: ${absoluteUrl('/services.md')}
Updated: ${SITE_UPDATED}
`

export const pricingMarkdown = () => `# Pricing

${PRICING.h2}

${publicPlans
  .map(
    (plan) =>
      `## ${plan.title}: ${formatPriceAndCadence(plan)}\n${plan.description}\n\n${plan.features.map((feature) => '- ' + feature).join('\n')}\n\nLink: ${plan.url}`,
  )
  .join('\n\n')}

${PRICING.footnote}

Source: ${absoluteUrl('/pricing.md')}
Updated: ${SITE_UPDATED}
`

export const faqMarkdown = () => `# Questions and answers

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

- Free Agentic Funnel Audit: ${absoluteUrl('/audit')}
- Contact form: ${absoluteUrl('/contact')}

Source: ${absoluteUrl('/contact.md')}
Updated: ${SITE_UPDATED}
`

const CONTACT_MD_BODY = `${BRAND.corePromise}. Start with an Agentic Funnel Audit: we will show you where your site is unclear, what to fix, and how to prepare it for AI-assisted buyers and agents.`

export const homeMarkdown = () => `# ${BRAND.name}

## ${BRAND.headline}

${BRAND.subheadline}

${BRAND.proofLine}

## The problem

Your website was built for humans and Google. The next buyer may be an agent. If your positioning, docs, pricing, integrations, and FAQs are unclear, AI systems may summarize your company incorrectly—or overlook it entirely.

## The solution: build an Agentic Funnel

An Agentic Funnel is a website designed to convert human buyers while giving AI assistants, developers, and agents structured context and optional tools.

${SPRINT_DELIVERABLES.items.map((item) => '- ' + item).join('\n')}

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

## Category

${CATEGORY_LANGUAGE.join(', ')}. Agent-First Optimization (AEO) means optimizing a website for AI discovery, comprehension, and action—it does not replace SEO.

## Offers

${publicPlans.map((plan) => `- [${plan.title}](${plan.url}): ${formatPriceAndCadence(plan)}. ${plan.description}`).join('\n')}
- [Agentic Funnel Framework](${absoluteUrl('/framework')}): one-time template kit for building Agentic Funnels.

## Key facts

${KNOWLEDGE_BASE.map((entry) => `- **${entry.question}** ${entry.answer}`).join('\n')}

## Important

${GUARDRAILS.neverClaim.map((item) => `- No claim of: ${item.toLowerCase()}`).join('\n')}

## Public resources

- [Company overview](${absoluteUrl('/company.md')}): ${absoluteUrl('/company.md')}
- [Services](${absoluteUrl('/services.md')}): ${absoluteUrl('/services.md')}
- [Pricing](${absoluteUrl('/pricing.md')}): ${absoluteUrl('/pricing.md')}
- [FAQ](${absoluteUrl('/faq.md')}): ${absoluteUrl('/faq.md')}
- [Security](${absoluteUrl('/security.md')}): ${absoluteUrl('/security.md')}
- [Contact](${absoluteUrl('/contact.md')}): ${absoluteUrl('/contact.md')}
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
  [homeMarkdown(), companyMarkdown(), servicesMarkdown(), pricingMarkdown(), faqMarkdown(), securityMarkdown(), contactMarkdown()].join('\n\n---\n\n')

export const PUBLIC_PAGES = [
  { path: '/', title: `${BRAND.headline} | ${BRAND.name}`, description: BRAND.metaDescription },
  { path: '/services', title: `Services | ${BRAND.name}`, description: SERVICES.body },
  { path: '/audit', title: `Free Agentic Funnel Audit | ${BRAND.name}`, description: 'See your website the way AI sees it. Free technical AI-readiness check with a scored report across Discovery, Data Quality, and Actionability.' },
  { path: '/pricing', title: `Pricing | ${BRAND.name}`, description: 'Start with a free Agentic Funnel Audit. Launch an Agentic Funnel Sprint from $2,500.' },
  { path: '/framework', title: `Agentic Funnel Framework | ${BRAND.name}`, description: 'The Agentic Funnel build kit: starter template, llms.txt generator, Company Brain template, MCP scaffold, and launch checklist.' },
  { path: '/faq', title: `FAQ | ${BRAND.name}`, description: 'Questions about Agentic Funnels, AI-native websites, AEO, llms.txt, MCP, WebMCP, pricing, and timelines.' },
  { path: '/about', title: `About | ${BRAND.name}`, description: ABOUT.body },
  { path: '/contact', title: `Contact | ${BRAND.name}`, description: 'Start with an Agentic Funnel Audit.' },
  { path: '/agents', title: `Agent Access & MCP Tools | ${BRAND.name}`, description: 'Read-only MCP tools and experimental WebMCP access for AI Agentship.' },
]

export const markdownForPath = (path: string): string | undefined => {
  const normalized = path.replace(/\.md$/, '')
  if (normalized === '/' || normalized === '/index') return homeMarkdown()
  if (normalized === '/company' || normalized === '/about') return companyMarkdown()
  if (normalized === '/services') return servicesMarkdown()
  if (normalized === '/pricing') return pricingMarkdown()
  if (normalized === '/faq') return faqMarkdown()
  if (normalized === '/security') return securityMarkdown()
  if (normalized === '/contact') return contactMarkdown()
  if (normalized === '/agents') return agentsGuide()
  if (normalized === '/audit') return `# Free Agentic Funnel Audit\n\n${AUDIT_SECTION.body}\n\n- Input: ${AUDIT_SECTION.inputLabel}\n- ${AUDIT_SECTION.microcopy}\n- The score covers Discovery (40%), Data Quality (40%), and Actionability (20%, Advanced).\n- The score does not predict AI citations, rankings, traffic, leads, or revenue.\n\nRun it here: ${absoluteUrl('/audit')}\n`
  if (normalized === '/framework') return `# Agentic Funnel Framework\n\n${FRAMEWORK.body}\n\n${FRAMEWORK.price}\n\n${FRAMEWORK.includes.map((item) => '- ' + item).join('\n')}\n\n${FRAMEWORK.disclaimer}\n\nSource: ${absoluteUrl('/framework')}\n`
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
  },
  claims: { guarantees: false, note: 'AI Agentship does not guarantee AI citations, rankings, traffic, leads, revenue, or purchases.' },
})

export const navLinks = NAV_LINKS
