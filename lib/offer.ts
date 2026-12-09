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

export const COMPANY_HARNESS_PRICING = {
  h2: '3 distinct core infrastructure offers',
  body: 'Company Brain, Company Harness, and Agentic Document Processing are separate pillars. Every engagement is a custom deployment into your infrastructure, never a self-serve SaaS subscription, and the foundation for a service-as-software or AI-Native service company. Clients own code, SKILL.md, Markdown, and infrastructure. Direct pass-through API/compute billing. Zero token markup.',
  tiers: [
    {
      name: 'Company Brain Deployment',
      badge: 'MOST POPULAR · ZERO MIGRATION',
      price: '$2,500 one-time deployment + optional $500/mo FinOps Care',
      meta: '5-7 Business Days',
      body: 'Fixed-scope Company Brain infrastructure. Full ingestion and structuring into a client-owned Company Brain.',
      bestFor: 'Firms needing verified institutional truth across SOPs, call transcripts, pricing rules, deal archives, and existing Drive, Notion, Slack, and Telegram sources.',
      monthly: 'FinOps Care ($500/mo, optional): continuous pipeline monitoring, token/compute FinOps optimization, schema updates, and quarterly knowledge pruning. Skip it if you have an internal engineer.',
      popular: true,
      includes: [
        'Full ingestion & structuring of SOPs, call transcripts, pricing rules, and deal archives into a client-owned Company Brain',
        'Permissioned folder/department access controls + automated continuous sync from Google Drive, Notion, Slack, and Telegram',
        'Live MCP integration so Claude, ChatGPT, and internal operators query verified company truth immediately',
        'Optional FinOps Care: continuous pipeline monitoring, token/compute FinOps optimization, schema updates, quarterly knowledge pruning',
        '5-7 business day turnaround',
        'Zero migration off existing tools',
        'Exact Deliverable Boundaries: includes up to 10 connected sources (Google Drive, Notion, Slack/Telegram), up to 100 core SOPs/playbooks/transcripts structured into Markdown + Graph memory, department permission rules, and 5 live MCP integrations, delivered in 5-7 business days',
      ],
      cta: 'Map Your Company Brain (60s Audit) →',
    },
    {
      name: 'Company Harness & Agent Factory',
      badge: 'FULL 8-LAYER RUNTIME',
      price: 'Custom Scope',
      meta: 'Scoped via 60s Harness Audit · 7-14 Business Days',
      body: 'Departmental AI workforce on a governed 8-layer runtime. Company Harness is separate from Company Brain and ADP.',
      bestFor: 'Teams minting 1 to 4+ departmental Domain-Trained Expert Agents with private sandboxed compute, MCP, deterministic verification, FinOps, and Slack & Telegram approvals.',
      monthly: 'Custom maintenance, governance, FinOps, and forward-deployed engineering scope. Direct pass-through API/compute billing.',
      popular: false,
      includes: [
        'Everything in Company Brain, plus private Sandboxed Agent Computer deployment on client-owned VPC/cloud',
        'The Agent Factory + custom SKILL.md playbooks for 1 to 4+ departmental Domain-Trained Expert Agents',
        'Model Router: multi-model routing, frontier + private open weights',
        'Governed MCP tool mesh',
        'Interactive Slack & Telegram Human-in-the-Loop approval gates with per-task FinOps telemetry',
        '8-layer Company Harness runtime, deterministic verification, evaluation, audit logs, and role minting',
      ],
      cta: 'Scope Your Company Harness (60s Audit) →',
    },
    {
      name: 'Agentic Document Processing / ADP',
      badge: 'HIGH-STAKES DOCUMENT ENGINE',
      price: 'Custom Volume / Pipeline Scope',
      meta: 'Scoped via 60s Document Audit · 5-10 Business Days',
      body: 'Standalone or add-on human-grade visual document engine. Separate from Company Brain and Company Harness.',
      bestFor: 'Finance, PE/VC, legal, accounting, insurance, audit, and data-room teams needing messy PDFs, scans, tables, contracts, invoices, and tie-outs.',
      monthly: 'Custom volume / pipeline scope. Slack & Telegram exception review before data hits ERP or diligence pack.',
      popular: false,
      includes: [
        'Human-grade visual parsing for dense PDFs, scanned contracts, multi-column financial statements, invoices, and 500-page data rooms',
        'Clickable PDF bounding-box citations mapped to every extracted field',
        'Deterministic math tie-outs, cross-document exception detection, and structured database/JSON export',
        'Slack & Telegram exception review cards before data hits your ERP or diligence pack',
      ],
      cta: 'Audit Your Document Workflow (60s) →',
    },
  ],
  financialFootnote: 'Clients own 100% of code, SKILL.md files, Markdown Company Brain, and infrastructure. Direct pass-through API/compute billing. Zero token markup.',
} as const

