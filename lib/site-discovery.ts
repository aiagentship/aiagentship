import { SITE_TITLE, SITE_DESCRIPTION, SITE_HEADLINE, SITE_SUBHEADLINE, SITE_CAPABILITIES, SITE_PACKAGES, SITE_FAQS, SITE_CTA_URL, SITE_PRO_URL, SITE_MAX_URL, SITE_CONSULTATION_URL, SITE_AUDIT_URL, SITE_MAX_SUPPORT, SITE_OPERATOR_COPY, SITE_PROCESS_COPY, SITE_MEASURES, SITE_GAP, SITE_SOLUTION, SITE_FOUNDER, SITE_DEPARTMENTS, SITE_RESEARCH_EXAMPLES } from './site-content'
import { SITE_GUIDES, guideDates, relatedGuides } from './site-guides'

export const SITE_ORIGIN = 'https://www.aiagentship.com'
export const SITE_UPDATED = '2026-11-02'
export const absoluteUrl = (path = '/') => new URL(path, SITE_ORIGIN).href
export const SITE_SECTIONS = {
  home: { title: 'Home', path: '/' },
  operator: { title: 'Forward-Deployed Operator', path: '/#operator' },
  about: { title: 'About the founder', path: '/#about' },
  systems: { title: 'Business research system architecture', path: '/#systems' },
  audience: { title: 'Firms that sell expertise', path: '/#audience' },
  departments: { title: 'Business Research Systems', path: '/research-systems#departments' },
  services: { title: 'Research workspace', path: '/#services' },
  workspaces: { title: 'Research workspace', path: '/#workspaces' },
  pricing: { title: 'Research systems', path: '/#pricing' },
  process: { title: 'Implementation process', path: '/#process' },
  partnerships: { title: 'Delivery partnerships', path: '/#partnerships' },
  faq: { title: 'Questions and answers', path: '/#faq' },
  contact: { title: 'Next steps', path: '/#contact' },
  guides: { title: 'Agentic research guides', path: '/guides' },
  agents: { title: 'Agent access and tools', path: '/agents' },
} as const
export type SectionKey = keyof typeof SITE_SECTIONS
export const SITE_ACTIONS = {
  workspace: { label: 'Get Research System Starter', url: SITE_CTA_URL, section: 'pricing', selector: '[data-package="starter"] a' },
  pro: { label: 'Get Research System Builder', url: SITE_PRO_URL, section: 'pricing', selector: '[data-package="builder"] a' },
  support: { label: 'Discuss a Managed Research System', url: SITE_MAX_URL, section: 'pricing', selector: '[data-package="managed"] a' },
  consultation: { label: 'Discuss a Managed Research System', url: SITE_CONSULTATION_URL, section: 'contact', selector: '#managed-enquiry a' },
  implementation: { label: 'Book a Research Workflow Audit', url: SITE_AUDIT_URL, section: 'contact', selector: '#audit-enquiry a' },
  partnership: { label: 'Discuss a Partnership', url: SITE_CONSULTATION_URL, section: 'partnerships', selector: '#partnerships a' },
} as const

export const publicPlans = SITE_PACKAGES.map((plan, index) => ({ ...plan, name: plan.title, id: ['starter', 'builder', 'managed'][index], currency: 'USD', amount: plan.price === 'Free' ? 0 : Number(plan.price.replace(/[^0-9.]/g, '')), payment: index === 2 ? 'monthly' : index === 1 ? 'one-time' : 'free' }))
const formatPriceAndCadence = (plan: typeof publicPlans[number]) => `${plan.price}${plan.cadence.startsWith('/') ? '' : plan.cadence ? ' ' : ''}${plan.cadence}`

