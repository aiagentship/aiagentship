// AI Agentship, single source of truth for site copy and offers.
// Feeds: website pages, llms.txt + markdown layer, MCP/WebMCP tools, Ask AI, audit tool.

export const SITE_ORIGIN = 'https://www.aiagentship.com'
export const SITE_UPDATED = '2026-02-14'
export const absoluteUrl = (path = '/') => new URL(path, SITE_ORIGIN).href

export const BRAND = {
  name: 'AI Agentship',
  founderRole: 'Founder',
  headline: 'Turn your scattered company knowledge into a working AI agent team.',
  headlineVariations: [
    'Turn your scattered company knowledge into a working AI agent team.',
    'Build the company brain your agents need to work.',
    'AI-native company brains and agent workforces for service businesses.',
  ],
  subheadline:
    'Enter your website URL. In 2 minutes, an AI agent maps your missing company context, designs your starter AI agent team, and shows you which workflow to automate first.',
  corePromise: 'Build the company brain your agents need to work.',
  heroEyebrow: 'AI-Native Organizations',
  fddNote:
    'Forward-Deployed Operators are independent practitioners who embed with client teams to set up systems inside the client environment.',
  proofLine:
    'Built for B2B consulting, agencies, and professional services firms (5-50 people) ready to run on a company brain and an agent workforce.',
  metaDescription:
    'AI Agentship builds AI-native company brains and agent workforces for small B2B service businesses. Start with a free AI-Native Org Audit and get a plan for the knowledge layer and agents your business needs.',
  category: 'AI consulting',
  positioningNote:
    'AI Agentship builds AI-native company brains and agent workforces for small B2B service businesses: a structured, maintained knowledge layer of the company (services, past work, processes, voice, pricing) plus agents doing real jobs with it. Start with the free AI-Native Org Audit.',
} as const
export const CATEGORY_LANGUAGE = [
  'AI-native organization',
  'company brain',
  'agent workforce',
  'AI-native audit',
  'B2B consulting',
  'professional services',
] as const

// The three audiences every Agentic Funnel serves.
export const THREE_AUDIENCES = [
  {
    id: 'humans',
    label: 'Human decision-makers',
    layer: 'Layer 1 Ãƒâ€šÃ‚Â· Human web',
    summary: 'High-converting, clean, fast visual design.',
    detail:
      'Premium visual design, clear positioning, and conversion paths that make your value obvious to the people who sign the contract.',
  },
  {
    id: 'assistants',
    label: 'AI assistants',
    layer: 'Layer 2 Ãƒâ€šÃ‚Â· AI context',
    summary: 'Clear semantic structure and machine-readable context.',
    detail:
      'llms.txt, structured pages, semantic HTML, schema markup, and markdown-friendly resources that help AI systems understand your company correctly.',
  },
  {
    id: 'agents',
    label: 'Agentic workflows',
    layer: 'Layer 3 Ãƒâ€šÃ‚Â· Agent tools',
    summary: 'Optional tool access for compatible agents.',
    detail:
      'Server-side or client-side MCP gateways and optional WebMCP tools that let compatible coding assistants and agents retrieve approved information and complete limited pre-authorized actions.',
  },
] as const

// The one booking link used by every "Book a call" button on the site.
export const BOOKING_URL = 'https://calendly.com/chat-aiagentship/30min'
// Agent Workforce Kit (paid, $350) on Whop.
export const WORKFORCE_KIT_URL = 'https://whop.com/ai-agentship-com/agent-workforce-kit/'
// AI-Native Org Build (paid, $2,500 one time) on Whop.
export const ORG_BUILD_URL = 'https://whop.com/ai-agentship-com/ai-native-org-build/'
export const CTAS = {
  primary: { label: 'Get my AI-Native Org Audit', url: '/ai-native-org-audit' },
  secondary: { label: 'See the AI Agentship Demo', url: '/#demo' },
  auditRun: { label: 'Run free audit', url: '/audit' },
  sprint: { label: 'Get an Agent-Ready Build', url: '/services#agent-ready-build' },
  booking: { label: 'Book a call', url: BOOKING_URL },
  kit: { label: 'Get the Agent Workforce Kit ($350)', url: WORKFORCE_KIT_URL },
} as const


// ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ HOMEPAGE SECTIONS ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬

export const PROBLEM = {
  eyebrow: 'The problem',
  h2: 'Your best knowledge is scattered. AI gives generic answers.',
  body:
    'Your services, past work, processes, pricing, and voice live in decks, PDFs, and people heads. So AI tools answer generically, agents cannot act, and every new hire relearns from scratch.',
  pains: [
    'AI assistants describe your firm generically or get your services wrong.',
    'Your best thinking is buried in PDFs, decks and old blog posts.',
    'Your positioning changes depending on who summarizes it.',
    'Your site looks credible but is hard for machines to read.',
  ],
} as const
export const SOLUTION = {
  eyebrow: 'The solution',
  h2: 'Build a company brain. Run an agent workforce on it.',
  body:
    'AI Agentship builds the AI-Native Org Build: a structured, maintained knowledge layer of your company (services, past work, processes, voice, pricing) plus an agent doing one real job with it. Organize it once so agents can work from it.',
  pillars: [
    {
      title: 'Company Brain',
      summary: 'A structured, maintained knowledge layer of your business: services, past work, processes, voice, pricing.',
      icon: 'context',
    },
    {
      title: 'Agent workforce',
      summary: 'Agents doing real jobs with the brain: research, proposals, follow-up, reporting, with human review.',
      icon: 'agent',
    },
    {
      title: 'Human in control',
      summary: 'Every sensitive action requires explicit human approval. Agents propose; you decide.',
      icon: 'design',
    },
  ],
} as const
export const BEFORE_AFTER = {
  h2: 'From static marketing site to Agentic Funnel.',
  before: [
    'AI assistants guess what your company does',
    'Developers dig through scattered documentation',
    'Your positioning changes depending on who summarizes it',
    'Your site looks modern but is hard for machines to interpret',
    'Your best content is buried in PDFs, Notion pages, or old blog posts',
    'Agents cannot safely understand your product, pricing, or purchase path',
  ],
  after: [
    'AI assistants receive clear, structured company context',
    'Developers can find docs, integrations, pricing, and security information quickly',
    'Your positioning is consistent across human and AI channels',
    'Your site is prepared for agent-based discovery',
    'Compatible agents can access approved tools and context',
    'Humans remain in control of high-risk actions',
  ],
} as const

