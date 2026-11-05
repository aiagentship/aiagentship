// AI Agentship, single source of truth for the Agentic Funnel offer.
// Feeds: website pages, llms.txt + markdown layer, MCP/WebMCP tools, Ask AI, audit tool.

export const SITE_ORIGIN = 'https://www.aiagentship.com'
export const SITE_UPDATED = '2026-02-14'
export const absoluteUrl = (path = '/') => new URL(path, SITE_ORIGIN).href

export const BRAND = {
  name: 'AI Agentship',
  founderRole: 'Founder',
  headline: 'Agentic Funnels for the AI-first buying era.',
  headlineVariations: [
    'Agentic Funnels for the AI-first buying era.',
    'Make your business easy for humans to buy from and AI agents to understand.',
    'AI-native, agent-ready websites for the agentic era.',
  ],
  subheadline:
    'AI Agentship designs premium websites that convert human buyers and give AI assistants, developers, and agents the structured context they need to understand, evaluate, and act on your business.',
  corePromise: 'Make your business easy for humans to buy from and AI agents to understand.',
  heroEyebrow: 'Agent-Ready Websites · Agentic Funnels',
  fddNote:
    'Forward-Deployed Designers are independent practitioners who embed with client teams to set up systems inside the client’s environment, a role emerging from the forward-deployed engineer model. AI Agentship publishes the methods and frameworks they can learn from, and may hire Forward-Deployed Designers for client engagements.',
  proofLine:
    'Built for AI startups, developer-tool companies, agencies, consultancies, and premium B2B and e-commerce brands preparing for agent-first discovery.',
  metaDescription:
    'AI Agentship builds agent-ready websites, Agentic Funnels, and managed agentic growth systems for AI startups, developer-tool companies, agencies, consultancies, and premium B2B and e-commerce brands. Start with an Agent-Ready Website Audit and prepare your site for humans, AI assistants, developers, and agents.',
  category: 'Agent-Ready Websites · Agentic Funnels · Agent-First Optimization (AEO)',
  positioningNote:
    'AI Agentship builds agent-ready websites and Agentic Funnels for the agentic era: premium sites that convert human buyers while making your company understandable, discoverable, and actionable for AI assistants, developers, and autonomous agents. Start with the free Agent-Ready Website Audit; the core build is the Agent-Ready Website Build.',
} as const

export const CATEGORY_LANGUAGE = [
  'AI-native website',
  'Agent-ready website',
  'Agentic Funnel',
  'Agent-First Optimization (AEO)',
] as const

// The three audiences every Agentic Funnel serves.
export const THREE_AUDIENCES = [
  {
    id: 'humans',
    label: 'Human decision-makers',
    layer: 'Layer 1 · Human web',
    summary: 'High-converting, clean, fast visual design.',
    detail:
      'Premium visual design, clear positioning, and conversion paths that make your value obvious to the people who sign the contract.',
  },
  {
    id: 'assistants',
    label: 'AI assistants',
    layer: 'Layer 2 · AI context',
    summary: 'Clear semantic structure and machine-readable context.',
    detail:
      'llms.txt, structured pages, semantic HTML, schema markup, and markdown-friendly resources that help AI systems understand your company correctly.',
  },
  {
    id: 'agents',
    label: 'Agentic workflows',
    layer: 'Layer 3 · Agent tools',
    summary: 'Optional tool access for compatible agents.',
    detail:
      'Server-side or client-side MCP gateways and optional WebMCP tools that let compatible coding assistants and agents retrieve approved information and complete limited pre-authorized actions.',
  },
] as const

// Booking for premium offers (Agentic Funnel, Managed Growth, builds).
export const BOOKING_URL = 'https://calendly.com/chat-aiagentship/30min'
// Free tripwire offered after the audit results are shown.
export const KIT_URL = 'https://whop.com/ai-agentship-com/agent-ready-kit/'

