import { SITE_TITLE, SITE_DESCRIPTION, SITE_HEADLINE, SITE_SUBHEADLINE, SITE_CAPABILITIES, SITE_PACKAGES, SITE_FAQS, SITE_CTA_URL, SITE_PRO_URL, SITE_MAX_URL, SITE_CONSULTATION_URL, SITE_MAX_SUPPORT, SITE_OPERATOR_COPY, SITE_PROCESS_COPY, SITE_MEASURES, SITE_GAP, SITE_SOLUTION, SITE_FOUNDER, SITE_DEPARTMENTS, SITE_RESEARCH_EXAMPLES } from './site-content'
import { SITE_GUIDES, guideDates, relatedGuides } from './site-guides'

export const SITE_ORIGIN = 'https://www.aiagentship.com'
export const SITE_UPDATED = '2026-11-03'
export const absoluteUrl = (path = '/') => new URL(path, SITE_ORIGIN).href
export const SITE_SECTIONS = {
  home: { title: 'Home', path: '/' },
  operator: { title: 'Forward-Deployed Operator', path: '/#operator' },
  about: { title: 'About', path: '/about' },
  systems: { title: 'Research Intelligence', path: '/#research-intelligence' },
  audience: { title: 'Use Cases', path: '/#use-cases' },
  departments: { title: 'Business Research Systems', path: '/research-systems#departments' },
  services: { title: 'Research workflows', path: '/#use-cases' },
  workspaces: { title: 'Research Intelligence Starter', path: '/#pricing' },
  pricing: { title: 'Pricing', path: '/#pricing' },
  process: { title: 'How It Works', path: '/#how-it-works' },
  trust: { title: 'Trust & Governance', path: '/#trust-governance' },
  partnerships: { title: 'Partnerships', path: '/#contact' },
  faq: { title: 'Questions and answers', path: '/#faq' },
  contact: { title: 'Next steps', path: '/#contact' },
  guides: { title: 'Agentic research guides', path: '/guides' },
  agents: { title: 'Agent access and tools', path: '/agents' },
} as const
export type SectionKey = keyof typeof SITE_SECTIONS
export const SITE_ACTIONS = {
  workspace: { label: 'Get the Research Intelligence Starter', url: SITE_CTA_URL, section: 'pricing', selector: '#pricing a' },
  pro: { label: 'Get the Research Intelligence Starter', url: SITE_PRO_URL, section: 'pricing', selector: '#pricing a' },
  support: { label: 'Discuss a Managed Research Intelligence System', url: SITE_MAX_URL, section: 'pricing', selector: '#pricing a' },
  consultation: { label: 'Discuss a Managed Research Intelligence System', url: SITE_CONSULTATION_URL, section: 'contact', selector: '#contact a' },
  implementation: { label: 'Book a free 20-minute Research Workflow Audit', url: SITE_CONSULTATION_URL, section: 'pricing', selector: '#audit-enquiry a' },
  partnership: { label: 'Discuss a Partnership', url: SITE_CONSULTATION_URL, section: 'contact', selector: '#contact a' },
} as const

export const publicPlans = SITE_PACKAGES.map(plan => ({ ...plan, name: plan.title, id: plan.name === 'Managed' ? 'managed' : 'starter', currency: 'USD', amount: Number(plan.price.replace(/[^0-9.]/g, '')), payment: plan.name === 'Managed' ? 'monthly' : 'one-time' }))
const formatPriceAndCadence = (plan: typeof publicPlans[number]) => `${plan.price}${plan.cadence.startsWith('/') ? '' : plan.cadence ? ' ' : ''}${plan.cadence}`