export const SPRINT_DELIVERABLES = {
  h2: "What's included in an Agent-Ready Website Build.",
  items: [
    'Agent-Ready Website Audit of your current website',
    'Conversion-focused website redesign or new landing page',
    'Messaging, positioning, and conversion copy rewrite',
    'Clean information architecture and machine-readable service pages',
    'llms.txt and machine-readable site map',
    'Structured FAQ, pricing, docs, security, and integration pages',
    'Schema markup and semantic HTML improvements',
    'Company Brain content pack: company overview, product facts, use cases, objections, integrations, and FAQs',
    'Agent-friendly documentation and tracking set up',
    'Server-side MCP endpoint exposing approved docs, pricing, and case studies (read-only, permission-scoped)',
    'WebMCP active action layer: client-side tools that let agents check availability, submit intake, and initiate authorized bookings',
    'Human-in-the-loop approval gates on every sensitive action',
    '30-day post-launch AI visibility review',
  ],
  webmcpNote:
    'WebMCP is a standard deliverable of the build and an agentic web standard. It runs in compatible browsers and core functionality never depends on it, so the site works fully without it.',
} as const

// What the two premium offers deliver.
export const FUNNEL_DELIVERABLES = [
  'Agent-assisted lead qualification on inbound traffic',
  'Research-enriched outreach workflows',
  'Intake workflow with structured qualification',
  'Booking routed to your calendar',
  'Follow-up sequences with approved copy',
  'Human review and approval gates on every sensitive action',
] as const

export const MANAGED_DELIVERABLES = [
  'Website + Agentic Funnel operating together',
  'Recurring agent workflows run and monitored',
  'Reporting on what the system did and what it learned',
  'Continuous iteration on copy, structure, and qualification logic',
  'Governance: approval gates, data boundaries, and audit trails',
] as const

export const AUDIENCES = {
  h2: 'Built for firms that sell expertise.',
  cards: [
    {
      title: 'B2B consulting firms',
      body: 'Make your services, frameworks, and outcomes clear to buyers and AI assistants. Stop being summarized as "a consulting firm."',
    },
    {
      title: 'Professional services firms',
      body: 'Turn expertise, case studies, and credibility into a structured web presence AI systems can quote accurately.',
    },
    {
      title: 'Agencies',
      body: 'Present services, pricing, and proof in a way AI assistants can recommend without hedging.',
    },
  ],
} as const
export const PROCESS = {
  h2: 'From audit to agent-ready website launch.',
  steps: [
    {
      n: 1,
      title: 'Agent-Ready Website Audit',
      body: 'We review how clearly your current site explains your company to humans, AI assistants, developers, and agents.',
    },
    {
      n: 2,
      title: 'Messaging and architecture',
      body: 'We define your positioning, key pages, content structure, and the questions your site must answer.',
    },
    {
      n: 3,
      title: 'Design and build',
      body: 'We design and build a premium, conversion-focused website, Next.js, Framer, or your stack, optimized for clarity, speed, and conversion.',
    },
    {
      n: 4,
      title: 'Add AI-native layers',
      body: 'We implement llms.txt, structured content, schema markup, markdown-friendly pages, and optional MCP/WebMCP access.',
    },
    {
      n: 5,
      title: 'Launch and review',
      body: 'We test the site with AI assistants, review accuracy, and provide a 30-day post-launch visibility check.',
    },
  ],
} as const