export const CTAS = {
  primary: { label: 'Get an Agent-Ready Audit', url: '/audit' },
  secondary: { label: 'See the AI Agentship Demo', url: '/#demo' },
  auditRun: { label: 'Run free audit', url: '/audit' },
  sprint: { label: 'Get an Agent-Ready Build', url: '/services#agent-ready-build' },
  booking: { label: 'Book a design tour session', url: '/services#talk-to-agent' },
  kit: { label: 'Get Free Agent Ready Kit', url: KIT_URL },
} as const

// ─── HOMEPAGE SECTIONS ────────────────────────────────────────────────

export const PROBLEM = {
  eyebrow: 'The problem',
  h2: 'Your website was built for humans and Google. The next buyer may be an agent.',
  body:
    'Buyers, developers, and AI assistants increasingly try to understand companies through AI. If your positioning, docs, pricing, integrations, and FAQs are unclear, AI systems may summarize your company incorrectly, or overlook it entirely.',
  pains: [
    'AI assistants misunderstand what your company does',
    'Developers struggle to find docs, integrations, pricing, or security details',
    'Your best content is buried in PDFs, Notion pages, or old blog posts',
    'Your site looks modern but is difficult for machines to interpret',
    'Your positioning changes depending on who summarizes it',
    'Autonomous agents cannot safely understand your product, pricing, or purchase path',
  ],
} as const