export const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'Organization', '@id': absoluteUrl('/#organization'), name: 'AI Agentship', url: absoluteUrl(), logo: { '@type': 'ImageObject', url: absoluteUrl('/logo.png') }, description: SITE_DESCRIPTION, slogan: SITE_HEADLINE, knowsAbout: SITE_CAPABILITIES, sameAs: ['https://linkedin.com/company/aiagentship', 'https://github.com/aiagentship'], founder: { '@type': 'Person', name: SITE_FOUNDER.name, jobTitle: SITE_FOUNDER.role, url: absoluteUrl('/#about') } },
    { '@type': 'WebSite', '@id': absoluteUrl('/#website'), name: 'AI Agentship', url: absoluteUrl(), description: SITE_DESCRIPTION, publisher: { '@id': absoluteUrl('/#organization') }, inLanguage: 'en' },
    { '@type': 'WebPage', '@id': absoluteUrl('/#webpage'), url: absoluteUrl(), name: SITE_TITLE, description: SITE_DESCRIPTION, isPartOf: { '@id': absoluteUrl('/#website') }, about: { '@id': absoluteUrl('/#organization') }, dateModified: SITE_UPDATED },
    { '@type': 'Service', '@id': absoluteUrl('/#service'), name: 'AI business research systems', url: absoluteUrl('/#systems'), serviceType: ['Business research systems', ...SITE_CAPABILITIES], description: 'AI Agentship works with agencies, consultancies, and recruitment firms to build repeatable research workflows from approved sources, documented methods, focused agent tasks, evidence records, and expert review.', provider: { '@id': absoluteUrl('/#organization') }, areaServed: 'Worldwide' },
    { '@type': 'Service', '@id': absoluteUrl('/#research-workflow-audit'), name: 'Research Workflow Audit', description: 'A tailored diagnostic for one recurring business research workflow, with current-state mapping, source and access review, agent task breakdown, acceptance criteria, implementation recommendation, and a 60-minute walkthrough.', url: SITE_AUDIT_URL, provider: { '@id': absoluteUrl('/#organization') }, offers: { '@type': 'Offer', url: SITE_AUDIT_URL, price: 1250, priceCurrency: 'USD', seller: { '@id': absoluteUrl('/#organization') } } },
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

## Make recurring business research reusable.

${SITE_FOUNDER.thesis}

Expert research depends on knowing which questions matter, where to look, how to assess evidence, and what conclusions the evidence supports. Too often, that knowledge stays with individuals while each assignment repeats the preparation.

Agentic research systems bring those methods into recurring work. Agents gather and structure evidence, compare sources, surface contradictions, and prepare drafts. Experts set the standards, challenge findings, and approve conclusions.

Each completed assignment can leave behind more than a report: reusable evidence, documented methods, and corrections that inform the next investigation. Sources need freshness checks. Changes to methods and agent instructions need testing.

At AI Agentship, a Forward-Deployed Operator builds and maintains this capability with your team. We connect the sources, methods, agents, and reviewers the work depends on.

${SITE_FOUNDER.thesisExplanation}

## ${SITE_OPERATOR_COPY.eyebrow}

${SITE_OPERATOR_COPY.headline}

${SITE_OPERATOR_COPY.introduction}

### ${SITE_OPERATOR_COPY.roleQuestion}

${SITE_OPERATOR_COPY.roleAnswer}

## ${SITE_GAP.headline}

${SITE_GAP.description}

## ${SITE_SOLUTION.headline}

${SITE_SOLUTION.description}

## Start with the research your team repeats
Illustrative workflows, not client case studies.
${SITE_RESEARCH_EXAMPLES.map(example => `### ${example.title} (${example.audience})\nRecurring question: ${example.question}\nProduces: ${example.output}`).join('\n\n')}

Explore Business Research Systems: ${absoluteUrl('/research-systems')}

## Process
${SITE_PROCESS_COPY}
${SITE_MEASURES.map(([title, description]) => `- **${title}:** ${description}`).join('\n')}
Better research capability can support better decisions and more efficient delivery. Financial impact must be observed or clearly identified as an estimate. Accepted research, saved time, and higher output volume do not guarantee profit.

## Business research, governed around your data requirements
Research workflows are configured around your approved business sources and access requirements. Source permissions, data handling, model providers, retention, and tool access are agreed during scoping.

## ${SITE_FOUNDER.name}: ${SITE_FOUNDER.role}
The founder works with organizations to connect their research methods, knowledge, and trusted sources to agent tasks and expert review.

## Plans and support
${publicPlans.map(plan => `### ${plan.title}: ${formatPriceAndCadence(plan)}\n${plan.description}\n${plan.features.map(feature => '- ' + feature).join('\n')}\nLink: ${plan.url}`).join('\n\n')}

## Managed Research System
${SITE_MAX_SUPPORT}
Discuss: ${SITE_CONSULTATION_URL}

## Research Workflow Audit
A tailored diagnostic for one recurring research workflow, including a 60-minute walkthrough. $1,250 one-time. If you begin a Managed Research System within 30 days, credit the audit fee toward the first month.
Book: ${SITE_AUDIT_URL}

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