export const DEMO = {
  h2: 'AI Agentship is the demo.',
  body:
    'This website is built as an AI-native, agent-ready example of the system we sell. Explore the live design, structured content, llms.txt, MCP tools, and optional WebMCP features.',
  features: [
    {
      n: 1,
      title: 'Premium human-facing website',
      body: 'The redesigned AI Agentship homepage, service pages, pricing, FAQ, and contact flow.',
    },
    {
      n: 2,
      title: 'AI-readable company context',
      body: 'Published llms.txt, company.md, services.md, pricing.md, faq.md, security.md, and contact.md.',
    },
    {
      n: 3,
      title: 'Ask AI about AI Agentship',
      body: 'An on-site assistant trained only on approved public AI Agentship content, with cited answers and an out-of-scope guard.',
    },
    {
      n: 4,
      title: 'MCP tool layer',
      body: 'Safe, read-only tools for company overview, services, pricing, FAQs, contact options, and audit availability.',
    },
    {
      n: 5,
      title: 'WebMCP demo',
      body: 'An WebMCP agentic web standard layer for compatible browser agents, with graceful degradation and no dependency in core flows.',
    },
    {
      n: 6,
      title: 'Human-in-the-loop demo',
      body: 'Sensitive and transactional actions require explicit human approval, with visibility into what the agent accessed.',
    },
  ],
  askAiQuestions: [
    'What does AI Agentship do?',
    'Who is AI Agentship for?',
    'What is the AI-Native Org Audit?',
    'What is included in the AI-Native Org Build?',
    'How much does AI Agentship cost?',
    'Does AI Agentship guarantee AI citations?',
    'What is the difference between MCP and WebMCP?',
  ],
  askAiDisclaimer:
    "Answers are generated from AI Agentship's public website content and may contain errors.",
  markdownFiles: [
    '/llms.txt',
    '/company.md',
    '/services.md',
    '/pricing.md',
    '/faq.md',
    '/security.md',
    '/contact.md',
  ],
  mcpTools: [
    'get_company_overview',
    'get_services',
    'get_pricing',
    'get_faq_answer',
    'get_contact_options',
    'check_audit_availability',
  ],
  webmcpTools: [
    'get_company_overview',
    'get_service_details',
    'get_pricing',
    'get_faq_answer',
    'start_audit_request',
  ],
} as const

export const AUDIT_SECTION = {
  eyebrow: 'Free Agent-Ready Website Audit',
  h2: 'See your website the way AI sees it.',
  body:
    'Run a free technical AI-readiness check. Find out whether AI assistants, developers, and agents can discover, understand, and act on your website.',
  inputLabel: 'Enter your website URL',
  placeholder: 'yourcompany.com',
  button: 'Run free audit',
  microcopy: 'Free score in about 30 seconds. Add your name and email to unlock the full report and fix list.',
  heroMicrocopy: 'Free AI-readiness score in about 30 seconds. The full report unlocks with your name and email.',
} as const