export const SOLUTION = {
  eyebrow: 'The solution',
  h2: 'Build an Agentic Funnel.',
  body:
    'AI Agentship rebuilds your web presence as an Agentic Funnel: premium design for human buyers, structured context for AI assistants, and optional tool access for agents.',
  pillars: [
    {
      title: 'Human-first conversion design',
      summary: 'Premium, fast, accessible design that makes your value obvious to decision-makers.',
      icon: 'design',
    },
    {
      title: 'AI-native context',
      summary:
        'llms.txt, structured pages, semantic HTML, schema markup, and markdown-friendly resources that help AI systems understand your company.',
      icon: 'context',
    },
    {
      title: 'Developer-ready architecture',
      summary:
        'Clear docs, API references, integrations, pricing, security, and FAQ pathways for technical buyers.',
      icon: 'developer',
    },
    {
      title: 'Agent-ready access',
      summary:
        'MCP and optional WebMCP tools that let compatible agents retrieve approved information or complete limited, pre-authorized actions.',
      icon: 'agent',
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
  h2: 'Built for companies with complex products and high-value decisions.',
  cards: [
    {
      title: 'AI and tech startups',
      body: 'Make your product, use cases, and differentiation clear to buyers and AI assistants.',
    },
    {
      title: 'Developer-tool companies',
      body: 'Give developers a faster path from discovery to documentation, integration, and evaluation.',
    },
    {
      title: 'API companies',
      body: 'Make capabilities, pricing, security, and integration details easy to find and understand.',
    },
    {
      title: 'AI consulting firms',
      body: 'Present services, outcomes, and expertise in a way AI systems can accurately summarize.',
    },
    {
      title: 'Professional service firms',
      body: 'Turn expertise, services, and credibility into a clear, structured web presence.',
    },
    {
      title: 'Premium B2B and e-commerce brands',
      body: 'Prepare complex catalogs, configurations, and purchase paths for agent-assisted buying.',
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
    'What is an Agentic Funnel?',
    'What is included in the Agent-Ready Website Build?',
    'How much does an AI-native website cost?',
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
    pricingLogic: 'Free · results in ~30 seconds',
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
    cta: CTAS.primary.label,
    ctaUrl: CTAS.primary.url,
  },
  {
    id: 'build',
    name: 'Agent-Ready Website Build or Retrofit',
    price: 'From $2,500',
    pricingLogic: 'Project fee · 2-4 weeks',
    bestFor: 'B2B SaaS, agencies, professional services',
    purpose:
      'A conversion-focused website plus the structured content, schema, and machine-readable layer that make it agent-ready.',
    includes: [
      'Conversion-focused design (new build or retrofit of your existing site)',
      'Structured content and schema across key pages',
      'Clean information architecture',
      'Machine-readable service pages',
      'Agent-friendly docs, FAQs, and tracking set up',
      'Messaging and positioning rewrite',
      'llms.txt, Company Brain content pack, and markdown resource hub',
      'Optional MCP endpoint and WebMCP enhancement',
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
    pricingLogic: 'Project fee · multi-page',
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
]

export type Offer = {
  id: 'audit' | 'build' | 'full-build' | 'funnel' | 'managed'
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
export const PRICING = {
  h2: 'Start with an audit. Scale to a managed system.',
  plans: OFFERS.filter((offer) => offer.id === 'audit' || offer.id === 'build').map((offer) => ({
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
    'The online audit is free. The full report and fix list unlock with your name and email. Agent-Ready Website Builds start at $2,500. Larger engagements are scoped individually on a free design tour session.',
} as const

export const FAQS = [
  {
    q: 'What is an Agentic Funnel?',
    a: 'An Agentic Funnel is a demand system designed for the agentic era: an agent-ready website converts human buyers while agents assist lead qualification, research-enriched outreach, intake, booking, and follow-up, with humans approving every sensitive action.',
  },
  {
    q: 'What does AI Agentship offer?',
    a: 'The core offer is the Agent-Ready Website Build: a conversion-focused website retrofit or new build with structured content, schema, clean information architecture, machine-readable service pages, agent-friendly docs, and tracking. Start with the free agent-readiness score, then build.',
  },
  {
    q: 'What is a Forward-Deployed Designer?',
    a: BRAND.fddNote,
  },
  {
    q: 'What is the difference between an Agentic Funnel and a Managed Agentic Growth System?',
    a: 'An Agentic Funnel is the agent-assisted demand workflow, qualification, outreach, intake, booking, and follow-up, built and launched with setup plus a monthly retainer. A Managed Agentic Growth System is the premium tier where the website, the funnel, and recurring agent workflows run as one system with reporting, iteration, and governance included.',
  },
  {
    q: 'What is an AI-native website?',
    a: 'An AI-native website is designed for human buyers and structured so AI assistants, developers, and agents can understand it.',
  },
  {
    q: 'What is Agent-First Optimization (AEO)?',
    a: 'AEO means optimizing a website for AI discovery, comprehension, and action, not replacing SEO.',
  },
  {
    q: 'What is the difference between AI-native and SEO-optimized?',
    a: 'SEO optimizes for search engines; AI-native design also optimizes for AI comprehension, developer evaluation, and agent interaction.',
  },
  {
    q: 'What happens after the free audit?',
    a: 'The score and category breakdown are free on the results page. Add your name and email to unlock the full check-by-check report, every fix with copy-ready code, and prioritized tips, and we email you a copy with a shareable report link.',
  },
  {
    q: 'How do I book a design tour session?',
    a: 'Book a free 30-minute design tour session at https://calendly.com/chat-aiagentship/30min. We review your audit results, confirm which engagement fits, and send a written scope with pricing, no obligation.',
  },

  {
    q: 'How do AI assistants find and understand my website?',
    a: 'AI systems discover pages through crawlers allowed in robots.txt (GPTBot, ClaudeBot, Google-Extended, PerplexityBot), sitemaps, and linked resources, then understand them through titles, headings, schema markup, clear copy, and machine-readable files like llms.txt. The free audit checks all of it and shows what to fix first.',
  },
  {
    q: 'Which industries does AI Agentship work with?',
    a: 'AI startups, developer-tool and API companies, AI consultancies, agencies, professional service firms, technical B2B teams, and premium B2B and e-commerce brands, especially firms with complex products and high-value decisions where being understood correctly matters.',
  },
  {
    q: 'Do I need WebMCP?',
    a: 'WebMCP is optional and best for sites where an agent needs to complete a specific task.',
  },
  {
    q: 'Will this guarantee AI citations or traffic?',
    a: 'We do not guarantee AI citations, rankings, traffic, leads, revenue, or purchases.',
  },
  {
    q: 'What is llms.txt?',
    a: 'llms.txt is a markdown file that helps AI systems discover and understand important pages on a website.',
  },
  {
    q: 'What is MCP?',
    a: 'MCP is a protocol that lets AI models connect to external tools and data.',
  },
  {
    q: 'What is WebMCP?',
    a: 'WebMCP is an experimental browser standard that lets websites expose structured tools to compatible AI agents.',
  },
  {
    q: 'Can agents buy from my website?',
    a: 'Agents may be able to retrieve information or complete limited actions, but high-risk actions such as payments require explicit human approval, authentication, and scoped permissions.',
  },
  {
    q: 'Can you work with my existing website?',
    a: 'We can improve an existing website or build a new one, depending on the platform and scope.',
  },
  {
    q: 'Do you write the website copy?',
    a: 'Yes. Messaging and website copy are included in an Agent-Ready Website Build.',
  },
  {
    q: 'Can you integrate with our docs, CRM, commerce platform, or support tools?',
    a: 'We can integrate with approved docs, CRM, commerce, and support tools where access and permissions allow.',
  },
  {
    q: 'How long does a project take?',
    a: 'Timeline depends on scope, content readiness, and integrations.',
  },
  {
    q: 'What happens after launch?',
    a: 'After launch, we review AI comprehension, monitor issues, and recommend improvements.',
  },
] as const

export const FINAL_CTA = {
  h2: 'Make your business easy for humans to buy from and AI agents to understand.',
  subheadline:
    "Start with an Agent-Ready Audit. We'll show you where your site is unclear, what to fix, and how to prepare it for AI-assisted buyers and agents.",
} as const

// ─── NAVIGATION ───────────────────────────────────────────────────────

export const NAV_LINKS = [
  { label: 'Services', url: '/services' },
  { label: 'Audit', url: '/audit' },
  { label: 'Pricing', url: '/pricing' },
  { label: 'Guides', url: '/guides' },
  { label: 'Framework', url: '/framework' },
  { label: 'FAQ', url: '/faq' },
  { label: 'About', url: '/about' },
  { label: 'Agents', url: '/agents' },
] as const

// ─── TRUST & GUARDRAILS (claims discipline) ───────────────────────────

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

// ─── SERVICES PAGE CONTENT ────────────────────────────────────────────

export const SERVICES = {
  h2: 'The Core Standard: The 3-Tier Agentic Architecture',
  body:
    'Every engagement ships the same three layers. They are not add-ons or experiments, they are the standard. A great site first, machine-readable context second, executable agent tools third, with humans in control of every sensitive step.',
  items: [
    {
      slug: 'semantic-layer',
      title: 'Tier 1: Semantic Layer & Context Infrastructure',
      price: 'Included in every build',
      summary:
        'llms.txt, schema markup, and markdown resource hubs that eliminate hallucinations and make your company quotable by AI assistants.',
      body:
        'We publish the machine-readable layer that AI systems actually read: a curated llms.txt index, complete schema (Organization, Service, FAQ, Article), semantic HTML, and markdown mirrors of your key pages. The result is consistent positioning across humans and assistants, with no guessing and no hedging.',
      cta: CTAS.auditRun.label,
      ctaUrl: CTAS.auditRun.url,
    },
    {
      slug: 'mcp-integration',
      title: 'Tier 2: Server-Side MCP Tool Integration',
      price: 'Included in full builds',
      summary:
        'Production-grade, read-only MCP endpoints that securely expose documentation, pricing matrices, and case studies to external developer setups.',
      body:
        'A server-side MCP endpoint (JSON-RPC 2.0) exposing get_services, get_pricing, get_faq_answer, check_audit_availability, and get_company_overview, scoped to read-only data with permission boundaries and a kill switch. Compatible agents retrieve approved facts instead of scraping stale pages.',
      cta: CTAS.booking.label,
      ctaUrl: CTAS.booking.url,
      external: true,
    },
    {
      slug: 'webmcp-action-layer',
      title: 'Tier 3: WebMCP Active Action Layer',
      price: 'Standard deliverable',
      summary:
        'Client-side browser WebMCP tools that turn the website into an executable software interface: check availability, submit intake, and initiate authorized bookings under strict human-in-the-loop control.',
      body:
        'WebMCP tools register on document.modelContext in compatible browsers and let agents pre-fill forms, open the audit flow, and initiate a Calendly booking, with explicit human approval before anything is submitted, paid, or sent. Core site functionality never depends on WebMCP, so the page works fully without it.',
      cta: CTAS.booking.label,
      ctaUrl: CTAS.booking.url,
      external: true,
    },
    {
      slug: 'agent-ready-audit',
      title: 'Agent-Ready Website Audit',
      price: 'Free',
      summary:
        'An agent-readiness score across Discovery, Data Quality, and Actionability, with a prioritized fix list and copy-ready code.',
      body:
        'The free audit scores your site and hands you a prioritized fix list with copy-ready code examples for robots.txt, llms.txt, schema, and more. The full check-by-check report and tips unlock with your name and email.',
      cta: CTAS.auditRun.label,
      ctaUrl: CTAS.auditRun.url,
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

// ─── CONTACT ──────────────────────────────────────────────────────────

export const CONTACT = {
  h2: 'Book a call, or start with the audit.',
  body:
    'Book a free 30-minute design tour session for Agentic Funnel and Managed Growth scoping, or tell us about your website and what you are trying to improve, and we will reply with next steps.',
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

// ─── FRAMEWORK TEMPLATE (Part 4) ──────────────────────────────────────

export const FRAMEWORK = {
  eyebrow: 'Agentic Funnel Framework',
  h2: 'The build kit behind every Agentic Funnel we ship.',
  body:
    'A one-time template kit for freelance developers, web designers, agency operators, technical founders, and AI-native service businesses who want to ship Agentic Funnels themselves. It is the exact system we use internally, packaged so you can run it without us.',
  price: '',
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

// ─── COMPANY BRAIN (approved knowledge base for Ask AI + MCP) ─────────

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
      'AI Agentship builds agent-ready websites for companies selling to both humans and machines. The core offer is the Agent-Ready Website Build: a conversion-focused website retrofit or new build with structured content, schema, machine-readable service pages, agent-friendly docs, and tracking, plus a free Agent-Ready Website Audit to see where you stand. We also design Agentic Funnels for firms with repeatable sales workflows.',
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
    question: 'What is included in the Agent-Ready Website Build?',
    answer:
      'The build covers a conversion-focused website retrofit or new build, structured content and schema across key pages, clean information architecture, machine-readable service pages, agent-friendly docs and tracking, a messaging and positioning rewrite, llms.txt and a Company Brain content pack, optional MCP/WebMCP layers, and a 30-day post-launch AI visibility review.',
    source: '/pricing.md',
    keywords: ['included', 'build', 'retrofit', 'deliverables', 'get', 'what', 'package', 'scope'],
  },
  {
    id: 'pricing',
    question: 'How much does an AI-native website cost?',
    answer:
      'The Agent-Ready Website Audit is free online, the full report and fix list unlock with your name and email. The Agent-Ready Website Build starts from $2,500 as a project fee, a full multi-page Agentic Funnel Build runs $15,000-$25,000, Agentic Funnel setup starts at $5,000 with a $3,000-$7,500/mo retainer, and a Managed Agentic Growth System starts at $7,500/mo. The Agentic Funnel Framework template starts at $299 one-time.',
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
      'Start with the free Agent-Ready Website Audit at aiagentship.com/audit. Enter your website URL for an instant agent-readiness score, then book a design tour session to scope the Agent-Ready Website Build or use the contact page.',
    source: '/contact.md',
    keywords: ['start', 'get', 'started', 'contact', 'book', 'call', 'hire', 'talk', 'reach'],
  },
  {
    id: 'fdd',
    question: 'What is a Forward-Deployed Designer?',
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
    question: 'How do I book a design tour session?',
    answer:
      'Book a free 30-minute design tour session at https://calendly.com/chat-aiagentship/30min. We review your audit results, confirm which engagement fits, build, funnel, or managed system, and send a written scope with pricing.',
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