export const BUILD_PRICE = '$10,000'
export const BUILD_TIER_LABEL = 'ADP Production Harness'
export const FOUNDING_COHORT_PRICE = '$5,000'
export const DELIVERY_DAYS = 14

export const ADP_PRICING = {
  h2: 'Document-to-Decision Infrastructure. 100% Owned by Your Firm.',
  body:
    'We turn recurring document bottlenecks into auditable, machine-speed delivery systems inside your existing stack, with zero monthly vendor lock-in.',
  tiers: [
    {
      name: 'Company Brain Deployment',
      badge: 'FOUNDATION LAYER',
      bestFor: 'Growing agencies, consulting practices, and service teams (5-25 staff) whose SOPs, schemas, and pricing rules are scattered across docs and need a structured foundation before workflow automation.',
      upfront: '$2,500 one-time',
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
      badge: 'MOST POPULAR · 14-DAY DELIVERY',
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
        '14-Day Delivery Guarantee: Live in 14 days or we keep working free until it runs',
      ],
      cta: '60s document workflow audit',
    },
    {
      name: 'Enterprise & Private VPC Harness',
      badge: 'REGULATED & MULTI-WORKFLOW',
      bestFor: 'Biotech & Healthcare, Defense Tech & Contractors, Manufacturing, Automotive supply chains, Agritech exporters, Natural Resources & Mining, Energy & Utilities, Clinical Research Organizations (CROs) & Pharma, and multi-fund M&A teams requiring Private VPC security.',
      upfront: '$20,000 to $50,000',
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
export const SITE_UPDATED = '2026-12-06'
export const absoluteUrl = (path = '/') => new URL(path, SITE_ORIGIN).href

export const BRAND = {
  name: 'AI Agentship',
  founderRole: 'Founder',
  headline: 'Stop losing billable hours in the gaps between client requests, delivery, and invoicing.',
  headlineVariations: [
    'Stop losing billable hours in the gaps between client requests, delivery, and invoicing.',
    'Recover billable hours. Prevent revenue leakage. Get paid faster.',
    'BILLABLE-HOUR RECOVERY · CLIENT-TO-CASH OPERATING SYSTEM',
  ],
  subheadline:
    'AIagentship builds AI-native operating systems for service firms. We turn scattered client requests, documents, approvals, project updates, and scope changes into structured workflows your team and your AI agents can execute.',
  corePromise: 'Recover billable hours, prevent revenue leakage, and get paid faster.',
  heroEyebrow: 'BILLABLE-HOUR RECOVERY · CLIENT-TO-CASH OPERATING SYSTEM',
  fddNote:
    'Forward Deployed Operators are specialists who embed directly in client workflows to extract unwritten tribal knowledge, codify domain edge cases into SKILL.md playbooks, and train task-specific agents rather than shipping generic prompt wrappers.',
  proofLine:
    'Built for B2B consulting, agencies, and professional services firms (5-50 people) ready to deliver their service at scale.',
  metaDescription:
    'AI Agentship builds AI-native operating systems for service firms. Recover billable hours, prevent scope and revenue leakage, and get paid faster with Forward Deployed Operators, a Company Brain, an 8-Layer Company Harness, and human approval. Start with the Billable-Hour Leak Audit.',
  category: 'AI consulting',
  positioningNote:
    'AI Agentship builds AI-native operating systems for service firms that bill for expertise. We help firms recover billable hours, prevent revenue leakage, and get paid faster by connecting client requests, documents, approvals, delivery, scope changes, billing, and collections. Forward Deployed Operators train Domain-Trained Expert Agents on an owned Company Brain inside an 8-Layer Company Harness and Agent Factory. Agentic Document Processing handles messy real-world documents. Task-and-workflow training loops plus Slack and Telegram Human-in-the-Loop calibration make every agent sharper with each run. AI Departments, not AI Employees.',
} as const
export const CATEGORY_LANGUAGE = [
  'AI-native organization',
  'company brain',
  'company harness',
  'agent factory',
  'domain-trained expert agents',
  'forward deployed operators',
  'agentic document processing',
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
export const BOOKING_URL = 'https://cal.com/rajivbhusalapp/scopingcall'
  // Agent Workforce Kit (paid, $350).
export const WORKFORCE_KIT_URL = '/ai-native-org'
export const ORG_BUILD_URL = '/pricing'
export const CTAS = {
  primary: { label: 'Find My Billable-Hour Leaks', url: '/audits/revenue/billable-hour-leak' },
  secondary: { label: 'Explore the File System', url: '/workflows' },
  auditRun: { label: 'Run free audit', url: '/audits/revenue/billable-hour-leak' },
  agentReadyAudit: { label: 'Billable-Hour Leak Audit', url: '/audits/revenue/billable-hour-leak' },
  sprint: { label: 'Get an Agent-Ready Build', url: '/services#ai-native-org-build' },
  booking: { label: 'Book a Scoping Call', url: BOOKING_URL },
  kit: { label: 'Get the Agent Workforce Kit ($350)', url: WORKFORCE_KIT_URL },
} as const


// HOMEPAGE SECTIONS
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
  h2: 'One Company Brain. One Company Harness. Human-grade document work.',
  body:
    'AI Agentship deploys a governed Company Brain, an 8-Layer Company Harness with the Agent Factory, and Agentic Document Processing inside your existing stack. Forward Deployed Operators extract your domain knowledge, train Domain-Trained Expert Agents, and keep humans at every high-stakes approval.',
  pillars: [
    {
      title: 'Company Brain',
      summary: 'Shared, permissioned, version-controlled knowledge for every agent, with zero forced migration off Drive, Notion, or Slack.',
      icon: 'context',
    },
    {
      title: 'Company Harness & Agent Factory',
      summary: 'Model Router, Precision RAG, targeted fine-tuning, sandboxed compute, MCP tools, SKILL.md packs, deterministic verification, and Slack or Telegram approval gates.',
      icon: 'agent',
    },
    {
      title: 'Agentic Document Processing',
      summary: 'Human-grade visual parsing of messy PDFs, tables, contracts, invoices, and data rooms with bounding-box citations and tie-outs.',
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
  h2: "What’s included in an Agent-Ready Website Build.",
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
    'start_company_brain_audit',
    'start_company_harness_audit',
    'start_document_workflow_audit',
    'start_agent_factory_audit',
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
    cta: CTAS.auditRun.label,
    ctaUrl: CTAS.auditRun.url,
  },
  {
    id: 'org-audit',
    name: 'AI-Native Org Audit',
    price: 'Free',
    pricingLogic: 'Free · plan delivered by email',
    bestFor: 'Firms that want a plan for a company brain and an agent workforce',
    purpose:
      'Enter your website and get a plan for the company brain and agent workforce your business needs, and where to start. We email you the blueprint.',
    includes: [
      'Readiness scores across knowledge, workflows, tools, team and governance',
      'Workflow map with automation potential and estimated hours saved',
      'Company Brain map: seven collections, what exists and what only you can supply',
      'A department map: which departments apply and which agents stem from them',
      'A designed agent team with owners, review gates, skills and suggested tools',
      'A 14-day start-here roadmap aligned to the Foundation Build',
    ],
    cta: CTAS.primary.label,
    ctaUrl: CTAS.primary.url,
  },
  {
    id: 'org-build',
    name: 'AI-Native Org Foundation Build',
    price: '$2,500 one time',
    pricingLogic: 'One-time fee · 14 days',
    bestFor: 'B2B consulting and professional services firms',
    purpose:
      'Your company brain plus your first production agent, wired into the tools you already use and owned 100% by your team. Fixed $2,500, delivered in 14 days. We stay on it until your first agent runs, then hand the whole system to your team.',
    includes: [
      'Version-controlled Company Brain (Markdown repo) in your own GitHub, Notion, or Claude Code workspace',
      '1 Production Operator Agent (live and wired) with executable skill.md files and MCP/API tool connectors',
      'Human-in-the-loop approval gates with Slack/email review checkpoints and audit logs',
      '5-Agent expansion roadmap with tool dependencies and build order',
      '90-minute team handoff and maintenance SOP',
      '100% owned infrastructure, zero monthly lock-in',
    ],
    cta: 'AI-Native Org Build',
    ctaUrl: ORG_BUILD_URL,
    external: true,
  },
  {
    id: 'org-build-full',
    name: 'AI-Native Org Full Build',
    price: 'From $10,000',
    pricingLogic: 'Scoped project · multi-week',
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
    id: 'enterprise',
    name: 'AI-Native Org Enterprise',
    price: 'From $25,000',
    pricingLogic: 'Scoped engagement · multi-phase',
    bestFor: 'Firms rolling out AI-native operations across every department',
    purpose:
      'A company brain and agent workforce across your whole organization, with custom integrations, governance, and a rollout plan for every team. Scoped to your operation, built in phases.',
    includes: [
      'Everything in the Full Build',
      'Company brain and agent teams across every department',
      'Custom MCP/CRM integrations into your existing stack',
      'Governance, approval gates, and audit logging for the whole org',
      'Rollout plan with per-team handoff and training',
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
    pricingLogic: 'One-time purchase',
    bestFor: 'Teams that want to build their own agent workforce',
    purpose:
      'The prompts and templates behind an agent team, ready to adapt. Run it yourself.',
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
    pricingLogic: 'Project fee · 1 week',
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
      'review and approval on every sensitive step',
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
  id: 'audit' | 'org-audit' | 'org-build' | 'org-build-full' | 'enterprise' | 'kit' | 'build' | 'full-build' | 'funnel' | 'managed'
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
  plans: (['enterprise', 'org-build', 'kit'] as const)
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
    'Free Agent-Ready Audit. See how AI assistants read your site and what to fix first. The AI-Native Org Build is $2,500 one time, delivered in about two weeks. Rolling out across every team? Enterprise engagements start at $25,000. Prefer to build it yourself? Get the Agent Workforce Kit ($350).',
} as const

export const FAQS = [
  {
    q: 'How do we know which offer fits our firm?',
    a: 'Start with the 60s Company Brain Audit. Company Brain deployment is $2,500 one-time plus a $500/mo FinOps, Sync & Governance Retainer, delivered in 5-7 business days. Company Harness & Agent Factory and Agentic Document Processing are scoped separately through their own 60s audits.',
  },
  {
    q: 'What does the Company Brain deployment include?',
    a: 'Full ingestion and structuring of SOPs, call transcripts, pricing rules, and deal archives into a client-owned Company Brain, permissioned access controls, continuous sync from Drive, Notion, Slack & Telegram, and live MCP integration. The $500/mo retainer covers monitoring, FinOps optimization, schema updates, and quarterly knowledge pruning.',
  },
  {
    q: 'Is the $500/month FinOps retainer required?',
    a: 'The retainer is optional for teams with an internal engineer who can maintain sync, prompts, integration credentials, and model routing. You own 100% of the code, workflows, SKILL.md files, Markdown Company Brain, and infrastructure with zero lock-in either way.',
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
    a: 'We do both, and we start with retrieval. Precision RAG on your live Company Brain is included in every deployment. We add Domain Fine-Tuning only when a workflow requires deep mastery of specialized vocabulary, complex schemas, or recurring edge-case judgment learned from Slack or Telegram HITL edits, and only where evaluation metrics prove it boosts accuracy or cuts inference cost. Every approval also feeds both your Company Brain playbooks and your model evaluation loops.',
  },
] as const

export const FINAL_CTA = {
  h2: 'Make your business easy for humans to buy from and AI agents to understand.',
  subheadline:
    "Start with an Agent-Ready Audit. We’ll show you where your site is unclear, what to fix, and how to prepare it for AI-assisted buyers and agents.",
} as const

// NAVIGATION
export const NAV_LINKS = [
  {
    label: 'What We Ship',
    url: '/what-we-ship/company-brain',
    children: [
      { label: 'Company Brain', tag: 'PILLAR 01 · SHARED MEMORY', description: 'The shared institutional knowledge used by every agent in your firm.', url: '/what-we-ship/company-brain' },
      { label: 'Company Harness', tag: 'PILLAR 02 · CORE RUNTIME', description: 'Sandboxed compute, Model Router, MCP tool mesh, and the Agent Factory that mints departmental AI analysts.', url: '/what-we-ship/company-harness' },
      { label: 'Precision RAG & Fine-Tuning', tag: 'CAPABILITY · RAG + MODEL', description: 'Hybrid RAG on live Company Brain truth, paired with custom model fine-tuning when industry terminology, edge cases, and house style demand it.', url: '/what-we-ship/fine-tuning' },
      { label: 'Agentic Document Processing', tag: 'PILLAR 03 · DOCUMENT ENGINE', description: 'The visual parsing layer where agents handle messy PDFs and data rooms like humans, so everything works.', url: '/what-we-ship/document-processing' },
      { label: 'Agent Factory', tag: 'MINT · EVAL · DEPLOY', description: '100 departmental use cases across 25 departments, each with its job, sources, tools, approval gate, and metric.', url: '/agent-factory' },
      { label: 'AI Departments', tag: 'ROLE-BY-ROLE OPERATING MODEL', description: 'Every department equipped with a Domain-Trained Expert Agent inside one Company Harness.', url: '/ai-departments' },
    ],
  },
  {
    label: 'Audits',
    url: '/audits',
    children: [
      { label: 'Billable-Hour Leak Audit', tag: 'START HERE · REVENUE LEAK', description: 'Where revenue leaks between work delivered and cash collected.', url: '/audits/revenue/billable-hour-leak' },
      { label: 'Client Input & Intake Audit', tag: 'REVENUE LEAK', description: 'Why client work stalls before it starts.', url: '/audits/revenue/client-input-intake' },
      { label: 'Scope & Margin Leak Audit', tag: 'REVENUE LEAK', description: 'How much out-of-scope work you do for free.', url: '/audits/revenue/scope-margin-leak' },
      { label: 'Delivery & Deadline Risk Audit', tag: 'REVENUE LEAK', description: 'Why deadlines slip and work gets redone.', url: '/audits/revenue/delivery-deadline-risk' },
      { label: 'All Audits', tag: 'HUB', description: 'Revenue leak audits plus the technical Company Brain, Harness, Agent Factory, Document, and AI-Ready Site audits.', url: '/audits' },
    ],
  },
  { label: 'Workflows', url: '/workflows' },
  { label: 'Who We Serve', url: '/who-we-serve' },
  { label: 'Pricing', url: '/pricing' },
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
  body: 'Three pillars, deployed inside your infrastructure: Company Brain (shared knowledge), Company Harness with the Agent Factory (execution and role minting), and Agentic Document Processing (human-grade document work). Built for service-as-software and AI-Native service companies.',
  items: [
    {
      slug: 'ai-native-org-build',
      title: 'AI-Native Org Foundation Build',
      price: '$2,500 one time',
      summary: 'Your company brain plus your first production agent, wired into the tools you already use and owned 100% by your team.',
      body: '',
      includes: [
        'Version-controlled Company Brain in your own GitHub, Notion, or Claude Code workspace',
        '1 Production Operator Agent, live and wired, with skill files and MCP/API connectors',
        'Human-in-the-loop approval gates with Slack or email review checkpoints and audit logs',
        '5-Agent expansion roadmap with tool dependencies and build order',
        '90-minute team handoff and a maintenance SOP your team can run',
        '100% owned infrastructure, zero monthly lock-in',
      ],
      cta: CTAS.booking.label,
      ctaUrl: CTAS.booking.url,
      external: true,
    },
    {
      slug: 'agent-workforce-kit',
      title: 'Agent Workforce Kit',
      price: '$350 one time',
      summary: 'The prompts and templates behind an agent team, ready to adapt.',
      body: 'Prompts and templates for an agent team, ready to adapt to your company.',
      includes: [
        'Prompts and templates for a starter agent team',
        'Structure you can adapt to your company brain',
      ],
      cta: 'Get the Agent Workforce Kit ($350)',
      ctaUrl: WORKFORCE_KIT_URL,
      external: true,
    },
  ],
} as const
export const ABOUT = {
  h2: 'Forward Deployed Operators building Domain-Trained Expert Agents.',
  body:
    'AI Agentship embeds Forward Deployed Operators inside client workflows to extract unwritten tribal knowledge, codify edge cases into SKILL.md playbooks, and train task-specific Domain-Trained Expert Agents. We deploy Company Brain, an 8-Layer Company Harness with the Agent Factory, and Agentic Document Processing as custom systems inside your infrastructure. The goal is not another subscription; it is the foundation for a service-as-software model or an AI-Native service company: delivery that scales like a product, not like a payroll. Task-and-workflow training loops plus Slack and Telegram Human-in-the-Loop calibration make every agent sharper with each run. You own the code, the playbooks, the Markdown Company Brain, and the infrastructure. Every site we touch still has to convert humans; every agent we ship still has an approval gate.',
  metaDescription:
    'About AI Agentship: Forward Deployed Operators building Domain-Trained Expert Agents with Company Brain, an 8-Layer Company Harness and Agent Factory, Agentic Document Processing, and Slack/Telegram HITL calibration.',
  fddNote: BRAND.fddNote,
  principles: [
    {
      title: 'Knowledge before automation',
      body: 'Agents act from a maintained company brain: services, past work, processes, voice, and pricing. No brain, no workforce.',
    },
    {
      title: 'One workflow first',
      body: 'We start with the highest-ROI job and expand from measured results, not from an org chart of unused bots.',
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
  h2: 'Start with the 60-second audit, or open a scoping call.',
  body:
    'Map your Company Brain with the 60s audit, or open a scoping call at https://cal.com/rajivbhusalapp/scopingcall to scope a Company Brain, Company Harness, or Agentic Document Processing deployment. You can also tell us about your firm and what you are trying to improve, and we will reply with next steps.',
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
      source: 'The collection model our AI-Native Org Audit scores against',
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
      'The AI-Native Org Audit and the Agent-Ready Website Audit are both free. The AI-Native Org Build is $2,500 one time, delivered in about two weeks, with optional monthly support after delivery. Book a 15-minute scoping call at https://cal.com/rajivbhusalapp/scopingcall to scope any engagement.',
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
      'Start with the free AI-Native Org Audit at aiagentship.com/ai-native-org-audit, or the free Agent-Ready Website Audit at aiagentship.com/audit. Book a 15-minute scoping call at https://cal.com/rajivbhusalapp/scopingcall to scope the AI-Native Org Build, or use the contact page.',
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
    question: 'How do I book 15-minute scoping call?',
    answer:
      'Book a 15-minute scoping call at https://cal.com/rajivbhusalapp/scopingcall. We review your audit results, confirm which engagement fits, and send a written scope with pricing.',
    source: '/contact.md',
    keywords: ['book', 'call', 'strategy', 'meeting', 'scoping-call', 'calendar', 'schedule', 'talk', 'consultation'],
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