export const OFFERS: Offer[] = [
  {
    id: 'audit',
    name: 'Agent-Ready Website Audit',
    price: 'Free online score',
    pricingLogic: 'Free Ãƒâ€šÃ‚Â· results in ~30 seconds',
    bestFor: 'Companies unsure where to start',
    purpose:
      'Find out whether your website works for humans, AI assistants, developers, and agents, and exactly what to fix first.',
    includes: [
      'Agent-readiness score across Discovery, Data Quality, and Actionability',
      'Structured-data and content gap analysis',
      'Crawl and AI-crawler access issues (GPTBot, ClaudeBot, Google-Extended, PerplexityBot)',
      'Schema and FAQ coverage review',
      'Entity clarity: can AI systems understand who you are?',
      'Conversion blocker review',
      'Prioritized fix list with copy-ready code examples, full report unlocked with name and email',
    ],
    cta: CTAS.auditRun.label,
    ctaUrl: CTAS.auditRun.url,
  },
  {
    id: 'org-audit',
    name: 'AI-Native Org Audit',
    price: 'Free',
    pricingLogic: 'Free Ãƒâ€šÃ‚Â· plan delivered by email',
    bestFor: 'Firms that want a plan for a company brain and an agent workforce',
    purpose:
      'Enter your website and get a plan for the company brain and agent workforce your business needs, and where to start. We email you the blueprint.',
    includes: [
      'Readiness scores across knowledge, workflows, tools, team and governance',
      'Workflow map with automation potential and estimated hours saved',
      'Company Brain map: seven collections, what exists and what only you can supply',
      'A designed agent team with owners, review gates and build order',
      'A 30/60/90 start-here roadmap',
    ],
    cta: CTAS.primary.label,
    ctaUrl: CTAS.primary.url,
  },
  {
    id: 'org-build',
    name: 'AI-Native Org Foundation Build',
    price: '$2,500 one time',
    pricingLogic: 'One-time fee - 14 days',
    bestFor: 'B2B consulting and professional services firms',
    purpose:
      'Your company brain plus your first production operator agent, wired directly into your existing tools, owned 100% by your team. Delivered in 14 days with full team handoff, or we keep working until your first agent runs.',
    includes: [
      'Version-controlled Company Brain (Markdown repo) in your own GitHub, Notion, or Claude Code workspace',
      '1 Production Operator Agent (live and wired) with executable skill.md files and MCP/API tool connectors',
      'Human-in-the-loop approval gates with Slack/email review checkpoints and audit logs',
      '5-Agent expansion roadmap with tool dependencies and build order',
      '90-minute team handoff and maintenance SOP',
      '100% owned infrastructure, zero monthly lock-in',
    ],
    cta: CTAS.booking.label,
    ctaUrl: CTAS.booking.url,
    external: true,
  },
  {
    id: 'org-build-full',
    name: 'AI-Native Org Full Build',
    price: 'From $10,000',
    pricingLogic: 'Scoped project - multi-week',
    bestFor: 'Established firms wanting a full multi-agent workspace',
    purpose:
      'Full Multi-Agent workspace plus custom MCP/CRM integrations, built for you. A complete company brain and agent team across your whole operation, with custom integrations into your tools.',
    includes: [
      'Everything in the Foundation Build',
      'Full Multi-Agent workspace across your operation',
      'Custom MCP/CRM integrations',
      'Multi-agent expansion and FinOps optimization',
      'Dedicated forward-deployed operator support',
    ],
    cta: CTAS.booking.label,
    ctaUrl: CTAS.booking.url,
    external: true,
  },
  {
    id: 'kit',
    name: 'Agent Workforce Kit',
    price: '$350 one time',
    pricingLogic: 'One-time purchase on Whop',
    bestFor: 'Teams that want to build their own agent workforce',
    purpose:
      'The prompts and templates behind an agent team, ready to adapt. Buy on Whop and run it yourself.',
    includes: [
      'Prompts and templates for an agent team',
      'Ready to adapt to your company',
    ],
    cta: 'Get the Agent Workforce Kit ($350)',
    ctaUrl: WORKFORCE_KIT_URL,
    external: true,
  },
  {
    id: 'build',
    name: 'Agent-Ready Website Build or Retrofit',
    price: 'From $2,500',
    pricingLogic: 'Project fee - 1 week',
    bestFor: 'B2B consulting and professional services firms',
    purpose:
      'A conversion-focused site, messaging, schema, llms.txt and the Company Brain content pack. Delivered in 1 week.',
    includes: [
      'Conversion-focused design (new build or retrofit of your existing site)',
      'Structured content and schema across key pages',
      'Clean information architecture',
      'Machine-readable service pages',
      'Agent-friendly docs, FAQs, and tracking set up',
      'Messaging and positioning rewrite',
      'llms.txt, Company Brain content pack, and markdown resource hub',
      'MCP/WebMCP is an optional add-on',
      '30-day post-launch AI visibility review',
    ],
    cta: CTAS.booking.label,
    ctaUrl: CTAS.booking.url,
    external: true,
  },
  {
    id: 'full-build',
    name: 'Full Agentic Funnel Build',
    price: '$15,000-25,000',
    pricingLogic: 'Project fee Ãƒâ€šÃ‚Â· multi-page',
    bestFor: 'Multi-page sites needing depth and agent integration',
    purpose:
      'The complete build: a multi-page agent-ready website with the Company Brain pack and MCP integration, scoped end to end.',
    includes: [
      'Everything in the Agent-Ready Website Build',
      'Multi-page site architecture and conversion paths',
      'Company Brain pack: product facts, use cases, objections, integrations, FAQs',
      'Server-side MCP endpoint wired to approved business data',
      'Content migration and messaging workshop',
      '30-day post-launch review plus 60-day check-in',
    ],
    cta: CTAS.booking.label,
    ctaUrl: CTAS.booking.url,
    external: true,
  },
  {
    id: 'funnel',
    name: 'Agentic Funnel',
    price: 'From $5,000 setup',
    pricingLogic: 'Setup fee + $3,000-7,500/mo retainer',
    bestFor: 'Firms with a repeatable sales or research workflow',
    purpose:
      'An agent-assisted demand system: qualification, research-enriched outreach, intake, booking, and follow-up, with humans approving every sensitive action.',
    includes: [
      'Agent-assisted lead qualification',
      'Research-enriched outreach',
      'Intake workflow',
      'Booking automation routed to your calendar',
      'Follow-up sequences',
      'Human review and approval on every sensitive step',
    ],
    cta: CTAS.booking.label,
    ctaUrl: CTAS.booking.url,
    external: true,
  },
  {
    id: 'managed',
    name: 'Managed Agentic Growth System',
    price: 'From $7,500/mo',
    pricingLogic: 'Premium monthly retainer',
    bestFor: 'Established firms wanting ongoing outcomes',
    purpose:
      'Website + funnel + recurring agent workflows run as one system, with reporting, iteration, and governance included.',
    includes: [
      'Website + Agentic Funnel operating together',
      'Recurring agent workflow execution and monitoring',
      'Reporting and analysis',
      'Continuous iteration',
      'Governance: approval gates, data boundaries, and audit trails',
    ],
    cta: CTAS.booking.label,
    ctaUrl: CTAS.booking.url,
    external: true,
  },

] as const

export type Offer = {
  id: 'audit' | 'org-audit' | 'org-build' | 'org-build-full' | 'kit' | 'build' | 'full-build' | 'funnel' | 'managed'
  name: string
  price: string
  pricingLogic: string
  bestFor: string
  purpose: string
  includes: string[]
  cta: string
  ctaUrl: string
  external?: boolean
}

// Kept as an alias so existing consumers (markdown layer, MCP tools) stay simple.
export const ORG_AUDIT_SECTION = {
  eyebrow: 'Free AI-Native Org Audit',
  h2: 'See what your AI-native organization would look like.',
  body: 'Enter your website. We read your public pages and send you a plan for the company brain and agent workforce your business needs, and where to start.',
  inputLabel: 'Enter your website URL',
  placeholder: 'yourcompany.com',
  button: 'Get my AI-Native Org Audit',
  heroMicrocopy: 'Live AI Agent Audit · Free · Blueprint ready in ~2 minutes (no call required).',
  microcopy: 'Free. We email you the results. No account needed.',
} as const

