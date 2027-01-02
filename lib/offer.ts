// AI Agentship, single source of truth for site copy and offers.
// Feeds: website pages, llms.txt + markdown layer, MCP/WebMCP tools, Ask AI, audit tool.

export const SERVICE_PRICING = {
  h2: 'Service-as-software pricing. Per workflow, not per seat.',
  body:
    'Software scaled on per-seat licenses. Service-as-software scales on per-workflow delivery. You pay for the work your agent team performs, not for another hire. Setup once, then per workflow, per month.',
  setup: [
    {
      name: 'Turnkey Cloud Deployment',
      price: '$1,500 one time',
      body: 'We host, monitor, and maintain your agent workflows on our managed cloud. Zero server setup or DevOps required.',
    },
    {
      name: 'Private VPC / On-Premise Deployment',
      price: '$5,000 one time',
      body: 'Deployed directly inside your company cloud, GitHub, and server environment for strict data isolation.',
    },
  ],
  pillars: [
    {
      name: 'Distribution',
      price: '$750/mo per workflow',
      body: 'Outbound research, lead enrichment, inbox triage, and GTM agents. The engine that fills the pipeline.',
    },
    {
      name: 'Development',
      price: '$750/mo per workflow',
      body: 'Client intake dropzones, Company Brain sync, and proposal and deliverable builders. The engine that does the work.',
    },
    {
      name: 'Delivery',
      price: '$750/mo per workflow',
      body: 'Automated client reporting, QA gates, offboarding, and case-study extraction. The engine that ships the outcome.',
    },
  ],
  stack: {
    name: 'Full 3D Operating Stack',
    price: '$1,500/mo',
    body: 'One complete end-to-end workflow across Distribution, Development, and Delivery. Save $750/mo.',
  },
  footnote:
    'Pricing is per workflow, not per seat. Add workflows as demand grows. Setup is one time. Workflows are month to month.',
} as const

// Top four document-heavy verticals: where document operations break first.
export const HIGH_VELOCITY_VERTICALS = [
  {
    name: 'Fractional Service Firms',
    example: 'client financial document intake, statement and ops files, workpaper versions and document requests',
    href: '/who-we-serve/accounting-tax-audit',
  },
  {
    name: 'Law Firms & Legal Operations',
    example: 'matter intake, conflict checks, contract versions, correspondence files and retention',
    href: '/who-we-serve/legal-compliance',
  },
  {
    name: 'Regulatory & Compliance Consultancies',
    example: 'obligations, evidence files, filing calendars and exam binders',
    href: '/who-we-serve/regulatory-compliance-advisory',
  },
  {
    name: 'GTM, Growth and RevOps Agencies',
    example: 'campaign briefs, SOW and change-order files, creative versions and client approvals',
    href: '/who-we-serve/digital-creative-agencies',
  },
] as const

export const COMPANY_HARNESS_PRICING = {
  h2: 'Restructure your service firm for AI agents in 5 days.',
  body: 'Productize your service as Agent Apps. The 5-Day AI-Native Service Firm Sprint is $25,000 standard, and the first 10 firms in the Q1 2027 Founding Firm cohort get 50% off ($12,500). The Full AI-Native Firm starts at $50,000, and Agentship Intel & Builder Engine is $250/month via Whop. Retainers are optional and you own the stack.',
  financialFootnote: 'Zero LLM provider markup. You connect your own Anthropic, OpenAI, or Google provider accounts and pay raw rates directly. Retainers are optional, and every scope is quoted in writing.',
} as const

export const FREE_DIAGNOSTICS = [
  { name: 'AI-Native Ops Diagnostics', href: '/diagnostics/ai-native-ops', body: 'How ready your internal systems and client-facing operation are for AI-native work.' },
  { name: 'AI-Native Website Audit', href: '/diagnostics/ai-native-website', body: 'Whether AI agents can discover, understand and act on your website.' },
] as const

export const BUILD_PRICE = '$25,000'
export const BUILD_TIER_LABEL = '5-Day AI-Native Service Firm Sprint'
export const FOUNDING_COHORT_PRICE = '$12,500'
export const DELIVERY_DAYS = 5