export const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'Organization', '@id': absoluteUrl('/#organization'), name: 'AI Agentship', url: absoluteUrl(), logo: { '@type': 'ImageObject', url: absoluteUrl('/logo.png') }, description: SITE_DESCRIPTION, slogan: SITE_HEADLINE, knowsAbout: SITE_CAPABILITIES, sameAs: ['https://linkedin.com/company/aiagentship', 'https://github.com/aiagentship'], founder: { '@type': 'Person', name: SITE_FOUNDER.name, jobTitle: SITE_FOUNDER.role, url: absoluteUrl('/about') } },
    { '@type': 'WebSite', '@id': absoluteUrl('/#website'), name: 'AI Agentship', url: absoluteUrl(), description: SITE_DESCRIPTION, publisher: { '@id': absoluteUrl('/#organization') }, inLanguage: 'en' },
    { '@type': 'WebPage', '@id': absoluteUrl('/#webpage'), url: absoluteUrl(), name: SITE_TITLE, description: SITE_DESCRIPTION, isPartOf: { '@id': absoluteUrl('/#website') }, about: { '@id': absoluteUrl('/#organization') }, dateModified: SITE_UPDATED },
    { '@type': 'Service', '@id': absoluteUrl('/#service'), name: 'Research intelligence systems for business teams', url: absoluteUrl('/'), serviceType: ['Research intelligence systems', ...SITE_CAPABILITIES], description: 'AIAgentship builds the AI-agent research layer behind sales, delivery, and strategy work, turning accounts, markets, competitors, and signals into expert-reviewed intelligence.', provider: { '@id': absoluteUrl('/#organization') }, areaServed: 'Worldwide' },
    { '@type': 'FAQPage', '@id': absoluteUrl('/#faq'), url: absoluteUrl('/#faq'), mainEntity: SITE_FAQS.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
    ...publicPlans.map(plan => ({ '@type': plan.id === 'managed' ? 'Service' : 'Product', '@id': absoluteUrl('/#offer-' + plan.id), name: plan.title, description: plan.description, url: plan.url, ...(plan.id === 'managed' ? { provider: { '@id': absoluteUrl('/#organization') } } : { brand: { '@type': 'Brand', name: 'AI Agentship' } }), offers: { '@type': 'Offer', url: plan.url, price: plan.amount, priceCurrency: 'USD', ...(plan.id === 'managed' ? { priceSpecification: { '@type': 'UnitPriceSpecification', price: plan.amount, priceCurrency: 'USD', billingDuration: 'P1M' } } : {}), seller: { '@id': absoluteUrl('/#organization') } } })),
  ],
}
export const serializeJsonLd = (value: unknown) => JSON.stringify(value).replace(/</g, '\\u003c')
export const guideMarkdown = (guide: typeof SITE_GUIDES[number]) => [
  '# ' + guide.title,
  guide.answer,
  ...guide.sections.map(section => ['## ' + section.title, ...section.paragraphs].join('\n\n')),
  '## Implementation checklist\n' + guide.checklist.map(item => '- ' + item).join('\n'),
  ...(guide.sources?.length ? ['## Sources and further reading\n' + guide.sources.map(source => '- [' + source.title + '](' + source.url + ')').join('\n')] : []),
  '## Keep learning\n' + relatedGuides(guide).map(item => '- [' + item.title + '](' + absoluteUrl('/guides/' + item.slug) + ')').join('\n'),
  'Source: ' + absoluteUrl('/guides/' + guide.slug),
  'Published: ' + guideDates(guide).published + '\nUpdated: ' + guideDates(guide).modified,
  'Explore plans: ' + absoluteUrl('/#pricing'),
].join('\n\n') + '\n'

export const homeMarkdown = () => `# AI Agentship

## ${SITE_HEADLINE}

${SITE_SUBHEADLINE}

Built for agencies, consultancies, recruitment firms, and GTM teams that need evidence-backed research—not another AI demo.

## Research should not start from zero every time

Before: teams research accounts, clients, candidates, and markets manually; information is scattered across tabs, documents, spreadsheets, CRM notes, and people’s heads; outputs vary and context disappears. AI drafts can be difficult to trust.

After: teams use an approved research method and source map; agents run repeatable workflows; structured briefs include evidence links; named experts review and approve outputs; reusable evidence strengthens future work.

## Start with account intelligence

We turn a target-account list into sourced, expert-reviewed account briefs for outreach preparation, discovery calls, proposals, and ABM. Briefs cover account relevance, likely priorities, timing signals, risks, gaps, contradictions, and a recommended conversation angle. AIAgentship does not send outreach or run campaigns.

## Other intelligence workflows
- Signal Intelligence: relevant account and market signals become alerts and updated briefs.
- Competitive Intelligence: competitor and market changes become decision-ready briefs.
- Market and Client Research: repeatable research supports proposals, client strategy, market entry, and advisory work.

## How it works
1. Define a recurring research question and the decision it supports.
2. Map permitted sources, data boundaries, and evidence standards.
3. Configure agents to collect, enrich, compare, and structure research and flag gaps.
4. Have the named expert review and accept the brief before use.
5. Operate the workflow, monitor quality, maintain sources, and improve it.

## Trust and governance
Approved sources; evidence links; confidence levels and assumptions; visible contradictions and gaps; named expert review; an audit-ready research trail; human approval before use; and clear data boundaries and access controls.

## Pricing
${publicPlans.map(plan => `### ${plan.title}: ${formatPriceAndCadence(plan)}\n${plan.description}\n${plan.features.map(feature => '- ' + feature).join('\n')}\nLink: ${plan.url}`).join('\n\n')}