export const PRICING = {
  h2: 'Start with a free audit. Build the Org Build in about two weeks.',
  plans: OFFERS.filter((offer) => offer.id === 'org-build' || offer.id === 'kit').map((offer) => ({
    id: offer.id,
    name: offer.name,
    price: offer.price,
    purpose: offer.purpose,
    includes: [...offer.includes],
    cta: offer.cta,
    ctaUrl: offer.ctaUrl,
    bestFor: offer.bestFor,
    pricingLogic: offer.pricingLogic,
    external: offer.external ?? false,
  })),
  footnote:
    'Free Agent-Ready Audit. See how AI assistants read your site and what to fix first. The AI-Native Org Build is $2,500 one time, delivered in about two weeks. Prefer to build it yourself? Get the Agent Workforce Kit ($350).',
} as const

export const FAQS = [
  {
    q: 'What do I get from the AI-Native Org Audit?',
    a: 'A plan for your company brain and agent workforce: the knowledge AI agents would need about your business, 5-8 recommended agents with their jobs and review steps, and a clear start-here recommendation. Delivered by email.',
  },
  {
    q: 'Is it free?',
    a: 'Yes. The AI-Native Org Audit is free. We email you the results. No account needed.',
  },
  {
    q: 'What do you read from my site?',
    a: 'We read your public pages (such as homepage, services, about, pricing, case studies, blog, careers and team pages) and run a few public web searches about your company. We store role titles and counts, not personal details about individuals. We never access anything behind a login.',
  },
  {
    q: 'Do you guarantee results?',
    a: 'Delivered in 14 days with full team handoff, or we keep working until your first agent runs.',
  },
  {
    q: 'How long does the build take?',
    a: 'The AI-Native Org Build is delivered in about two weeks, including a training session and an update process.',
  },
] as const

export const FINAL_CTA = {
  h2: 'Make your business easy for humans to buy from and AI agents to understand.',
  subheadline:
    "Start with an Agent-Ready Audit. We'll show you where your site is unclear, what to fix, and how to prepare it for AI-assisted buyers and agents.",
} as const

// ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ NAVIGATION ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬

export const NAV_LINKS = [
  { label: 'Services', url: '/services' },
  { label: 'Org Audit', url: '/ai-native-org-audit' },
  { label: 'Pricing', url: '/pricing' },
  { label: 'About', url: '/about' },
] as const

// ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ TRUST & GUARDRAILS (claims discipline) ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬

export const GUARDRAILS = {
  neverClaim: [
    'Guaranteed AI citations',
    'Guaranteed AI search traffic',
    'Guaranteed leads, meetings, revenue, or purchases',
    'SEO rankings',
    'Universal agent compatibility',
    'Security or compliance certifications unless already true',
  ],
  webmcpNote:
    'WebMCP is an agentic web standard deliverable. It runs in compatible browsers, and core site functionality never depends on it.',
  hitlNote:
    'Humans stay in control of high-risk actions. Sensitive or transactional actions require explicit human approval, authentication, and scoped permissions.',
} as const

// ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ SERVICES PAGE CONTENT ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬

export const SERVICES = {
  h2: 'What we build',
  body: 'The AI-Native Org Build, done for you, and the Agent Workforce Kit, for teams that want to build it themselves.',
  items: [
    {
      slug: 'ai-native-org-build',
      title: 'AI-Native Org Foundation Build',
      price: '$2,500 one time',
      summary: 'Your company brain plus your first production operator agent, wired directly into your existing tools, owned 100% by your team.',
      body: 'Version-controlled Company Brain (Markdown repo): we extract, clean, and structure your services, pricing rules, case studies, SOPs, and brand voice into a modular knowledge repository inside your own GitHub, Notion, or Claude Code workspace. 1 Production Operator Agent (live and wired): we build, test, and deploy your highest-ROI workflow (automated RFP/proposal drafting, B2B lead enrichment, or client onboarding) with executable skill.md files and MCP/API tool connectors. Human-in-the-loop approval gates: every agent action has explicit authority boundaries, Slack/email review checkpoints, and audit logs. 5-Agent expansion roadmap: a prioritized architecture blueprint mapping your next 4 operational agents, tool dependencies, and build order. 90-minute team handoff and maintenance SOP: live operator training plus a repeatable update workflow. 100% owned infrastructure, zero monthly lock-in. Optional Forward-Deployed Ops Retainer available post-launch.',
      cta: CTAS.booking.label,
      ctaUrl: CTAS.booking.url,
      external: true,
    },
    {
      slug: 'agent-workforce-kit',
      title: 'Agent Workforce Kit',
      price: '$350 one time',
      summary: 'The prompts and templates behind an agent team, ready to adapt.',
      body: 'Buy on Whop and run it yourself: prompts and templates for an agent team, ready to adapt to your company.',
      cta: 'Get the Agent Workforce Kit ($350)',
      ctaUrl: WORKFORCE_KIT_URL,
      external: true,
    },
  ],
} as const
export const ABOUT = {
  h2: 'Agent-ready websites and Agentic Funnels, shipped properly.',
  body:
    'AI Agentship is built around one idea: your website now has three audiences, human buyers, AI assistants, and autonomous agents, and most sites are only designed for one of them. We build for all three, without turning your brand into a robot-themed gimmick. Audit first, build the agent-ready website, then run an Agentic Funnel when you have a repeatable workflow. ' +
    BRAND.fddNote,
  principles: [
    {
      title: 'Premium first',
      body: 'Human conversion design is the foundation. Machine-readable layers enhance a great site; they never replace one.',
    },
    {
      title: 'Structure over tricks',
      body: 'We win through clarity: clean semantics, honest positioning, and content that answers real buyer questions.',
    },
    {
      title: 'No false guarantees',
      body: 'We do not promise AI citations, rankings, or revenue. We promise a system that is easier for humans to buy from and for machines to understand.',
    },
    {
      title: 'Humans stay in control',
      body: 'Agent workflows are scoped, and every sensitive action, outreach, booking, records, requires explicit human approval.',
    },
    {
      title: 'Hands-on delivery',
      body: 'We work inside your workflow with your data and constraints, not specifications thrown over a wall.',
    },
  ],
} as const

// ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ CONTACT ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬

export const CONTACT = {
  h2: 'Book a call, or start with the audit.',
  body:
    'Book a free 30-minute call to scope the AI-Native Org Build, or tell us about your website and what you are trying to improve, and we will reply with next steps.',
  fields: [
    { name: 'name', label: 'Name', type: 'text', required: true },
    { name: 'email', label: 'Work email', type: 'email', required: true },
    { name: 'website', label: 'Company website', type: 'url', required: true },
    {
      name: 'goal',
      label: 'What are you trying to improve?',
      type: 'textarea',
      required: false,
    },
  ],
} as const

// ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ FRAMEWORK TEMPLATE (Part 4) ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬

export const FRAMEWORK = {
  eyebrow: 'Agentic Funnel Framework',
  h2: 'The build kit behind every Agentic Funnel we ship.',
  body:
    'A one-time template kit for freelance developers, web designers, agency operators, technical founders, and AI-native service businesses who want to ship Agentic Funnels themselves. It is the exact system we use internally, packaged so you can run it without us.',
  price: '$349',
  disclaimer:
    'The template is a build system and checklist. It is not a guaranteed way to get AI traffic, citations, or agent purchases.',
  highlights: [
    {
      title: 'WebMCP, ready to drop in',
      body:
        'A progressive-enhancement snippet that registers read-only tools via navigator.modelContext, so compatible browser agents (ChatGPT desktop, Chrome 149+ origin trial) can discover and call them on your live page. Runs client-side, no backend required.',
    },
    {
      title: 'Server-side MCP scaffold',
      body:
        'A read-only MCP server scaffold (JSON-RPC 2.0) exposing get_services, get_pricing, get_faq_answer, check_audit_availability, and get_company_overview, with permission scopes and a kill switch.',
    },
    {
      title: 'llms.txt generator and checklist',
      body:
        'A curated markdown index of your canonical pages with one-line descriptions, plus the maintenance checklist that keeps it from going stale.',
    },
    {
      title: 'Company Brain content pack',
      body:
        'The approved source of truth about your company, written once and reused across humans, assistants, and agents: overview, product facts, use cases, objections, integrations, FAQs.',
    },
    {
      title: 'Markdown resource hub',
      body:
        'Markdown mirrors of your key pages so AI fetchers get facts instead of a JavaScript shell, with content negotiation (Accept: text/markdown).',
    },
    {
      title: 'Schema and semantic HTML templates',
      body:
        'FAQPage, Service, Organization, and Article JSON-LD templates plus semantic page shells that pass the agent-ready checks.',
    },
    {
      title: 'Human-in-the-loop action pattern',
      body:
        'The approval-gate pattern for sensitive actions: agents propose, humans approve. Payments, emails, and record changes never complete without explicit authenticated approval.',
    },
    {
      title: 'Agent-ready audit checklist',
      body:
        'The full checklist behind our free audit (Discovery, Data Quality, Actionability), so you can self-audit before and after launch.',
    },
  ],
  includes: [
    'Framer or Next.js starter template with premium landing-page layout',
    'llms.txt generator and checklist',
    'Company Brain content template',
    'Markdown resource hub structure',
    'MCP tool scaffold (read-only)',
    'WebMCP progressive-enhancement snippet',
    'AI-readiness audit checklist',
    'FAQ, docs, pricing, and integration page templates',
    'Human-in-the-loop action pattern',
    'Launch checklist',
  ],
  audience: [
    'Freelance developers',
    'Web designers',
    'Agency operators',
    'Technical founders',
    'AI-native service businesses',
  ],
} as const

// ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ COMPANY BRAIN (approved knowledge base for Ask AI + MCP) ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬

export type KnowledgeEntry = {
  id: string
  question: string
  answer: string
  source: string // path of the approved page this answer cites
  keywords: string[]
}