Research Workflow Audit: $1,250 one-time, with a 60-minute walkthrough. Book: ${SITE_AUDIT_URL}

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
export const agentsGuide = () => `# AI Agentship: agent access guide\n\n${SITE_DESCRIPTION}\n\n## Discover\n- Canonical website: ${absoluteUrl()}\n- Human-readable agent guide: ${absoluteUrl('/agents')}\n- Short summary: ${absoluteUrl('/llms.txt')}\n- Full public content: ${absoluteUrl('/llms-full.txt')}\n- Content index: ${absoluteUrl('/ai-index.json')}\n- Structured data: ${absoluteUrl('/schema.json')}\n- Tool manifest: ${absoluteUrl('/.well-known/mcp.json')}\n\n## WebMCP browser tools\nOpen an HTML page in a compatible browser or bridge. Tools are registered on document.modelContext; browser support is provided by the MCP-B runtime when needed. Discover tools with getTools() and call executeTool(descriptor, inputObject). This is browser-session tooling, not a remote HTTP MCP server.\n\n- get-site-overview: identity, capabilities, plans, and destinations.\n- get-plans: compare free Research System Starter, $349 one-time Research System Builder, and $2,500/month Managed Research System.\n- get-faqs: retrieve public research system and implementation answers, optionally filtered by query.\n- search-site: search guides, FAQs, plans, and capabilities.\n- find-site-section: return a public section URL.\n- navigate-site: visibly navigate to a listed section or guide index.\n- get-next-step: return an approved Starter, Builder, managed system, audit, or partnership destination.\n- activate-site-action: reveal and focus the matching human CTA; return its destination.\n- get-service-cards, reveal-free-fdo-workspace, show-organization-faq, reveal-implementation-support: public tools for service cards, the free Research System Starter offer, FAQs, and paid implementation support.\n\n## Boundaries\nTools inspect public data or update page navigation. They do not complete purchases, subscribe, send messages, submit forms, or book appointments. Checkout and booking happen on Whop or Calendly. Confirm a consequential action with the user there. No credential, email address, or personal data is required by these tools.\n\n## Content for retrieval\nUse /index.md or /llms-full.txt for explicit markdown resources. Public HTML pages also support Accept: text/markdown. Machine-readable guides are informational aids, not authorization to change business systems.\n\nUpdated: ${SITE_UPDATED}\n`
export const PUBLIC_PAGES = [
  { path: '/', title: SITE_TITLE, description: SITE_DESCRIPTION },
  { path: '/research-systems', title: 'Business Research Workflows for Agencies | AI Agentship', description: 'AI business research systems for agencies, consultancies, and recruitment firms: account, buyer, competitor, market, client, proposal, campaign, partner, and talent research.' },
  { path: '/guides', title: 'AI Business Research Guides | AI Agentship', description: 'Practical guides to building business research workflows with approved sources, traceable evidence, agent tasks, and expert review.' },
  ...SITE_GUIDES.map(guide => ({ path: '/guides/' + guide.slug, title: guide.title + ' | AI Agentship', description: guide.description, modifiedAt: guideDates(guide).modified })),
  { path: '/agents', title: 'Agent Access & WebMCP Tools | AI Agentship', description: 'Access AI Agentship offers and practical guides to agentic research systems, approved sources, and operator implementation.' },
]
export const markdownForPath = (path: string): string | undefined => {
  if (path === '/' || path === '/index.md') return homeMarkdown()
  if (path === '/research-systems' || path === '/research-systems.md') return researchSystemsMarkdown()
  if (path === '/agents') return agentsGuide()
  if (path === '/guides') return `# Agentic research and operator guides\n\n${SITE_GUIDES.map(guide => `## [${guide.title}](${absoluteUrl('/guides/' + guide.slug)})\n${guide.answer}`).join('\n\n')}`
  const slug = path.startsWith('/guides/') ? path.slice('/guides/'.length).replace(/\.md$/, '') : ''
  const guide = SITE_GUIDES.find(item => item.slug === slug)
  return guide ? guideMarkdown(guide) : undefined
}
export const aiIndex = () => ({ name: 'AI Agentship', version: '1.0', updated: SITE_UPDATED, canonical: absoluteUrl(), pages: PUBLIC_PAGES.map(page => ({ ...page, url: absoluteUrl(page.path), content: markdownForPath(page.path), language: 'en' })), resources: { agents: absoluteUrl('/agents.txt'), summary: absoluteUrl('/llms.txt'), full: absoluteUrl('/llms-full.txt'), tools: absoluteUrl('/.well-known/mcp.json') } })