### Free 20-minute Research Workflow Audit
A qualification call to discuss one recurring research workflow and whether a managed system is a fit. No paid audit deliverable is included. Book: ${SITE_CONSULTATION_URL}

## Questions and answers
${SITE_FAQS.map(({ q, a }) => `### ${q}\n${a}`).join('\n\n')}

## Practical guides
${SITE_GUIDES.map(guide => `- [${guide.title}](${absoluteUrl('/guides/' + guide.slug)})`).join('\n')}

Source: ${absoluteUrl()}
Updated: ${SITE_UPDATED}
`
export const llmsSummary = () => `# AI Agentship

> ${SITE_DESCRIPTION}

## AI business research systems
${SITE_SUBHEADLINE}

A Forward-Deployed Operator works with your team to define a research question, map approved sources, configure focused agent tasks, set review standards, test the workflow, and document it for reuse.

## Illustrative workflow catalog
${SITE_DEPARTMENTS.map(item => `- **${item.name}:** ${item.question} Example output: ${item.output}. Named reviewer: ${item.reviewer}.`).join('\n')}

Examples describe possible workflows with sample data, not deployed systems or client results.

## Offers
${publicPlans.map(plan => `- [${plan.title}](${plan.url}): ${formatPriceAndCadence(plan)}. ${plan.description}`).join('\n')}

Free 20-minute Research Workflow Audit: qualification call only. Book: ${SITE_CONSULTATION_URL}

## Practical guides
${SITE_GUIDES.map(guide => `- [${guide.title}](${absoluteUrl('/guides/' + guide.slug)}): ${guide.description}`).join('\n')}

## Public resources
- [Business Research Systems catalog](${absoluteUrl('/research-systems')})
- [Full public content](${absoluteUrl('/llms-full.txt')})
- [Agent usage guide](${absoluteUrl('/agents.txt')})
- [WebMCP tools](${absoluteUrl('/.well-known/mcp.json')})
- [AI content index](${absoluteUrl('/ai-index.json')})
- [Questions and answers](${absoluteUrl('/#faq')})
- [Managed Research System consultation](${SITE_CONSULTATION_URL})