export const KNOWLEDGE_BASE: KnowledgeEntry[] = [
  {
    id: 'what-we-do',
    question: 'What does AI Agentship do?',
    answer:
      'AI Agentship builds AI-native organizations for service firms: a company brain (a structured, maintained knowledge layer of your company) and an agent workforce that works from it. Start with the free AI-Native Org Audit, or the free Agent-Ready Website Audit to see how AI reads your site. The paid offer is the AI-Native Org Build: $2,500 one time, delivered in about two weeks, with optional monthly support after delivery.',
    source: '/company.md',
    keywords: ['what', 'does', 'ai', 'agentship', 'do', 'about', 'company', 'who', 'we', 'offer', 'build'],
  },
  {
    id: 'who-for',
    question: 'Who is AI Agentship for?',
    answer:
      'AI startups, developer-tool companies, API companies, AI consulting firms, professional service firms, technical B2B SaaS companies, high-ticket B2B product and service companies, and premium e-commerce brands with complex, configurable, or high-value products.',
    source: '/services.md',
    keywords: ['who', 'for', 'audience', 'customer', 'client', 'startup', 'saas', 'ecommerce', 'b2b'],
  },
  {
    id: 'agentic-funnel',
    question: 'What is an Agentic Funnel?',
    answer:
      'An Agentic Funnel is a demand system designed for the agentic era: an agent-ready website converts human buyers while agents assist lead qualification, research-enriched outreach, intake, booking, and follow-up, with humans approving every sensitive action.',
    source: '/services.md',
    keywords: ['agentic', 'funnel', 'what', 'is', 'definition', 'mean'],
  },
  {
    id: 'build-includes',
    question: 'What is included in the AI-Native Org Build?',
    answer:
      'The AI-Native Org Build organizes your company knowledge once (services, past work, processes, voice, pricing), includes a designed agent team with owners, review gates and build order, a training session, and an update process. It is $2,500 one time, delivered in about two weeks, with optional monthly support after delivery.',
    source: '/pricing.md',
    keywords: ['included', 'brain', 'deliverables', 'get', 'what', 'package', 'scope'],
  },
  {
    id: 'pricing',
    question: 'How much does AI Agentship cost?',
    answer:
      'The AI-Native Org Audit and the Agent-Ready Website Audit are both free. The AI-Native Org Build is $2,500 one time, delivered in about two weeks, with optional monthly support after delivery. Book a call at https://calendly.com/chat-aiagentship/30min to scope any engagement.',
    source: '/pricing.md',
    keywords: ['cost', 'price', 'pricing', 'much', 'how', 'expensive', 'budget', 'fee', 'rate', 'retainer', 'thousand'],
  },
  {
    id: 'no-guarantees',
    question: 'Does AI Agentship guarantee AI citations?',
    answer:
      'No. AI Agentship does not guarantee AI citations, rankings, traffic, leads, revenue, or purchases. What we commit to is the work itself: premium design, structured context, and optional tool access that make your business easier for humans to buy from and for machines to understand.',
    source: '/faq.md',
    keywords: ['guarantee', 'citations', 'traffic', 'leads', 'rankings', 'revenue', 'roi', 'results'],
  },
  {
    id: 'mcp-vs-webmcp',
    question: 'What is the difference between MCP and WebMCP?',
    answer:
      'MCP (Model Context Protocol) is a protocol that lets AI models connect to external tools and data, typically through a server-side endpoint. WebMCP is an experimental browser standard that lets a website expose structured tools to compatible browser agents. WebMCP is optional and best used where an agent genuinely needs to complete a task on the site.',
    source: '/faq.md',
    keywords: ['mcp', 'webmcp', 'difference', 'between', 'vs', 'protocol', 'tool', 'agent'],
  },
  {
    id: 'aeo',
    question: 'What is Agent-First Optimization (AEO)?',
    answer:
      'AEO means optimizing a website for AI discovery, comprehension, and action. It does not replace SEO: SEO optimizes for search engines, while AI-native design also optimizes for AI comprehension, developer evaluation, and agent interaction.',
    source: '/faq.md',
    keywords: ['aeo', 'agent-first', 'optimization', 'what', 'is', 'geo', 'generative'],
  },
  {
    id: 'llms-txt',
    question: 'What is llms.txt?',
    answer:
      'llms.txt is a markdown file, published at /llms.txt, that helps AI systems discover and understand the important pages on a website. AI Agentship generates and maintains it as part of every Agent-Ready Website Build.',
    source: '/faq.md',
    keywords: ['llms', 'txt', 'llms.txt', 'file', 'markdown', 'what', 'is'],
  },
  {
    id: 'agents-buy',
    question: 'Can agents buy from my website?',
    answer:
      'Agents may be able to retrieve information or complete limited actions, but high-risk actions such as payments require explicit human approval, authentication, and scoped permissions. AI Agentship designs human-in-the-loop rules so humans stay in control of sensitive steps.',
    source: '/security.md',
    keywords: ['buy', 'purchase', 'payment', 'agent', 'commerce', 'checkout', 'transaction'],
  },
  {
    id: 'existing-site',
    question: 'Can you work with my existing website?',
    answer:
      'Yes. We can retrofit an existing website or build a new one, depending on the platform and scope. The free Agent-Ready Website Audit is the fastest way to find out which path fits.',
    source: '/contact.md',
    keywords: ['existing', 'current', 'website', 'redesign', 'rebuild', 'improve', 'platform', 'framer'],
  },
  {
    id: 'timeline',
    question: 'How long does a project take?',
    answer:
      'Timeline depends on scope, content readiness, and integrations. A single landing-page build is typically the fastest path to launch; multi-site retrofits and MCP integrations take longer. Agentic Funnel setup typically runs over the first retainer month.',
    source: '/faq.md',
    keywords: ['long', 'timeline', 'time', 'how', 'duration', 'weeks', 'deliver', 'when'],
  },
  {
    id: 'after-launch',
    question: 'What happens after launch?',
    answer:
      'After launch, we review how AI assistants comprehend your site, monitor issues, and recommend improvements. Every Agent-Ready Website Build includes a 30-day post-launch AI visibility review; managed systems include continuous reporting and iteration.',
    source: '/faq.md',
    keywords: ['after', 'launch', 'post', 'support', 'review', 'monitor', 'maintenance'],
  },
  {
    id: 'contact',
    question: 'How do I get started?',
    answer:
      'Start with the free AI-Native Org Audit at aiagentship.com/ai-native-org-audit, or the free Agent-Ready Website Audit at aiagentship.com/audit. Book a call at https://calendly.com/chat-aiagentship/30min to scope the AI-Native Org Build, or use the contact page.',
    source: '/contact.md',
    keywords: ['start', 'get', 'started', 'contact', 'book', 'call', 'hire', 'talk', 'reach'],
  },
  {
    id: 'fdo',
    question: 'What is a Forward-Deployed Operator?',
    answer: BRAND.fddNote,
    source: '/faq.md',
    keywords: ['forward', 'deployed', 'designer', 'fdd', 'embedded', 'independent', 'practitioner'],
  },
  {
    id: 'security',
    question: 'How does AI Agentship handle agent safety?',
    answer:
      'Agent-facing tools are read-only by default. Sensitive or transactional actions require explicit human approval, show what data the agent accessed, and never complete payment, send email, or modify records without authenticated approval. AI Agentship does not claim security or compliance certifications unless already true.',
    source: '/security.md',
    keywords: ['security', 'safe', 'safety', 'permission', 'human', 'loop', 'approval', 'risk', 'trust'],
  },
  {
    id: 'audit-unlock',
    question: 'What do I get after the free audit?',
    answer:
      'The free audit returns an AI-readiness score and category breakdown for Discovery, Data Quality, and Actionability. Add your name and email to unlock the full check-by-check report, every finding with copy-ready fix code, the prioritized fix list, and tips for your site, plus an emailed copy and shareable report link.',
    source: '/services.md',
    keywords: ['audit', 'report', 'unlock', 'full', 'after', 'results', 'score', 'fix', 'tips', 'email'],
  },
  {
    id: 'book-call',
    question: 'How do I book a call?',
    answer:
      'Book a free 30-minute call at https://calendly.com/chat-aiagentship/30min. We review your audit results, confirm which engagement fits, and send a written scope with pricing.',
    source: '/contact.md',
    keywords: ['book', 'call', 'strategy', 'meeting', 'calendly', 'calendar', 'schedule', 'talk', 'consultation'],
  },
  {
    id: 'industries',
    question: 'Which industries does AI Agentship work with?',
    answer:
      'AI startups, developer-tool and API companies, AI consultancies, agencies, professional service firms, technical B2B teams, and premium B2B and e-commerce brands, particularly firms with complex products and high-value decisions where being understood correctly matters.',
    source: '/services.md',
    keywords: ['industries', 'sector', 'vertical', 'niche', 'agency', 'agencies', 'consulting', 'professional', 'ecommerce', 'saas'],
  },
  {
    id: 'guides',
    question: 'Are there guides about AEO and agent-ready websites?',
    answer:
      'Yes. The free Guides library at aiagentship.com/guides covers agent-ready website checklists, AEO vs SEO, llms.txt, AI crawlers and robots.txt, schema markup for AI discovery, MCP for websites, agentic commerce, and website pricing, each with an answer-first summary and practical steps.',
    source: '/faq.md',
    keywords: ['guides', 'articles', 'blog', 'library', 'learn', 'read', 'aeo', 'checklist', 'documentation'],
  },
  {
    id: 'delete-audit',
    question: 'Can I delete my audit data?',
    answer:
      'Yes. Email us with the domain, or call DELETE /api/audit/yourdomain.com, and the stored audit data for that domain is removed.',
    source: '/security.md',
    keywords: ['delete', 'remove', 'privacy', 'data', 'stored', 'gdpr', 'erase', 'audit'],
  },
  {
    id: 'how-ai-finds',
    question: 'How do AI assistants find and understand my website?',
    answer:
      'AI systems discover pages through the crawlers allowed in robots.txt (GPTBot, ClaudeBot, Google-Extended, PerplexityBot), sitemaps, and linked resources such as llms.txt. They understand pages through titles, headings, schema markup, clear copy, and consistent facts, pricing, docs, and FAQs that are easy to find. The free audit checks each of these.',
    source: '/faq.md',
    keywords: ['find', 'discover', 'crawl', 'crawlers', 'assistant', 'assistants', 'understand', 'chatgpt', 'perplexity', 'index'],
  },
] as const