export const ADP_PRICING = {
  h2: 'Document-to-Decision Infrastructure. 100% Owned by Your Firm.',
  body:
    'We turn recurring document bottlenecks into auditable, machine-speed delivery systems inside your existing stack, with zero monthly vendor lock-in.',
  tiers: [
    {
      name: 'ADP Internal App',
      badge: 'INTERNAL APP · FOUNDATION ADD-ON',
      bestFor: 'Growing agencies, consulting practices, and service teams (5-25 staff) whose SOPs, schemas, and pricing rules are scattered across docs and need a structured foundation before workflow automation.',
      upfront: '$5,000 one-time',
      monthly: '+ $500/month maintenance & knowledge updates',
      popular: false,
      includes: [
        'Structured Company Brain in your GitHub, Notion, or Claude Code workspace',
        'Custom document schemas, field definitions, and approval thresholds',
        'Codified operational playbooks, rate cards, and compliance guardrails',
        'Prioritized automation roadmap for your top 5 document bottlenecks',
        '90-minute team handoff and update SOP',
        '100% upgrade credit toward a full ADP Harness within 60 days',
      ],
      cta: 'Book Foundation Scoping Call',
    },
    {
      name: BUILD_TIER_LABEL,
      badge: 'MOST POPULAR · 5-DAY AI-NATIVE SERVICE FIRM SPRINT',
      bestFor: 'Accounting, Tax & Audit firms, PE/VC deal teams, Commercial Insurance brokers, Logistics forwarders, B2B RevOps, Construction/CRE firms, Legal & Compliance Operations, Recruitment & Talent Networks, Wealth Management & Family Offices, and Mortgage Lenders & Title Companies drowning in inbox chasing and PDF copy-pasting.',
      upfront: `Starting at ${BUILD_PRICE} one-time`,
      monthly: 'Optional $1,000/month maintenance, API monitoring & Company Brain updates',
      foundingCohort: `Founding Cohort Rate: ${FOUNDING_COHORT_PRICE} one-time (Limited spots for public case studies)`,
      popular: true,
      includes: [
        'Full Company Brain Deployment included (schemas, math rules & thresholds)',
        'Automated intake via Email/Mailhook, Google Drive, VDR, or Dropzone',
        'Multi-model vision parsing with clickable PDF bounding-box citations on every field',
        'Deterministic cross-document reconciliation & exception handling',
        'Automated cross-document validation with side-by-side PDF proof',
        'Verified output synced directly to Excel (.xlsx), Google Sheets, CRM, or ERP',
        '5-Day Sprint Guarantee: Live in 5 business days or we keep working free until it runs',
      ],
      cta: '60s document workflow audit',
    },
    {
      name: 'Enterprise & Private VPC Harness',
      badge: 'REGULATED & MULTI-WORKFLOW',
      bestFor: 'Biotech & Healthcare, Defense Tech & Contractors, Manufacturing, Automotive supply chains, Agritech exporters, Natural Resources & Mining, Energy & Utilities, Clinical Research Organizations (CROs) & Pharma, and multi-fund M&A teams requiring Private VPC security.',
      upfront: 'From $50,000',
      monthly: 'Custom SLA & forward-deployed engineering retainer',
      popular: false,
      includes: [
        'Multi-workflow deployment across departments or complex supply chains',
        'Private VPC / on-prem installation with Zero-Data-Retention compliance',
        'Custom ERP, VDR, Veeva, or proprietary database integrations',
        'Role-based approval routing, exception escalation & timestamped audit trails',
        'Dedicated forward-deployed engineering and per-team training',
      ],
      cta: 'Book Enterprise Architecture Call',
    },
  ],
  footnote:
    'You own 100% of the code, workflows, and Company Brain inside your own accounts with zero lock-in. Maintenance retainers are optional.',
} as const


export const SITE_ORIGIN = 'https://www.aiagentship.com'
export const SITE_UPDATED = '2027-01-01'
export const absoluteUrl = (path = '/') => new URL(path, SITE_ORIGIN).href

