import { SITE_TITLE, SITE_DESCRIPTION, SITE_HEADLINE, SITE_SUBHEADLINE, SITE_CAPABILITIES, SITE_PACKAGES, SITE_FAQS, SITE_CTA_URL, SITE_PRO_URL, SITE_MAX_URL, SITE_CONSULTATION_URL, SITE_MAX_SUPPORT, SITE_TTV, SITE_GAP, SITE_SOLUTION, SITE_FOUNDER } from './site-content'
import { SITE_GUIDES, guideDates, relatedGuides } from './site-guides'

export const SITE_ORIGIN = 'https://www.aiagentship.com'
export const SITE_UPDATED = '2026-10-26'
export const absoluteUrl = (path = '/') => new URL(path, SITE_ORIGIN).href
export const SITE_SECTIONS = {
  home: { title: 'Home', path: '/' },
  operator: { title: 'Forward-Deployed Operator', path: '/#operator' },
  about: { title: 'About the founder', path: '/#about' },
  systems: { title: 'Research system architecture', path: '/#systems' },
  audience: { title: 'Firms that sell expertise', path: '/#audience' },
  departments: { title: 'Research use cases', path: '/#departments' },
  services: { title: 'Research workspace', path: '/#services' },
  workspaces: { title: 'Research OS workspace', path: '/#workspaces' },
  pricing: { title: 'Plans and support', path: '/#pricing' },
  process: { title: 'Implementation process', path: '/#process' },
  partnerships: { title: 'FDO partnerships', path: '/#partnerships' },
  faq: { title: 'Questions and answers', path: '/#faq' },
  contact: { title: 'Next steps', path: '/#contact' },
  guides: { title: 'Agentic research guides', path: '/guides' },
  agents: { title: 'Agent access and tools', path: '/agents' },
} as const
export type SectionKey = keyof typeof SITE_SECTIONS
export const SITE_ACTIONS = {
  workspace: { label: 'Get Free Agentic Research OS', url: SITE_CTA_URL, section: 'pricing', selector: '[data-package="lite"] a' },
  pro: { label: 'Get the FDO pro', url: SITE_PRO_URL, section: 'pricing', selector: '[data-package="pro"] a' },
  support: { label: 'Subscribe to AI implementation support', url: SITE_MAX_URL, section: 'pricing', selector: '[data-package="max"] a' },
  consultation: { label: 'Discuss Your Research System', url: SITE_CONSULTATION_URL, section: 'contact', selector: '#consulting-enquiry a' },
  implementation: { label: 'Discuss Custom Implementation', url: SITE_CONSULTATION_URL, section: 'contact', selector: '#pro-enquiry a' },
  partnership: { label: 'Discuss a Partnership', url: SITE_CONSULTATION_URL, section: 'partnerships', selector: '#partnerships a' },
} as const

export const publicPlans = SITE_PACKAGES.map((plan, index) => ({ ...plan, name: plan.title, id: ['workspace', 'pro', 'support'][index], currency: 'USD', amount: plan.price === 'Free' ? 0 : Number(plan.price.replace(/[^0-9.]/g, '')), payment: index === 2 ? 'monthly' : index === 1 ? 'one-time' : 'free' }))