Published prices describe website offers. Confirm checkout terms before purchasing.
`
export const researchSystemsMarkdown = () => `# Business Research Systems\n\nIllustrative workflows with sample data, not client case studies or deployed systems. Each workflow needs approved inputs, a defined method, and a named reviewer.\n\n${SITE_DEPARTMENTS.map(item => `## ${item.name}\nBusiness area: ${item.group}\nResearch question: ${item.question}\nInputs to approve: ${item.inputs}\nIllustrative outputs: ${item.output}\nNamed reviewer: ${item.reviewer}`).join('\n\n')}\n\nSource: ${absoluteUrl('/research-systems')}\nUpdated: ${SITE_UPDATED}\n`
export const llmsFull = () => [homeMarkdown(), researchSystemsMarkdown(), ...SITE_GUIDES.map(guideMarkdown)].join('\n\n---\n\n')
export const agentsGuide = () => `# AI Agentship: agent access guide\n\n${SITE_DESCRIPTION}\n\n## Discover\n- Canonical website: ${absoluteUrl()}\n- Human-readable agent guide: ${absoluteUrl('/agents')}\n- Short summary: ${absoluteUrl('/llms.txt')}\n- Full public content: ${absoluteUrl('/llms-full.txt')}\n- Content index: ${absoluteUrl('/ai-index.json')}\n- Structured data: ${absoluteUrl('/schema.json')}\n- Tool manifest: ${absoluteUrl('/.well-known/mcp.json')}\n\n## WebMCP browser tools\nOpen an HTML page in a compatible browser or bridge. Tools are registered on document.modelContext; browser support is provided by the MCP-B runtime when needed. Discover tools with getTools() and call executeTool(descriptor, inputObject). This is browser-session tooling, not a remote HTTP MCP server.\n\n- get-site-overview: identity, capabilities, plans, and destinations.\n- get-plans: compare the $349 one-time Research Intelligence Starter and Managed Research Intelligence System from $2,500/month.\n- get-faqs: retrieve public research system and implementation answers, optionally filtered by query.\n- search-site: search guides, FAQs, plans, and capabilities.\n- find-site-section: return a public section URL.\n- navigate-site: visibly navigate to a listed section or guide index.\n- get-next-step: return an approved Starter, managed system, free qualification call, or partnership destination.\n- activate-site-action: reveal and focus the matching human CTA; return its destination.\n- get-service-cards, reveal-free-fdo-workspace, show-organization-faq, reveal-implementation-support: public tools for service cards, the Research Intelligence Starter, FAQs, and managed system consultation.\n\n## Boundaries\nTools inspect public data or update page navigation. They do not complete purchases, subscribe, send messages, submit forms, or book appointments. Checkout and booking happen on Whop or Calendly. Confirm a consequential action with the user there. No credential, email address, or personal data is required by these tools.\n\n## Content for retrieval\nUse /index.md or /llms-full.txt for explicit markdown resources. Public HTML pages also support Accept: text/markdown. Machine-readable guides are informational aids, not authorization to change business systems.\n\nUpdated: ${SITE_UPDATED}\n`
export const PUBLIC_PAGES = [
  { path: '/', title: SITE_TITLE, description: SITE_DESCRIPTION },
  { path: '/about', title: 'About AI Agentship | Research Intelligence Systems', description: 'Meet the operator-led team building governed research intelligence systems for business research teams.' },
  { path: '/research-systems', title: 'Business Research Workflows for Agencies | AI Agentship', description: 'AI business research systems for agencies, consultancies, and recruitment firms: account, buyer, competitor, market, client, proposal, campaign, partner, and talent research.' },
  { path: '/guides', title: 'AI Business Research Guides | AI Agentship', description: 'Practical guides to building business research workflows with approved sources, traceable evidence, agent tasks, and expert review.' },
  ...SITE_GUIDES.map(guide => ({ path: '/guides/' + guide.slug, title: guide.title + ' | AI Agentship', description: guide.description, modifiedAt: guideDates(guide).modified })),
  { path: '/agents', title: 'Agent Access & WebMCP Tools | AI Agentship', description: 'Access AI Agentship offers and practical guides to agentic research systems, approved sources, and operator implementation.' },
]
export const markdownForPath = (path: string): string | undefined => {
  if (path === '/' || path === '/index.md') return homeMarkdown()
  if (path === '/research-systems' || path === '/research-systems.md') return researchSystemsMarkdown()
  if (path === '/agents') return agentsGuide()
  if (path === '/about') return `# About AI Agentship\n\nResearch intelligence systems for business research teams. A Forward-Deployed Operator works with your team to define research questions, map approved sources, configure agent tasks, establish review standards, test workflows, and document them for repeat use.\n\nFounder: ${SITE_FOUNDER.name}, ${SITE_FOUNDER.role}.\n`
  if (path === '/guides') return `# Agentic research and operator guides\n\n${SITE_GUIDES.map(guide => `## [${guide.title}](${absoluteUrl('/guides/' + guide.slug)})\n${guide.answer}`).join('\n\n')}`
  const slug = path.startsWith('/guides/') ? path.slice('/guides/'.length).replace(/\.md$/, '') : ''
  const guide = SITE_GUIDES.find(item => item.slug === slug)
  return guide ? guideMarkdown(guide) : undefined
}
export const aiIndex = () => ({ name: 'AI Agentship', version: '1.0', updated: SITE_UPDATED, canonical: absoluteUrl(), pages: PUBLIC_PAGES.map(page => ({ ...page, url: absoluteUrl(page.path), content: markdownForPath(page.path), language: 'en' })), resources: { agents: absoluteUrl('/agents.txt'), summary: absoluteUrl('/llms.txt'), full: absoluteUrl('/llms-full.txt'), tools: absoluteUrl('/.well-known/mcp.json') } })