export const BRAND = {
  name: 'AI Agentship',
  founderRole: 'Forward-Deployed Architect',
  headline: 'Restructure your service firm for AI agents in 5 days.',
  headlineVariations: [
    'Restructure your service firm for AI agents in 5 days.',
    'Restructure your service firm for AI agents.',
    'We build headless Service Apps around your firm’s proprietary rules.',
    'Your practice area, as an agent subscription your clients’ agents can call.',
    'Service-as-Software: from billable hours to recurring agent-callable revenue.',
  ],
  subheadline:
    'We build headless Service Apps around your firm’s proprietary rules. When humans delegate tasks to their AI agents, those agents subscribe to, call, and pay for your service directly, with human sign-off on high-stakes decisions.',
  corePromise: 'Package your expertise. Subscribe your clients’ agents. Own the stack.',
  heroEyebrow: 'FORWARD-DEPLOYED AI APPLICATION DEVELOPMENT STUDIO · SERVICE-AS-SOFTWARE',
  fddNote:
    'A Forward-Deployed Architect embeds with your experts, extracts the proprietary rules behind your advisory work, and packages them into Service Apps: callable software your clients’ AI agents subscribe to, with partner sign-off gates on anything that leaves the firm.',
  proofLine:
    'Built for 20-200 person consulting, accounting, legal, agency, compliance and M&A firms ready to sell expertise as software.',
  metaDescription:
    'Restructure your service firm for AI agents in 5 days. AI Agentship builds headless Service Apps around your firm’s proprietary rules: your clients’ AI agents subscribe to, call, and pay for your expertise, with human sign-off on high-stakes decisions.',
  category: 'AI application development',
  positioningNote:
    'AI Agentship is a Forward-Deployed AI Application Development Studio. We package firm expertise into Service Apps for clients’ AI agents: our architects embed with your experts, extract proprietary rules and precedents, and ship callable service software with partner sign-off gates. Two tracks: Service Apps (fast practice-area subscriptions) and Full AI-Native Firms (complete commercial software or a firm operating system). Underneath sits the technical foundation: Company Brain, Company Harness, Agent Factory and Agent Jobs, which keeps every agent grounded, governed and auditable.',
} as const
export const CATEGORY_LANGUAGE = [
  'AI-Native Operations',
  'agent-led document operations',
  'document-heavy operations',
  'file management',
  'AI-Native Apps',
  'AI-Native App development',
  'AI systems deployment',
  'agent-native apps',
  'agent-to-agent delivery',
  'agent-to-human delivery',
  'decision foundation',
  'agent-led delivery',
  'AI-Native Ops',
  'AI-native companies',
  'AI-native service firms',
  'AI-native organization',
  'company brain',
  'company harness',
  'domain-specific harness',
  'agent factory',
  'domain-trained expert agents',
  'forward deployed operators',
  'agentic document processing',
  'AI-native websites',
  'AI departments',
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

// The one booking link used by every 15-minute scoping-call button on the site.
export const BOOKING_URL = 'https://cal.com/rajivbhusalapp/ai-native-app-scope'
export const CTAS = {
  primary: { label: 'Audit Your Service-as-Software Potential →', url: '/diagnostics/ai-native-ops' },
  delivery: { label: 'Audit Your Service-as-Software Potential →', url: '/diagnostics/ai-native-ops' },
  secondary: { label: 'See the two build tracks', url: '/services' },
  auditRun: { label: 'Run the Service-as-Software Audit →', url: '/diagnostics/ai-native-ops' },
  agentReadyAudit: { label: 'Service-as-Software Audit', url: '/diagnostics/ai-native-ops' },
  sprint: { label: 'Get an AI-Ready Build', url: '/services#ai-native-org-build' },
  booking: { label: 'Book a Scoping Call', url: BOOKING_URL },
  website: { label: 'Book the AI-Native Website call', url: BOOKING_URL },
} as const


// HOMEPAGE SECTIONS
export const PROBLEM = {
  eyebrow: 'The billable-hours trap',
  h2: 'Your expertise is capped by partner time.',
  body:
    'Every client question, review and quick clarification runs through a partner or senior associate. Revenue scales only with headcount, and your best knowledge walks out the door when people leave. Meanwhile your clients already ask AI first.',
  pains: [
    'Every quick client question needs a person, and most go unbilled.',
    'Partner review time caps how many engagements you can take.',
    'Your proprietary rules live in heads, not in software.',
    'Clients already use AI for first-pass work, without you.',
  ],
} as const
export const SOLUTION = {
  eyebrow: 'Service-as-Software · Two tracks',
  h2: 'Package your expertise into Service Apps your clients’ agents subscribe to.',
  body:
    'Forward-Deployed Architects embed with your experts, extract the proprietary rules and precedents behind your advisory work, and ship callable service software with human approval gates. Track 1 ships one headless Service App in 5 days; Track 2 builds the Full AI-Native Firm. Underneath, the Company Brain, Company Harness and Agent Factory keep every agent grounded, governed and auditable.',
  pillars: [
    {
      title: 'Service Apps (Track 1)',
      summary: 'Your practice area as a subscription: callable MCP service software your clients’ AI agents subscribe to, with partner sign-off on anything that leaves the firm. Fast to launch, recurring revenue.',
      icon: 'agent',
    },
    {
      title: 'Full AI-Native Firms (Track 2)',
      summary: 'Complete commercial software or a firm operating system: internal workspace, client-facing interfaces and agent-native apps on one foundation.',
      icon: 'context',
    },
    {
      title: 'How we build it',
      summary: 'Company Brain for shared truth, a domain-specific Company Harness for governed execution, and an Agent Factory that mints Agent Jobs with Slack/Telegram approval gates.',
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
  h2: "What’s included in an AI-Native Website.",
  items: [
    'AI-Native Website Audit of your current website',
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
  'review and approval gates on every sensitive action',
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
      title: 'B2B Expert Operators',
      body: 'Package your proprietary frameworks as a Service App your clients’ AI agents subscribe to.',
    },
    {
      title: 'Fractional CFOs & Strategists',
      body: 'Turn recurring advisory work into metered agent calls with a partner sign-off tier.',
    },
    {
      title: 'Boutique Regulatory & Tax Firms',
      body: 'Evidence checks, filings and positions as callable services, cited and versioned.',
    },
    {
      title: 'Legal Practices',
      body: 'Contract review and precedent lookup as MCP tools, gated by partner approval.',
    },
    {
      title: 'AI-Native Service Founders',
      body: 'Launch a Service App on Whop in the 5-Day AI-Native Service Firm Sprint, then grow into the Full AI-Native Firm.',
    },
  ],
} as const
export const PROCESS = {
  h2: 'From audit to agent-ready website launch.',
  steps: [
    {
      n: 1,
      title: 'AI-Native Website Audit',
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
    'What is the AI-Native Ops Diagnostics?',
    'How much does AI Agentship cost?',
    'Does AI Agentship guarantee AI citations?',
    'What is the difference between MCP and WebMCP?',
  ],
  askAiDisclaimer:
    "Answers are generated from AI Agentship’s public website content and may contain errors.",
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
    'get_infrastructure_definitions',
    'search_workflows',
    'list_agent_factory_use_cases',
    'list_ai_departments',
    'request_scoping_call',
    'start_audit_request',
    'start_billable_hour_audit',
    'open_diagnostic',
    'submit_diagnostic',
  ],
} as const

export const AUDIT_SECTION = {
  eyebrow: 'Free AI-Native Website Audit',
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
    name: 'AI-Native Ops Diagnostics',
    price: 'Free',
    pricingLogic: 'Free · score in about 3 minutes',
    bestFor: 'Firms that want to know where to start',
    purpose:
      'Score the internal systems that run your firm and the external, client-facing layer, then name the first system to deploy.',
    includes: [
      'Readiness score, split internal vs external',
      'Severity tier and the biggest readiness gap',
      'Estimated hours and margin unlocked',
      'Your agent-interface posture: agent to agent, agent product, agent-produced work, or human-only',
      'The first system to deploy',
      'A 5-day plan for your first Service App',
    ],
    cta: CTAS.primary.label,
    ctaUrl: CTAS.primary.url,
  },
  {
    id: 'company',
    name: '5-Day AI-Native Service Firm Sprint',
    price: '$25,000',
    pricingLogic: '$25,000 standard · $12,500 Founding Firm (50% off, first 10 firms)',
    bestFor: 'Accounting, R&D Tax Credit & Fractional CFO advisory firms ready to productize one practice area',
    purpose:
      'Restructure 1 core practice area into a headless Service App in 5 business days. $6,250 upfront and $6,250 on Day 5 after passing your historical test files. Retainers are optional.',
    includes: [
      'Company Brain: structured, permissioned, version-controlled',
      'Governed Company Harness with deterministic verification',
      'Internal Apps: agent workspace for your team',
      'External Apps: agent interfaces in Slack, Telegram, Discord, email and community',
      'Approval gates with citations',
      'Connectors: email, Drive, Slack, CRM, time and billing',
      '30-day hypercare and full ownership of the stack',
    ],
    cta: 'See pricing',
    ctaUrl: '/pricing',
  },
  {
    id: 'apps',
    name: 'Full AI-Native Firm',
    price: 'From $50,000',
    pricingLogic: 'Starting at $50,000 · Custom scoped · Milestone-based',
    bestFor: 'Firms that want the complete AI-Native App across multiple practice areas',
    purpose:
      'Everything in Track 1 across multiple practice areas, plus a client-facing web portal, internal partner approval cockpit, deep CRM/ERP/accounting integrations, custom SLA and an ongoing lifecycle retainer.',
    includes: [
      'MCP tool, AI Plugin, A2A app or AI Assistant',
      'Separate long-running environment, not a local app',
      'Company Brain as the cog of the product',
      'Machine contracts, scoped permissions, rate limits, idempotency',
      'Audit trail for every automated call',
      'Optional retainer for evals, updates and support',
    ],
    cta: 'See pricing',
    ctaUrl: '/pricing',
  },
] as const

export type Offer = {
  id: 'audit' | 'company' | 'apps'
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
  eyebrow: 'Free AI-Native Ops Diagnostics',
  h2: 'See where your AI-Native Apps stand.',
  body: 'Enter your website. We read your public pages and score the internal systems that run your firm and the external, client-facing layer, then point to the first system to deploy.',
  inputLabel: 'Enter your website URL',
  placeholder: 'yourcompany.com',
  button: 'Run AI-Native Ops Diagnostics',
  heroMicrocopy: 'Free · Readiness plan preview in about 3 minutes (no call required).',
  microcopy: 'Free. We email you the results. No account needed.',
} as const

export const PRICING = {
  h2: 'Start with a free diagnostic. Then build the company or the app.',
  plans: (['audit', 'company', 'apps'] as const)
    .map((id) => OFFERS.find((offer) => offer.id === id))
    .filter((offer): offer is (typeof OFFERS)[number] => Boolean(offer))
    .map((offer) => ({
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
    'Free AI-Native Ops Diagnostics and AI-Native Website Audit. Current pricing for the AI-Native Company build, AI-Native Apps, optional retainers, and Enterprise/Private VPC is on the Pricing page.',
} as const

export const FAQS = [
  {
    q: 'Won’t selling to AI agents cannibalize our billable hours?',
    a: 'It shifts where revenue comes from, it does not remove the work. Agents handle first-pass questions and routine drafting on metered calls; partners keep the judgment, the relationship and the sign-off. Firms typically run Service Apps alongside billable work, then grow the subscription line as clients adopt it. You set the price per call and the tier that includes partner review.',
  },
  {
    q: 'How do we protect liability when an agent calls our expertise?',
    a: 'Every release goes through a partner sign-off gate: the agent drafts, checks citations and routes an Approve · Edit · Reject card in Slack, Teams or Telegram. Responses are scoped to approved precedents in your Company Brain, with an audit trail on every call. Nothing external is sent without human approval.',
  },
  {
    q: 'Do our clients need special software to subscribe?',
    a: 'No. A Service App is an MCP service their existing AI agent (Claude, ChatGPT, Copilot or a custom harness) can call. Their agent subscribes to your service; the client does not install anything new.',
  },
  {
    q: 'What if AI-native accounting firms start serving our clients directly?',
    a: 'That is already happening. AI-native firms such as Billow (thebillow.ai, backed by Y Combinator and Precursor Ventures) sell bookkeeping, month-end close, accruals and reporting to startups with CPA review on a fixed monthly fee. The answer for an established firm is to productize its own expertise into a Service App so its clients’ AI agents subscribe to it, not to a competitor. AI Agentship installs that Service App in your own infrastructure.',
  },
  {
    q: 'How do we know which offer fits our firm?',
    a: 'Start with the free Service-as-Software Readiness Audit. It names the practice area to launch first as a Service App, the pricing model to use, and whether you should start with Track 1 (5-Day AI-Native Service Firm Sprint) or Track 2 (Full AI-Native Firm). You own the stack either way.',
  },
  {
    q: 'What does the Company Brain deployment include?',
    a: 'Full ingestion and structuring of SOPs, call transcripts, pricing rules, and deal archives into a client-owned Company Brain, permissioned access controls, continuous sync from Drive, Notion, Slack & Telegram, and live MCP integration. Optional retainers cover monitoring, FinOps optimization, schema updates, and quarterly knowledge pruning. Current pricing is on the Pricing page.',
  },
  {
    q: 'Is a retainer required?',
    a: 'No. The retainer is optional for teams with an internal engineer who can maintain sync, prompts, integration credentials, and model routing. You own 100% of the code, workflows, SKILL.md files, Markdown Company Brain, and infrastructure with zero lock-in either way. Current pricing is on the Pricing page.',
  },
  {
    q: 'Where does our sensitive data live?',
    a: 'Your documents never sit on our servers. Everything runs inside your own Google Workspace, n8n/Private VPC environment, and Zero-Data-Retention model APIs.',
  },
  {
    q: 'Who is AI Agentship built for?',
    a: 'We build for expert firms, agencies, and operators scaling Service-as-Software: teams that want to execute complex client work and deliver verified, audit-ready deliverables at machine speed without hiring linear headcount.',
  },
  {
    q: 'Do you fine-tune AI models, or do you build agent workflows?',
    a: 'We do both, and we start with retrieval. Precision RAG on your live Company Brain is included in every deployment. We add Domain Fine-Tuning only when an Agent Job requires deep mastery of specialized vocabulary, complex schemas, or recurring edge-case judgment learned from Slack or Telegram HITL edits, and only where evaluation metrics prove it boosts accuracy or cuts inference cost. Every approval also feeds both your Company Brain playbooks and your model evaluation loops.',
  },
] as const

export const FINAL_CTA = {
  h2: 'Package your expertise. Subscribe your clients’ agents. Own the stack.',
  subheadline:
    'Start with the free Service-as-Software Readiness Audit. It names the practice area to launch first as a Service App, the Whop subscription model to use, and the studio track to take, with partner sign-off on every high-stakes release.',
} as const

// NAVIGATION: 6 items + the primary CTA button.
export const NAV_LINKS = [
  {
    label: 'What We Ship',
    url: '/#pricing',
    children: [
      { label: 'Service Apps for AI Agents', tag: 'TRACK 1 · 5-DAY SPRINT', description: 'Your expertise packaged as a callable service your clients’ AI agents subscribe to.', url: '/#pricing' },
      { label: 'Full AI-Native Firms', tag: 'TRACK 2 · FULL LIFECYCLE', description: 'Complete commercial software or firm operating systems, internal and external.', url: '/#pricing' },
    ],
  },
  {
    label: 'Audits',
    url: '/diagnostics',
    children: [
      { label: 'Service-as-Software Audit', tag: '3 MIN · WEB + MCP', description: 'Find your first Service App, pricing model and studio track. Also callable as an MCP tool.', url: '/#audit' },
      { label: 'AI-Native Website Audit', tag: 'AGENT-READABILITY · MCP', description: 'Checks llms.txt, MCP readiness and how agents read your site.', url: '/diagnostics/ai-native-website' },
    ],
  },
  {
    label: 'Sell Your Expertise',
    url: '/#thesis',
    children: [
      { label: 'The Service-as-Software Thesis', tag: 'THE THESIS', description: 'How firms turn proprietary judgment into recurring agent subscriptions.', url: '/#thesis' },
      { label: 'Monetize via Whop', tag: 'SECONDARY LAYER', description: 'Launch subscriptions, trials and access keys without building billing code.', url: '/#revenue-model' },
      { label: 'License Data via micro1', tag: 'DATA PARTNERSHIP', description: 'Turn proprietary or historical datasets into AI lab data partnerships.', url: '/#data-partnerships' },
    ],
  },
  { label: 'Who We Serve', url: '/who-we-serve' },
  { label: 'Pricing', url: '/pricing' },
  {
    label: 'For Agents',
    url: '/skills',
    children: [
      { label: 'Connect via MCP', tag: 'STREAMABLE HTTP', description: 'Copy our JSON MCP server config and connect your agent.', url: '/skills#mcp' },
      { label: 'Email Darla', tag: 'AGENT PRODUCT LEADER', description: 'darla-agent@agentmail.to - research, niche validation and blueprints by email.', url: '/darla' },
      { label: 'Live MCP Manifest', tag: 'DISCOVERY', description: 'The MCP manifest endpoint.', url: '/.well-known/mcp.json' },
      { label: 'llms.txt & agents.txt', tag: 'MACHINE-READABLE', description: 'Direct links to the machine-readable docs.', url: '/llms.txt' },
    ],
  },
] as const

// TRUST & GUARDRAILS (claims discipline), 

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

// SERVICES PAGE CONTENT
export const SERVICES = {
  h2: 'What we build',
  body: 'AI-Native Apps on a decision foundation: Internal Apps for your team, External Apps for your clients, and Agent Apps for your clients’ agents, delivered agent-to-human or agent-to-agent. Under them: Company Brain (shared knowledge), Company Harness with the Agent Factory (execution and role minting), Agentic Document Processing (human-grade document work), and AI-Native Websites (the agent-ready front door). Built for service-as-software and AI-native service companies.',
  items: [] as Array<{
    slug: string
    title: string
    price: string
    summary: string
    body: string
    includes: string[]
    cta: string
    ctaUrl: string
    external: boolean
  }>,
} as const

// AI-NATIVE WEBSITE OFFERS (services page)
export const WEBSITE_OFFERS = [
  {
    slug: 'ai-native-website-launch',
    name: 'AI-Native Website Launch',
    price: 'Custom',
    meta: 'quoted in writing after the audit',
    summary: 'The agent interface on your main funnel: discovery files, structured content and one real agent action.',
    includes: [
      'Agent discovery files: llms.txt, agents.txt / agents.json, clean robots.txt',
      'Structured content pass: semantic HTML, unique titles, Organization and FAQ schema',
      'One WebMCP action on your main conversion path (book, quote or intake)',
      'AI-native intake wired into your workflow instead of an inbox',
      'AI-Native Website Audit re-run before handover',
    ],
    cta: 'Run the free AI-Native Website Audit',
    ctaUrl: '/diagnostics/ai-native-website',
    external: false,
    featured: false,
  },
  {
    slug: 'ai-native-website-full',
    name: 'AI-Native Website Full',
    price: 'Custom',
    meta: 'quoted in writing after the audit',
    summary: 'The whole site, not just the front door: every page legible, every conversion path agent-callable.',
    includes: [
      'Everything in Launch',
      'Multi-page pass (up to 10 pages) with per-page schema and metadata',
      'Full WebMCP action set across every conversion path',
      'agents.json with a rich capability and permission map',
      'Jotform AI agent embedded for intake',
      'Monthly readiness re-audit for 90 days',
    ],
    cta: 'Run the free AI-Native Website Audit',
    ctaUrl: '/diagnostics/ai-native-website',
    external: false,
    featured: true,
  },
  {
    slug: 'gtm-agent-workforce',
    name: 'GTM Agent Workforce',
    price: 'Custom',
    meta: 'scoped on the call',
    summary: 'A go-to-market team of agents on top of your AI-native site, running on your Company Brain and Harness.',
    includes: [
      'Lead capture and enrichment agent',
      'Research and account brief agent',
      'Outreach drafting with human approval before anything sends',
      'CRM updates and pipeline reporting',
      'Runs on your Company Brain, Harness and Agent Factory',
    ],
    cta: 'Book the AI-Native Website call',
    ctaUrl: BOOKING_URL,
    external: true,
    featured: false,
  },
] as const

export const ABOUT = {
  h2: 'Forward-Deployed AI-Native Systems Design for document-heavy firms.',
  body:
    'AI Agentship is a Forward-Deployed AI-Native Systems Design Firm led by a Forward-Deployed Architect. We practice Service-as-Software: we embed inside document-heavy firms, identify the single operational bottleneck capping capacity, install an owned Company Brain, Company Harness, and Agent Factory in your environment, and mint domain-trained Agent Jobs to accelerate that constraint. We are not an automation agency, Zapier/n8n workflow shop, or generic SaaS vendor. We build owned AI systems inside your infrastructure. Value is anchored to organizational throughput, revenue capacity per partner, and payroll leverage—never “saving hours on tasks.”',
  metaDescription:
    'About AI Agentship: Forward-Deployed AI-Native Systems Design Firm practicing Service-as-Software. We install Company Brain, Company Harness, and Agent Factory inside your firm, minting governed Agent Jobs at your throughput bottleneck.',
  fddNote: BRAND.fddNote,
  principles: [
    {
      title: 'Service-as-Software, not task automation',
      body: 'We identify the single operational bottleneck capping your capacity and install governed Agent Jobs to clear it—never generic “workflow automation.”',
    },
    {
      title: 'One bottleneck first',
      body: 'We start with the highest-ROI constraint and expand from measured throughput gains, not from an org chart of unused bots.',
    },
    {
      title: 'Premium human design',
      body: 'Conversion design is the foundation. Machine-readable layers make a great site legible; they never replace it.',
    },
    {
      title: 'No false guarantees',
      body: 'We do not promise AI citations, rankings, or revenue. We promise a system humans can buy from and machines can understand.',
    },
    {
      title: 'Humans stay in control',
      body: 'Every sensitive action, outreach, booking, or record change requires explicit human approval and leaves an audit trail.',
    },
    {
      title: 'Owned, not rented',
      body: 'Your brain and agents live in your workspace. Zero platform lock-in. Optional support after handoff if you want it.',
    },
  ],
} as const

// CONTACT
export const CONTACT = {
  h2: 'Start with the throughput diagnostic, or open a scoping call.',
  body:
    'Map your Company Brain with the throughput diagnostic, or open a scoping call at https://cal.com/rajivbhusalapp/ai-native-app-scope to scope a Company Brain, Company Harness, or Agentic Document Processing deployment. You can also tell us about your firm and what you are trying to improve, and we will reply with next steps.',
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

// FRAMEWORK TEMPLATE (Part 4), 

export const FRAMEWORK = {
  eyebrow: 'AI-Native Org Framework',
  h2: 'The build system behind every AI-native organization we ship.',
  body:
    'A one-time kit for founders, operators, and agencies who want to stand up a company brain and agent workforce themselves. It is the same system we use on client builds: structured knowledge, agent-ready pages, MCP tool scaffolds, and human approval gates, packaged so you can run it without us.',
  price: 'Free to join',
  disclaimer:
    'This is the build system behind service-as-software. It does not guarantee revenue, margins, or agent performance.',
  highlights: [
    {
      title: 'Company Brain template',
      body:
        'Structured collections for services, past work, processes, voice, and pricing, with owner fields and a gap list so agents read confirmed facts instead of marketing copy.',
    },
    {
      title: 'Agent workforce patterns',
      body:
        'Job descriptions, review gates, and escalation paths for a first production agent, plus a five-agent roadmap template you can fill in as proof lands.',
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
      title: 'Agent-ready site layer',
      body:
        'Schema, semantic shells, and markdown mirrors so the same facts power your humans, AI assistants, and agents without three content systems.',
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
    'A company brain behind it: services, past work, processes, brand voice, and pricing rules in one maintained place',
    'llms.txt and markdown mirrors so AI fetchers get facts instead of a JavaScript shell',
    'Schema and semantic page shells that pass the Discovery, Data Quality, and Actionability checks',
    'FAQ, services, pricing, and integration pages that answer buyer and machine questions directly',
    'Read-only MCP tools so compatible agents can query your services, pricing, and FAQ',
    'Markdown mirrors of your key pages served through content negotiation (Accept: text/markdown)',
    'Human approval gates on anything sensitive: agents propose, humans approve',
    'A launch and maintenance checklist that keeps all of the above from going stale',
  ],
  frameworksTitle: 'Frameworks behind the build',
  frameworksIntro:
    'Our build system draws on the frameworks shaping how AI-native organizations are designed and governed. Each one maps to a part of the kit.',
  frameworks: [
    {
      title: 'The Agentic Operating Model',
      body:
        'Four interdependent layers, cognitive (specialized agent roles), coordination (how agents hand work off), control (real-time guardrails), and governance (owners, decision rights, audit). Failure in one layer shows up as failure in the others. The kit gives you a build artifact for each layer: skill files, roadmap, thresholds, and owner fields.',
      source: 'Layer structure as described in California Management Review (2026)',
    },
    {
      title: 'Human-on-the-loop supervision',
      body:
        'Approving every action by hand collapses under volume. Mature teams set boundaries and thresholds up front, let routine work run, and escalate only what crosses a line. Sensitive actions (sends, payments, record changes) still require explicit human approval.',
      source: 'Supervision-by-exception pattern from current agent governance research',
    },
    {
      title: 'One workflow first',
      body:
        'Proven org design: pick the highest-frequency, best-documented workflow, ship one production agent to it, and expand only after it runs. Our roadmap encodes this as 30, 60, and 90-day phases instead of an org chart of unused bots.',
      source: 'The sequencing used on every AI Agentship client build',
    },
    {
      title: 'The seven-collection company brain',
      body:
        'Services, past work and cases, processes and SOPs, ICP and objections, brand voice, pricing and policies, client history. Seven canonical collections give agents confirmed facts to read instead of marketing copy, and make gaps visible as missing files rather than silent hallucination.',
      source: 'The collection model our AI-Native Ops Diagnostics scores against',
    },
    {
      title: 'Agent-ready site layer (Discovery, Data Quality, Actionability)',
      body:
        'The evaluation model behind our free audits: can machines find your pages, is the data there and correct, and can they act on it. The checklist in the kit lets you self-audit before and after launch without us.',
      source: 'The scoring model behind both AI Agentship audits',
    },
    {
      title: 'Guardrails and delegated decision rights',
      body:
        'Every agent gets a written charter: what it may read, what it may do, which thresholds it may not cross alone, and who owns it. Delegated authority without written boundaries is how agents become organizational orphans.',
      source: 'Decision-rights framing from current agentic operating model research',
    },
  ],
  audience: [
    'Service firm founders',
    'Operations leaders',
    'Agency owners',
    'Consulting partners',
    'Professional services teams',
  ],
} as const

// COMPANY BRAIN (approved knowledge base for Ask AI + MCP), 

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
      'AI Agentship builds AI-Native Apps for service firms: internal apps for your team, external apps for your clients, and agent apps that your clients’ agents can call. The foundation is a decision foundation: data and documents become verified decisions, and delivery around them is run by agents. Start with the free AI-Native Ops Diagnostics or the free AI-Native Website Audit. Current pricing for the AI-Native Company build, AI-Native Apps, and optional retainers is on the Pricing page.',
    source: '/company.md',
    keywords: ['what', 'does', 'ai', 'agentship', 'do', 'about', 'company', 'who', 'we', 'offer', 'build'],
  },
  {
    id: 'who-for',
    question: 'Who is AI Agentship for?',
    answer:
      'Service firms that sell expertise, from 20 to 200 people: consulting, accounting, legal, agencies, regulatory and compliance, IT services and MSPs, BPOs, recruitment and other professional services firms building an agent workforce.',
    source: '/services.md',
    keywords: ['who', 'for', 'audience', 'customer', 'client', 'startup', 'saas', 'ecommerce', 'b2b'],
  },
  {
    id: 'agentic-funnel',
    question: 'What is Service-as-Software?',
    answer:
      'Service-as-Software is AI Agentship’s model: we package your firm’s expertise into Service Apps, callable software your clients’ AI agents subscribe to, with partner sign-off gates on every release and a Company Brain that keeps the rules grounded.',
    source: '/services.md',
    keywords: ['agentic', 'funnel', 'what', 'is', 'definition', 'mean'],
  },
  {
    id: 'pricing',
    question: 'How much does AI Agentship cost?',
    answer:
      'The AI-Native Ops Diagnostics and the AI-Native Website Audit are both free. Paid work comes in two shapes: the AI-Native Company build, internal and external, and AI-Native Apps as an AI product. Optional retainers cover support and partnership, and Enterprise or Private VPC programs are quoted separately. The full breakdown is at aiagentship.com/pricing, and you can book a scoping call at https://cal.com/rajivbhusalapp/ai-native-app-scope to scope any engagement.',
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
      'llms.txt is a markdown file, published at /llms.txt, that helps AI systems discover and understand the important pages on a website. AI Agentship generates and maintains it as part of every AI-Native Website build.',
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
      'Yes. We can retrofit an existing website or build a new one, depending on the platform and scope. The free AI-Native Website Audit is the fastest way to find out which path fits.',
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
      'After launch, we review how AI assistants comprehend your site, monitor issues, and recommend improvements. Every AI-Native Website build includes a 30-day post-launch AI visibility review; managed systems include continuous reporting and iteration.',
    source: '/faq.md',
    keywords: ['after', 'launch', 'post', 'support', 'review', 'monitor', 'maintenance'],
  },
  {
    id: 'contact',
    question: 'How do I get started?',
    answer:
      'Start with the free AI-Native Ops Diagnostics at aiagentship.com/diagnostics/ai-native-ops. Book a 15-minute scoping call at https://cal.com/rajivbhusalapp/ai-native-app-scope to scope a deployment, or use the contact page.',
    source: '/contact.md',
    keywords: ['start', 'get', 'started', 'contact', 'book', 'call', 'hire', 'talk', 'reach'],
  },
  {
    id: 'fdo',
    question: 'What is a Forward-Deployed Architect?',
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
    question: 'How do I book 15-minute scoping call?',
    answer:
      'Book a 15-minute scoping call at https://cal.com/rajivbhusalapp/ai-native-app-scope. We review your audit results, confirm which engagement fits, and send a written scope with pricing.',
    source: '/contact.md',
    keywords: ['book', 'call', 'strategy', 'meeting', 'scoping-call', 'calendar', 'schedule', 'talk', 'consultation'],
  },
  {
    id: 'industries',
    question: 'Which industries does AI Agentship work with?',
    answer:
      'Professional service firms that sell expertise: consulting, accounting, legal, agencies, regulatory and compliance, IT services and MSPs, BPOs, recruitment, and other firms with complex documents and high-value decisions where being understood correctly matters.',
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


