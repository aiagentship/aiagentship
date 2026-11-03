// AI Agentship — single source of truth for the Agentic Funnel offer.
// Feeds: website pages, llms.txt + markdown layer, MCP/WebMCP tools, Ask AI, audit tool.

export const SITE_ORIGIN = 'https://www.aiagentship.com'
export const SITE_UPDATED = '2026-02-14'
export const absoluteUrl = (path = '/') => new URL(path, SITE_ORIGIN).href

export const BRAND = {
  name: 'AI Agentship',
  founderRole: 'Forward-Deployed Designer',
  headline: 'Agentic Funnels for the AI-first buying era.',
  headlineVariations: [
    'Agentic Funnels for the AI-first buying era.',
    'Make your business easy for humans to buy from and AI agents to understand.',
    'AI-native, agent-ready websites for the agentic era.',
  ],
  subheadline:
    'AI Agentship designs premium websites that convert human buyers and give AI assistants, developers, and agents the structured context they need to understand, evaluate, and act on your business.',
  corePromise: 'Make your business easy for humans to buy from and AI agents to understand.',
  proofLine:
    'Built for AI startups, developer-tool companies, technical B2B teams, and premium e-commerce brands preparing for agent-first discovery.',
  metaDescription:
    'AI Agentship designs Agentic Funnels and AI-native, agent-ready websites for AI startups, developer-tool companies, technical B2B teams, and premium e-commerce brands. Get a free AI-readiness audit and prepare your site for humans, AI assistants, developers, and agents.',
  category: 'Forward-Deployed Design · Agentic Funnels · Agent-First Optimization (AEO)',
  positioningNote:
    'AI Agentship is a Forward-Deployed Designer building Agentic Funnels and AI-native, agent-ready websites for the agentic era. We design premium websites that convert human buyers while making a company understandable, discoverable, and actionable for AI assistants, developers, and autonomous agents.',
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

export const CTAS = {
  primary: { label: 'Get an Agentic Funnel Audit', url: '/audit' },
  secondary: { label: 'See the AI Agentship Demo', url: '/#demo' },
  auditRun: { label: 'Run free audit', url: '/audit' },
  sprint: { label: 'Get an Agentic Funnel Sprint', url: '/contact' },
} as const

// ─── HOMEPAGE SECTIONS ────────────────────────────────────────────────

export const PROBLEM = {
  eyebrow: 'The problem',
  h2: 'Your website was built for humans and Google. The next buyer may be an agent.',
  body:
    'Buyers, developers, and AI assistants increasingly try to understand companies through AI. If your positioning, docs, pricing, integrations, and FAQs are unclear, AI systems may summarize your company incorrectly—or overlook it entirely.',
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
  h2: "What's included in an Agentic Funnel Sprint.",
  items: [
    'Agentic Funnel Audit of your current website',
    'Premium Framer website redesign or new landing page',
    'Messaging, positioning, and conversion copy rewrite',
    'llms.txt and machine-readable site map',
    'Structured FAQ, pricing, docs, security, and integration pages',
    'Schema markup and semantic HTML improvements',
    'Company Brain content pack: company overview, product facts, use cases, objections, integrations, and FAQs',
    'Markdown resource hub and structured .md files',
    'Optional server-side MCP endpoint for docs, product search, pricing, or support questions',
    'Optional WebMCP enhancement for compatible browser agents',
    'Human-in-the-loop rules for sensitive actions',
    '30-day post-launch AI visibility review',
  ],
  webmcpNote:
    'WebMCP is optional and experimental. We recommend it only where an agent genuinely needs to complete a task on the site.',
} as const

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
  h2: 'From audit to Agentic Funnel launch.',
  steps: [
    {
      n: 1,
      title: 'Agentic Funnel Audit',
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
      body: 'We design and build a premium Framer website optimized for clarity, speed, and conversion.',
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
      body: 'An experimental WebMCP layer for compatible browser agents, with graceful degradation and no dependency in core flows.',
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
    'What is included in an Agentic Funnel Sprint?',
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
  eyebrow: 'Free Agentic Funnel Audit',
  h2: 'See your website the way AI sees it.',
  body:
    'Run a free technical AI-readiness check. Find out whether AI assistants, developers, and agents can discover, understand, and act on your website.',
  inputLabel: 'Enter your website URL',
  placeholder: 'yourcompany.com',
  button: 'Run free audit',
  microcopy: 'No signup. No credit card. Results in about 30 seconds.',
  heroMicrocopy: 'Free technical AI-readiness check. No signup required.',
} as const

export const PRICING = {
  h2: 'Start with an audit. Launch an Agentic Funnel.',
  plans: [
    {
      id: 'audit',
      name: 'Agentic Funnel Audit',
      price: 'Free',
      purpose:
        'Identify how clearly your current website communicates with humans, AI assistants, developers, and agents.',
      includes: [
        'Automated technical AI-readiness score',
        'Review of homepage, product, pricing, docs, and FAQ pages',
        'AI assistant comprehension recommendations',
        'llms.txt and structured-content recommendations',
        'MCP/WebMCP opportunity assessment',
        'Prioritized improvement plan',
        'Recommended scope for an Agentic Funnel Sprint',
      ],
      cta: CTAS.primary.label,
      ctaUrl: CTAS.primary.url,
    },
    {
      id: 'sprint',
      name: 'Agentic Funnel Sprint',
      price: 'From $2,500',
      purpose: 'Design, build, and launch an AI-native website or landing page.',
      includes: [
        'Premium Framer website redesign or landing page',
        'Messaging and positioning rewrite',
        'llms.txt and structured site map',
        'Company Brain content pack',
        'Markdown resource hub',
        'FAQ, docs, pricing, and integration page structure',
        'Schema and semantic HTML improvements',
        'Optional MCP endpoint',
        'Optional WebMCP enhancement',
        'Human-in-the-loop rules for sensitive actions',
        'Launch walkthrough',
        '30-day post-launch AI visibility review',
      ],
      cta: CTAS.primary.label,
      ctaUrl: CTAS.primary.url,
    },
  ],
  footnote:
    'Custom MCP integrations, agentic commerce implementations, multi-page builds, and ongoing site management are scoped separately.',
} as const

export const FAQS = [
  {
    q: 'What is an Agentic Funnel?',
    a: 'An Agentic Funnel is a website designed to convert human buyers while giving AI assistants, developers, and agents structured context and optional tools.',
  },
  {
    q: 'What is an AI-native website?',
    a: 'An AI-native website is designed for human buyers and structured so AI assistants, developers, and agents can understand it.',
  },
  {
    q: 'What is Agent-First Optimization (AEO)?',
    a: 'AEO means optimizing a website for AI discovery, comprehension, and action—not replacing SEO.',
  },
  {
    q: 'What is the difference between AI-native and SEO-optimized?',
    a: 'SEO optimizes for search engines; AI-native design also optimizes for AI comprehension, developer evaluation, and agent interaction.',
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
    a: 'Yes, we can write or rewrite website copy as part of the sprint.',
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
    "Start with an Agentic Funnel Audit. We'll show you where your site is unclear, what to fix, and how to prepare it for AI-assisted buyers and agents.",
} as const

// ─── NAVIGATION ───────────────────────────────────────────────────────

export const NAV_LINKS = [
  { label: 'Services', url: '/services' },
  { label: 'Audit', url: '/audit' },
  { label: 'Pricing', url: '/pricing' },
  { label: 'Framework', url: '/framework' },
  { label: 'Demo', url: '/#demo' },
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
    'WebMCP is experimental and is positioned as an early-adopter enhancement, not a universal standard or guaranteed agent channel.',
  hitlNote:
    'Humans stay in control of high-risk actions. Sensitive or transactional actions require explicit human approval, authentication, and scoped permissions.',
} as const

// ─── SERVICES PAGE CONTENT ────────────────────────────────────────────

export const SERVICES = {
  h2: 'Design, context, and tools for the agentic buying era.',
  body:
    'Every engagement combines premium conversion design with the machine-readable structure that AI assistants, developers, and agents need.',
  items: [
    {
      slug: 'agentic-funnel-audit',
      title: 'Agentic Funnel Audit',
      summary:
        'A technical AI-readiness review of how clearly your site explains your company to humans, AI assistants, developers, and agents.',
      body:
        'We score your site across Discovery, Data Quality, and Actionability, then deliver a prioritized fix list with copy-ready code examples for robots.txt, llms.txt, schema markup, and more.',
    },
    {
      slug: 'agentic-funnel-sprint',
      title: 'Agentic Funnel Sprint',
      summary:
        'Design, copy, and build of a premium AI-native website or landing page with the full machine-readable layer.',
      body:
        'A focused engagement that rebuilds your web presence as an Agentic Funnel: premium Framer design, rewritten positioning, llms.txt, structured pages, schema markup, markdown resources, and optional MCP/WebMCP access.',
    },
    {
      slug: 'company-brain',
      title: 'Company Brain content pack',
      summary:
        'The approved source of truth about your company, written once and reused everywhere.',
      body:
        'Company overview, product facts, use cases, objections, integrations, and FAQs—structured as markdown and schema so humans, assistants, and agents all read the same story.',
    },
    {
      slug: 'mcp-webmcp',
      title: 'MCP and WebMCP layer',
      summary:
        'Optional tool access so compatible agents can retrieve approved information and take limited pre-authorized actions.',
      body:
        'Server-side MCP endpoints for docs, pricing, and support questions, plus an experimental WebMCP enhancement where a browser agent genuinely needs to complete a task. Read-only by default, with human-in-the-loop rules for sensitive actions.',
    },
  ],
} as const

// ─── ABOUT ────────────────────────────────────────────────────────────

export const ABOUT = {
  h2: 'A Forward-Deployed Designer for the agentic era.',
  body:
    'AI Agentship is built around one idea: your website now has three audiences—human buyers, AI assistants, and autonomous agents—and most sites are only designed for one of them. We design for all three without turning your brand into a robot-themed gimmick.',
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
      body: 'We do not promise AI citations, rankings, or revenue. We promise a site that is easier for humans to buy from and for machines to understand.',
    },
    {
      title: 'Humans stay in control',
      body: 'Agent access is scoped, read-only by default, and gated by explicit human approval for anything sensitive.',
    },
  ],
} as const

// ─── CONTACT ──────────────────────────────────────────────────────────

export const CONTACT = {
  h2: 'Start with an Agentic Funnel Audit.',
  body:
    'Tell us about your website and what you are trying to improve. We will reply with next steps and, if it is a fit, scope for an Agentic Funnel Sprint.',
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
  h2: 'The system we sell, packaged as a build kit.',
  body:
    'A one-time template kit for freelance developers, web designers, agency operators, technical founders, and AI-native service businesses who want to ship Agentic Funnels themselves.',
  price: 'From $299 one-time',
  disclaimer:
    'The template is a build system and checklist. It is not a guaranteed way to get AI traffic, citations, or agent purchases.',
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
      'AI Agentship is a Forward-Deployed Designer that builds Agentic Funnels and AI-native, agent-ready websites. We design premium websites that convert human buyers while making a company understandable, discoverable, and actionable for AI assistants, developers, and autonomous agents.',
    source: '/company.md',
    keywords: ['what', 'does', 'ai', 'agentship', 'do', 'about', 'company', 'who', 'we', 'offer'],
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
      'An Agentic Funnel is a website designed to convert human buyers while giving AI assistants, developers, and agents structured context and optional tools. It combines human-first conversion design, AI-native context, developer-ready architecture, and agent-ready access.',
    source: '/services.md',
    keywords: ['agentic', 'funnel', 'what', 'is', 'definition', 'mean'],
  },
  {
    id: 'sprint-includes',
    question: 'What is included in an Agentic Funnel Sprint?',
    answer:
      'The sprint includes an audit of your current site, a premium Framer redesign or landing page, a messaging and positioning rewrite, llms.txt and a machine-readable site map, structured FAQ/pricing/docs/security pages, schema markup, a Company Brain content pack, a markdown resource hub, optional MCP and WebMCP layers, human-in-the-loop rules, a launch walkthrough, and a 30-day post-launch AI visibility review.',
    source: '/pricing.md',
    keywords: ['included', 'sprint', 'deliverables', 'get', 'what', 'package', 'scope'],
  },
  {
    id: 'pricing',
    question: 'How much does an AI-native website cost?',
    answer:
      'The Agentic Funnel Audit is free. The Agentic Funnel Sprint starts from $2,500 and covers design, copy, and the AI-native layer for a website or landing page. Custom MCP integrations, agentic commerce implementations, multi-page builds, and ongoing site management are scoped separately.',
    source: '/pricing.md',
    keywords: ['cost', 'price', 'pricing', 'much', 'how', 'expensive', 'budget', 'fee', 'rate'],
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
      'llms.txt is a markdown file, published at /llms.txt, that helps AI systems discover and understand the important pages on a website. AI Agentship generates and maintains it as part of every sprint.',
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
      'Yes. We can improve an existing website or build a new one, depending on the platform and scope. The free Agentic Funnel Audit is the fastest way to find out which path fits.',
    source: '/contact.md',
    keywords: ['existing', 'current', 'website', 'redesign', 'rebuild', 'improve', 'platform', 'framer'],
  },
  {
    id: 'timeline',
    question: 'How long does a project take?',
    answer:
      'Timeline depends on scope, content readiness, and integrations. A single landing-page sprint is typically the fastest path to launch; multi-page builds and MCP integrations take longer.',
    source: '/faq.md',
    keywords: ['long', 'timeline', 'time', 'how', 'duration', 'weeks', 'deliver', 'when'],
  },
  {
    id: 'after-launch',
    question: 'What happens after launch?',
    answer:
      'After launch, we review how AI assistants comprehend your site, monitor issues, and recommend improvements. Every sprint includes a 30-day post-launch AI visibility review.',
    source: '/faq.md',
    keywords: ['after', 'launch', 'post', 'support', 'review', 'monitor', 'maintenance'],
  },
  {
    id: 'contact',
    question: 'How do I get started?',
    answer:
      'Start with the free Agentic Funnel Audit at aiagentship.com/audit. Enter your website URL for an instant technical AI-readiness score, or use the contact page to ask about an Agentic Funnel Sprint.',
    source: '/contact.md',
    keywords: ['start', 'get', 'started', 'contact', 'book', 'call', 'hire', 'talk', 'reach'],
  },
  {
    id: 'security',
    question: 'How does AI Agentship handle agent safety?',
    answer:
      'Agent-facing tools are read-only by default. Sensitive or transactional actions require explicit human approval, show what data the agent accessed, and never complete payment, send email, or modify records without authenticated approval. AI Agentship does not claim security or compliance certifications unless already true.',
    source: '/security.md',
    keywords: ['security', 'safe', 'safety', 'permission', 'human', 'loop', 'approval', 'risk', 'trust'],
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