export const ASK_AI_DISCLAIMER = DEMO.askAiDisclaimer

// Helper: answer a question from the approved knowledge base only.
export function answerFromKnowledgeBase(question: string): {
  answered: boolean
  entry?: (typeof KNOWLEDGE_BASE)[number]
  score: number
} {
  const q = question.toLowerCase().replace(/[^a-z0-9\s.]/g, ' ')
  const words = q.split(/\s+/).filter((word) => word.length >= 4)
  let best: { entry: (typeof KNOWLEDGE_BASE)[number]; score: number; matched: number } | null = null
  for (const entry of KNOWLEDGE_BASE) {
    const haystack = (entry.question + ' ' + entry.keywords.join(' ')).toLowerCase()
    let score = 0
    let matched = 0
    for (const word of words) {
      if (entry.keywords.includes(word)) {
        score += 3
        matched += 1
      } else if (haystack.includes(word)) {
        score += 1
        matched += 1
      }
    }
    if (!best || score > best.score) best = { entry, score, matched }
  }
  // Require real overlap (two+ matching words) before answering, so generic
  // questions like "what is the capital of France?" are refused.
  if (best && best.score >= 4 && best.matched >= 2) {
    return { answered: true, entry: best.entry, score: best.score }
  }
  return { answered: false, score: best?.score ?? 0 }
}