export const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'Organization', '@id': absoluteUrl('/#organization'), name: 'AI Agentship', url: absoluteUrl(), logo: { '@type': 'ImageObject', url: absoluteUrl('/logo.png') }, description: SITE_DESCRIPTION, slogan: SITE_HEADLINE, knowsAbout: SITE_CAPABILITIES, sameAs: ['https://linkedin.com/company/aiagentship', 'https://github.com/aiagentship'], founder: { '@type': 'Person', name: SITE_FOUNDER.name, jobTitle: SITE_FOUNDER.role, url: absoluteUrl('/#about') } },
    { '@type': 'WebSite', '@id': absoluteUrl('/#website'), name: 'AI Agentship', url: absoluteUrl(), description: SITE_DESCRIPTION, publisher: { '@id': absoluteUrl('/#organization') }, inLanguage: 'en' },
    { '@type': 'WebPage', '@id': absoluteUrl('/#webpage'), url: absoluteUrl(), name: SITE_TITLE, description: SITE_DESCRIPTION, isPartOf: { '@id': absoluteUrl('/#website') }, about: { '@id': absoluteUrl('/#organization') }, dateModified: SITE_UPDATED },
    { '@type': 'Service', '@id': absoluteUrl('/#service'), name: 'Intelligent systems and Forward-Deployed Operator implementation', url: absoluteUrl('/#services'), serviceType: ['Agentic research systems', 'Reporting and decision-support systems', 'AI workflow implementation'], description: 'Forward-Deployed Operators build intelligent systems for expertise-led firms, grounding research, reporting, dashboards, and decision support in company knowledge, approved data and tools, and human review. Start with a measurable workflow and the first accepted result.', provider: { '@id': absoluteUrl('/#organization') }, areaServed: 'Worldwide' },
    { '@type': 'FAQPage', '@id': absoluteUrl('/#faq'), url: absoluteUrl('/#faq'), mainEntity: SITE_FAQS.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
    ...publicPlans.map(plan => ({ '@type': plan.id === 'support' ? 'Service' : 'Product', '@id': absoluteUrl('/#offer-' + plan.id), name: plan.title, description: plan.description, url: plan.url, ...(plan.id === 'support' ? { provider: { '@id': absoluteUrl('/#organization') } } : { brand: { '@type': 'Brand', name: 'AI Agentship' } }), offers: { '@type': 'Offer', url: plan.url, price: plan.amount, priceCurrency: 'USD', ...(plan.id === 'support' ? { priceSpecification: { '@type': 'UnitPriceSpecification', price: plan.amount, priceCurrency: 'USD', billingDuration: 'P1M' } } : {}), seller: { '@id': absoluteUrl('/#organization') } } })),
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

export const homeMarkdown = () => `# AI Agentship\n\n## ${SITE_HEADLINE}\n\n${SITE_SUBHEADLINE}\n\n## ${SITE_TTV.eyebrow}\n\n${SITE_TTV.headline}\n\n${SITE_TTV.introduction}\n\n${SITE_TTV.method}\n\n${SITE_TTV.measurement}\n\n${SITE_TTV.followThrough}\n\n## ${SITE_GAP.headline}\n\n${SITE_GAP.description}\n\n## ${SITE_SOLUTION.headline}\n\n${SITE_SOLUTION.description}\n\n## ${SITE_FOUNDER.name} - ${SITE_FOUNDER.role}\n\n${SITE_FOUNDER.thesis}\n\n${SITE_FOUNDER.thesisExplanation}\n\n## Plans and support\n${publicPlans.map(plan => `### ${plan.title} — ${plan.price} ${plan.cadence}\n${plan.description}\n${plan.features.map(feature => '- ' + feature).join('\n')}\nLink: ${plan.url}`).join('\n\n')}\n\n## Custom implementation\n${SITE_MAX_SUPPORT}\nContact: ${SITE_CONSULTATION_URL}\n\n## Questions and answers\n${SITE_FAQS.map(({ q, a }) => `### ${q}\n${a}`).join('\n\n')}\n\n## Practical guides\n${SITE_GUIDES.map(guide => `- [${guide.title}](${absoluteUrl('/guides/' + guide.slug)})`).join('\n')}\n\nSource: ${absoluteUrl()}\nUpdated: ${SITE_UPDATED}\n`
export const llmsSummary = () => `# AI Agentship\n\n> ${SITE_DESCRIPTION}\n\n## Agentic research systems\n${SITE_SUBHEADLINE}\n\n## Time-to-Value (TTV)\n${SITE_TTV.measurement}\n${SITE_TTV.followThrough}\n\n## Offers\n${publicPlans.map(plan => `- [${plan.title}](${plan.url}): ${plan.price} ${plan.cadence}. ${plan.description}`).join('\n')}\n\nAI Implementation Support is $500/month. Third-party software and AI usage are separate. Custom implementation is scoped separately.\n\n## Practical guides\n${SITE_GUIDES.map(guide => `- [${guide.title}](${absoluteUrl('/guides/' + guide.slug)}): ${guide.description}`).join('\n')}\n\n## Public resources\n- [Full public content](${absoluteUrl('/llms-full.txt')})\n- [Agent usage guide](${absoluteUrl('/agents.txt')})\n- [WebMCP tools](${absoluteUrl('/.well-known/mcp.json')})\n- [AI content index](${absoluteUrl('/ai-index.json')})\n- [Questions and answers](${absoluteUrl('/#faq')})\n- [Implementation and partnership consultation](${SITE_CONSULTATION_URL})\n\nPublished prices describe the website offers; confirm checkout terms before purchasing.\n`
export const llmsFull = () => [homeMarkdown(), ...SITE_GUIDES.map(guideMarkdown)].join('\n\n---\n\n')
export const agentsGuide = () => `# AI Agentship — agent access guide\n\n${SITE_DESCRIPTION}\n\n## Discover\n- Canonical website: ${absoluteUrl()}\n- Human-readable agent guide: ${absoluteUrl('/agents')}\n- Short summary: ${absoluteUrl('/llms.txt')}\n- Full public content: ${absoluteUrl('/llms-full.txt')}\n- Content index: ${absoluteUrl('/ai-index.json')}\n- Structured data: ${absoluteUrl('/schema.json')}\n- Tool manifest: ${absoluteUrl('/.well-known/mcp.json')}\n\n## WebMCP browser tools\nOpen an HTML page in a compatible browser or bridge. Tools are registered on document.modelContext; browser support is provided by the MCP-B runtime when needed. Discover tools with getTools() and call executeTool(descriptor, inputObject). This is browser-session tooling, not a remote HTTP MCP server.\n\n- get-site-overview: identity, capabilities, plans, and destinations.\n- get-plans: compare the free FDO community offer with Agentic Research OS access, $230 one-time Pro, and $500/month support.\n- get-faqs: retrieve public answers, optionally filtered by query.\n- search-site: search guides, FAQs, plans, and capabilities.\n- find-site-section: return a public section URL.\n- navigate-site: visibly navigate to a listed section or guide index.\n- get-next-step: return an approved workspace, Pro, support, consultation, implementation, or partnership URL.\n- activate-site-action: reveal and focus the matching human CTA; return its destination.\n- get-service-cards, reveal-free-fdo-workspace, show-organization-faq, reveal-implementation-support: public tools for service cards, the free community offer, FAQs, and paid implementation support.\n\n## Boundaries\nTools inspect public data or update page navigation. They do not complete purchases, subscribe, send messages, submit forms, or book appointments. Checkout and booking happen on Whop or Calendly. Confirm a consequential action with the user there. No credential, email address, or personal data is required by these tools.\n\n## Content for retrieval\nUse /index.md or /llms-full.txt for explicit markdown resources. Public HTML pages also support Accept: text/markdown. Machine-readable guides are informational aids, not authorization to change business systems.\n\nUpdated: ${SITE_UPDATED}\n`
export const PUBLIC_PAGES = [
  { path: '/', title: SITE_TITLE, description: SITE_DESCRIPTION },
  { path: '/guides', title: 'Agentic Research & FDO Guides | AI Agentship', description: 'Practical guides to intelligent systems for expertise-led firms: agentic research, Forward-Deployed Operators, approved sources, expert review, and measurable Time-to-Value.' },
  ...SITE_GUIDES.map(guide => ({ path: '/guides/' + guide.slug, title: guide.title + ' | AI Agentship', description: guide.description, modifiedAt: guideDates(guide).modified })),
  { path: '/agents', title: 'Agent Access & WebMCP Tools | AI Agentship', description: 'Access AI Agentship offers and practical guides to intelligent systems, agentic research, and Forward-Deployed Operator implementation.' },
]
export const markdownForPath = (path: string): string | undefined => {
  if (path === '/' || path === '/index.md') return homeMarkdown()
  if (path === '/agents') return agentsGuide()
  if (path === '/guides') return `# Agentic research and FDO guides\n\n${SITE_GUIDES.map(guide => `## [${guide.title}](${absoluteUrl('/guides/' + guide.slug)})\n${guide.answer}`).join('\n\n')}`
  const slug = path.startsWith('/guides/') ? path.slice('/guides/'.length).replace(/\.md$/, '') : ''
  const guide = SITE_GUIDES.find(item => item.slug === slug)
  return guide ? guideMarkdown(guide) : undefined
}
export const aiIndex = () => ({ name: 'AI Agentship', version: '1.0', updated: SITE_UPDATED, canonical: absoluteUrl(), pages: PUBLIC_PAGES.map(page => ({ ...page, url: absoluteUrl(page.path), content: markdownForPath(page.path), language: 'en' })), resources: { agents: absoluteUrl('/agents.txt'), summary: absoluteUrl('/llms.txt'), full: absoluteUrl('/llms-full.txt'), tools: absoluteUrl('/.well-known/mcp.json') } })
