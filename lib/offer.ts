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

// Top four high-velocity verticals: where leakage shows up first.
export const HIGH_VELOCITY_VERTICALS = [
  {
    name: 'Fractional Service Firms',
    example: 'unbilled advisory scope, stalled client financial/ops document intake, retainer overages and WIP write-offs',
    href: '/who-we-serve/accounting-tax-audit',
  },
  {
    name: 'Boutique Life-Sciences, Regulatory & Clinical Consultancies',
    example: 'FDA/EMA dossier revision loops, 500-page document processing, audit-ready citations',
    href: '/who-we-serve/biotech-healthcare',
  },
  {
    name: 'Engineering, Architecture & Environmental Consultancies',
    example: 'unbilled change orders, delayed milestone approvals',
    href: '/who-we-serve/architecture-engineering-infrastructure',
  },
  {
    name: 'GTM, Growth and RevOps Agencies',
    example: 'Slack scope creep against signed SOWs, unbilled campaign/stack iterations',
    href: '/who-we-serve/digital-creative-agencies',
  },
] as const

export const COMPANY_HARNESS_PRICING = {
  h2: 'Two ways to put agents to work. One platform you own.',
  body: 'Start with a free diagnostic. Then choose RECOVER to get back the billable revenue you already earned, or DELIVER to run a department at software speed. Both run on the same Company Brain and governed Harness, and you own the stack.',
  tiers: [
    {
      name: '01 // Recovery Map',
      badge: 'FASTEST ROI · START HERE · 2 WEEKS',
      price: '$10,000',
      meta: 'Credited 100% toward your Sprint',
      body: 'We read your time, billing, WIP, AR, and documents, then rank every leak in dollars. You get a baseline, a client-level leak list, and a 90-day recovery plan you can run with or without us.',
      bestFor: 'Firms that feel the leak but cannot see it, or need a board-ready number before committing.',
      monthly: 'No retainer. Credited 100% toward a Sprint started within 30 days. You keep the plan either way.',
      popular: false,
      includes: [
        'Twelve-month baseline on realization, WIP, write-offs, DSO, and lockup',
        'Ranked leak list by client, matter, and partner',
        'Estimated annual dollars at risk and recoverable',
        'Recommended first workflow with an expected range',
        '90-day recovery plan and KPI targets',
        'Read-only data access, NDA, and deletion on request',
      ],
      cta: 'Start with the Free Leak Scan →',
      href: '/diagnostics/billable-hour-leak',
    },
    {
      name: '02 // Recovery Sprint',
      badge: 'CORE OFFER · LIVE IN 2–4 WEEKS',
      price: 'From $25,000',
      meta: 'One leak, one workflow, measured',
      body: 'We deploy one recovery workflow (scope-guard, client-input recovery, or billing readiness) on your existing stack, with a dashboard and a weekly recovery review. Live in 2 to 4 weeks.',
      bestFor: 'Firms with a visible leak and a partner who can sponsor a 30-day project.',
      monthly: 'Optional success share on recovered cash. 50% deposit to start. If the Map does not show at least 3× the Sprint fee in recoverable dollars, we tell you not to buy.',
      popular: true,
      includes: [
        'One recovery workflow from the RECOVER line',
        'Company Brain setup on your existing Drive, Notion, or Slack',
        'Connectors to your time, billing, and document systems',
        'Slack or Telegram approval cards with citations',
        'Baseline, dashboard, and weekly recovery review',
        'Thirty-day hypercare and SKILL.md retraining',
        'Full repo and infrastructure ownership',
      ],
      cta: 'Book the Recovery Plan call →',
      href: 'https://cal.com/rajivbhusalapp/ai-recovery-plan-call',
    },
    {
      name: '03 // Recovery Desk',
      badge: 'ONGOING · 12-MONTH TERM',
      price: 'From $7,500/mo',
      meta: 'Plus a capped success share',
      body: 'We run two to four recovery agents across intake, scope, billing, and collections, review the recovered dollars monthly, and keep retraining from your approvals.',
      bestFor: 'Firms that want the leak managed for them, not another tool to run.',
      monthly: 'Success share of 8–12% of recovered cash, capped. Harness Runtime included.',
      popular: false,
      includes: [
        'Two to four recovery workflows operated for you',
        'Monthly recovery review with your CFO or COO',
        'Continuous SKILL.md and eval retraining',
        'Connector and runtime monitoring',
        'Quarterly baseline re-measurement',
        'HITL approval gates on every high-stakes action',
      ],
      cta: 'Book the Recovery Plan call →',
      href: 'https://cal.com/rajivbhusalapp/ai-recovery-plan-call',
    },
  ],
  runtime: {
    name: 'Managed Harness Runtime & Telemetry',
    price: '$500/month',
    included: 'Includes up to 100M orchestrated tokens per month. Covers continuous SKILL.md retraining from Slack or Telegram HITL edits, MCP connector uptime, deterministic verification, FinOps caching and routing optimization, and 80% spend alerts.',
    overage: [
      { range: '0 to 100M tokens', price: 'Included in $500/mo' },
      { range: '100M to 500M tokens', price: '$5.00 per 1M tokens' },
      { range: '500M to 2B tokens', price: '$2.50 per 1M tokens' },
      { range: '2B+ tokens', price: '$1.00 per 1M tokens' },
    ],
    includes: [
      'Continuous SKILL.md and golden eval retraining whenever your team clicks Approve, Edit, or Reject in Slack or Telegram',
      'FinOps optimization: prompt caching, model routing, and context pruning to minimize your direct LLM provider bill',
      '24/7 connector, MCP, and sandboxed runtime health monitoring',
      'FinOps spend alerts: automatic Slack or Telegram warning at 80% of budget, with an optional hard cap',
      'Agents are the users, so billing follows agent scope and token throughput, not human seats',
    ],
    selfHosted: 'Because you own 100% of the code, the .md Company Brain, and the infrastructure, the managed runtime retainer is optional. Self-host and tune it internally with the documentation and handoff we provide.',
  },
  financialFootnote: 'Zero LLM Provider Markup. Transparent Harness Metering. You connect your own Anthropic, OpenAI, or Google provider accounts and pay raw rates directly. The $500/month Managed Runtime covers the governance layer: deterministic verification, audit logging, MCP connector uptime, and continuous SKILL.md retraining from your team edits.',
  roi: {
    h2: 'In-house AI engineer vs. AI Agentship',
    body: 'Own your agent workforce infrastructure in two weeks without hiring and managing full time engineering headcount.',
    rows: [
      { label: 'Year 1 cost', inHouse: '~$150,000 to $210,000+ (recruiting, salary, benefits)', agentship: '$25,000 to $60,000+ (Sprint + runtime); Desk from $90,000/yr' },
      { label: 'Time to production', inHouse: '3 to 5 months', agentship: 'Live in 2 to 4 weeks for the first recovery workflow' },
      { label: 'Ownership', inHouse: 'Depends on the employment agreement', agentship: '100% client-owned Markdown and code stack' },
      { label: 'Scaling', inHouse: 'Add headcount', agentship: 'Add agent scope and departments' },
    ],
    anchor: 'The $500/month runtime is less than 2 to 3 billable hours a month. The recovery workflows target 10 to 30+ leaked hours across intake, scope creep, and invoicing.',
  },
  faqs: [
    { q: 'What is free?', a: 'The 60-second diagnostics are free: Billable-Hour Leak, Client Input & Intake, Scope & Margin, and Billing & Cash. They return a leak score, an estimated dollars-at-risk range, and a first workflow recommendation. The Recovery Map and every engagement after it are paid.' },
    { q: 'How does the success share work?', a: 'We agree on a baseline from your own twelve months of time, billing, and collections data before the Sprint starts. Recovered dollars are incremental revenue that is both billed and collected, measured against that baseline, excluding rate increases, new clients, and pre-existing WIP that would have been collected anyway. The share is capped, reconciled monthly with your finance lead, and auditable by both sides.' },
    { q: 'Why is there a Recovery Map fee?', a: 'The Map is real work: data access, reconciliation, client-level analysis, and a ranked dollar list. It takes two weeks, and the fee is credited 100% toward a Sprint started within 30 days. Firms that are not ready get a useful plan and stop there with no retainer.' },
    { q: 'What counts as an orchestrated token?', a: 'The meter tracks total tokens routed through the Company Harness governance layer, including cached context reads, inputs, and outputs. Slack alerts fire at 80% of the monthly budget, and a hard cap is optional, so there are no surprise bills.' },
    { q: 'Do we own the system if we cancel the monthly retainer?', a: 'Yes. 100% of the Company Brain, SKILL.md playbooks, and integration code live in your infrastructure with zero vendor lock-in. The managed runtime is optional, and Desk clients can buy out the stack at any time.' },
    { q: 'Do you price by human headcount or seats?', a: 'No. Agents are the users. We scope by agent architecture, departments operated, and orchestrated token throughput, so a solo principal running 500 agents and a 500 person firm running one high stakes billing agent are priced on what the agents actually do.' },
    { q: 'Which firms leak the most, and what does it look like?', a: `The four highest-velocity verticals: ${HIGH_VELOCITY_VERTICALS.map((vertical) => `${vertical.name} (${vertical.example})`).join('; ')}.` },
  ],
} as const

export const DELIVERY_PRICING = {
  h2: 'DELIVER · From people-led to agent-led delivery.',
  body: 'Run one department at software speed. We map the work, deploy two to three domain-trained agents, and charge per department per month, not per seat.',
  tiers: [
    {
      name: '01 // Capacity Map',
      badge: 'START HERE · 1–2 WEEKS',
      price: '$7,500',
      meta: 'Credited toward your Pilot',
      body: 'We map one department: roles, handoffs, documents, tools, cost per task, and the tasks an agent can own. You get a business case, not a brochure.',
      bestFor: 'COOs and department heads who know the team is buried but cannot prove where.',
      monthly: 'No retainer. Credited if you start a Pilot within 30 days.',
      popular: false,
      includes: [
        'Role and task inventory for one department',
        'Cost per completed task and cycle time',
        'Agent candidates ranked by payback',
        'Risk, approval, and data-access map',
        'Pilot success metrics and baseline',
        'One-page business case for the partner group',
      ],
      cta: 'Start with a Free Diagnostic →',
      href: '/diagnostics',
    },
    {
      name: '02 // Delivery Pilot',
      badge: 'CORE OFFER · 6–8 WEEKS',
      price: 'From $30,000',
      meta: '2–3 agents in one department',
      body: 'We deploy two to three agents for one department, such as project delivery, accounting, HR ops, or document processing, on your Company Brain with eval sets and human approval gates.',
      bestFor: 'Firms ready to prove agent-led delivery in one department before a firm-wide rollout.',
      monthly: 'Managed runtime included. Delivery Desk optional after the pilot.',
      popular: true,
      includes: [
        'Two to three domain-trained agents',
        'Department Company Brain and SKILL.md playbooks',
        'Golden evaluation set and HITL feedback loop',
        'Connectors to your existing tools',
        'Slack or Telegram approval cards',
        'Baseline, dashboard, and weekly review',
        'Full repo and infrastructure ownership',
      ],
      cta: 'Book a Delivery Plan call →',
      href: 'https://cal.com/rajivbhusalapp/ai-recovery-plan-call',
    },
    {
      name: '03 // Delivery Desk',
      badge: 'ONGOING · PER DEPARTMENT',
      price: 'From $10,000/mo',
      meta: 'Per department, not per seat',
      body: 'We operate an agent-run department with a monthly capacity commitment, an SLA, continuous retraining, and human approval on high-stakes work.',
      bestFor: 'Firms that want the department managed as a service, not another software license.',
      monthly: 'Twelve-month term. Includes runtime and a monthly task volume.',
      popular: false,
      includes: [
        'Agent-operated department with an SLA',
        'Monthly capacity commitment',
        'Continuous SKILL.md and eval retraining',
        'Human approval gates on high-stakes actions',
        'Monthly outcome report and cost per task',
        'Option to buy the stack at any time',
      ],
      cta: 'Book a Delivery Plan call →',
      href: 'https://cal.com/rajivbhusalapp/ai-recovery-plan-call',
    },
  ],
} as const

export const FREE_DIAGNOSTICS = [
  { name: 'Billable-Hour Leak Scan', href: '/diagnostics/billable-hour-leak', body: 'Unlogged time, unbilled scope, slow invoicing.' },
  { name: 'Client Input & Intake Scan', href: '/diagnostics/client-intake', body: 'Work stalled by missing documents and approvals.' },
  { name: 'Scope & Margin Scan', href: '/diagnostics/scope-margin', body: 'Absorbed revisions and invisible change orders.' },
  { name: 'Billing & Cash Scan', href: '/diagnostics/billing-cash', body: 'Late, incomplete, or disputed invoices.' },
] as const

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
      badge: 'MOST POPULAR · two-week DELIVERY',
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
        'two-week Delivery Guarantee: Live in two weeks or we keep working free until it runs',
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
  headline: 'Stop losing revenue in the gaps between client requests, delivery, and invoicing.',
  headlineVariations: [
    'Stop losing revenue in the gaps between client requests, delivery, and invoicing.',
    'Protect scope. Accelerate delivery. Get paid faster.',
    'REVENUE RECOVERY · CLIENT-TO-CASH OPERATING SYSTEM',
  ],
  subheadline:
    'Professional services firms lose an average of 4.5% of earned revenue to unbilled scope, stalled client inputs, and billing errors (SPI Research, 2025). We deploy AI-native operating systems over your existing stack to protect scope, accelerate delivery, and prepare audit-ready billing evidence - so you bill for the work you already did and get paid faster.',
  corePromise: 'Stop revenue leakage, protect delivery margins, and get paid faster.',
  heroEyebrow: 'BILLABLE-HOUR RECOVERY · CLIENT-TO-CASH OPERATING SYSTEM',
  fddNote:
    'Forward Deployed Operators are specialists who embed directly in client workflows to extract unwritten tribal knowledge, codify domain edge cases into SKILL.md playbooks, and train task-specific agents rather than shipping generic prompt wrappers.',
  proofLine:
    'Built for B2B consulting, agencies, and professional services firms (5-50 people) ready to deliver their service at scale.',
  metaDescription:
    'AI Agentship builds AI-native operating systems for service firms. Recover billable hours, prevent scope and revenue leakage, and get paid faster with Forward Deployed Operators, a Company Brain, an 8-Layer Company Harness, and human approval. Run the free 60-second Revenue Leak Diagnostic, then book the AI Systems Recovery Plan call.',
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
  primary: { label: 'Get My Revenue Recovery Plan (60s) →', url: '/diagnostics/billable-hour-leak' },
  secondary: { label: 'Explore the File System', url: '/workflows' },
  auditRun: { label: 'Get My Revenue Recovery Plan →', url: '/diagnostics/billable-hour-leak' },
  agentReadyAudit: { label: 'Revenue Leak Diagnostic', url: '/diagnostics/billable-hour-leak' },
  sprint: { label: 'Get an AI-Ready Build', url: '/services#ai-native-org-build' },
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
  h2: "What’s included in an AI-Ready Website Build.",
  items: [
    'AI-Ready Site Audit of your current website',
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
      title: 'AI-Ready Site Audit',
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
    'start_billable_hour_audit',
    'open_diagnostic',
    'submit_diagnostic',
  ],
} as const

export const AUDIT_SECTION = {
  eyebrow: 'Free AI-Ready Site Audit',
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
    name: 'AI-Ready Site Audit',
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
      'A two-week start-here roadmap aligned to the Foundation Build',
    ],
    cta: CTAS.primary.label,
    ctaUrl: CTAS.primary.url,
  },
  {
    id: 'org-build',
    name: 'AI-Native Org Foundation Build',
    price: '$2,500 one time',
    pricingLogic: 'One-time fee · Two weeks',
    bestFor: 'B2B consulting and professional services firms',
    purpose:
      'Your company brain plus your first production agent, wired into the tools you already use and owned 100% by your team. Fixed $2,500, delivered in two weeks. We stay on it until your first agent runs, then hand the whole system to your team.',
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
    name: 'AI-Ready Website Build or Retrofit',
    price: 'From $2,500',
    pricingLogic: 'Project fee · 2 weeks',
    bestFor: 'B2B consulting and professional services firms',
    purpose:
      'A conversion-focused site, messaging, schema, llms.txt and the Company Brain content pack. Delivered in 2 weeks.',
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
      'Everything in the AI-Ready Website Build',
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
    'Free AI-Ready Site Audit. See how AI assistants read your site and what to fix first. The AI-Native Org Build is $2,500 one time, delivered in about two weeks. Rolling out across every team? Enterprise engagements start at $25,000. Prefer to build it yourself? Get the Agent Workforce Kit ($350).',
} as const

export const FAQS = [
  {
    q: 'How do we know which offer fits our firm?',
    a: 'Start with the free Revenue Leak Diagnostic. Then choose RECOVER (Recovery Map $10,000, credited toward a Sprint from $25,000, or a Desk from $7,500/mo plus a capped success share) or DELIVER (Capacity Map $7,500, credited toward a Pilot from $30,000, or a Desk from $10,000/mo per department). The managed Harness runtime is $500/mo including 100M orchestrated tokens, with graduated volume tiers beyond that. You own the code, the Markdown Company Brain, and the infrastructure either way.',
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
  h2: 'Find the leak. Recover the revenue. Own the system.',
  subheadline:
    'Start with the free 60-second Revenue Leak Diagnostic. We rank every leak in dollars, then deploy the recovery workflow with Slack or Telegram approval on every high-stakes action.',
} as const

// NAVIGATION
export const NAV_LINKS = [
  {
    label: 'What We Ship',
    url: '/what-we-ship/company-brain',
    children: [
      { label: 'Company Brain', tag: 'SHARED CLIENT & DELIVERY MEMORY', description: 'Shared client and delivery memory with hybrid RAG.', url: '/company-brain' },
      { label: 'Company Harness', tag: 'GOVERNED RUNTIME', description: 'Approval gates and governed runtime.', url: '/company-harness' },
      { label: 'Agent Factory', tag: 'EXPERT AGENTS & CALIBRATION', description: 'Domain-trained expert agents and calibration.', url: '/agent-factory' },
      { label: 'Agentic Document Processing', tag: 'DOCUMENT + BILLING EVIDENCE', description: 'Client docs and billing evidence parsing.', url: '/adp' },
      { label: 'AI Departments', tag: 'ROLE-BY-ROLE OPERATING MODEL', description: 'Role by role operating model.', url: '/ai-departments' },
    ],
  },
  {
    label: 'Diagnostics',
    url: '/diagnostics',
    children: [
      { label: 'Revenue Leak Diagnostic', tag: 'START HERE · 60s', url: '/diagnostics/billable-hour-leak' },
      { label: 'Client Input Diagnostic', tag: '60s', url: '/diagnostics/client-intake' },
      { label: 'Scope & Change-Order Diagnostic', tag: '60s', url: '/diagnostics/scope-margin' },
      { label: 'Billing & Cash Diagnostic', tag: '60s', url: '/diagnostics/billing-cash' },
      { label: 'Diagnostics Hub', tag: 'ALL', url: '/diagnostics' },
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
      'AI Agentship builds AI-native organizations for service firms: a company brain (a structured, maintained knowledge layer of your company) and an agent workforce that works from it. Start with the free AI-Native Org Audit, or the free AI-Ready Site Audit to see how AI reads your site. The paid offer is the AI-Native Org Build: $2,500 one time, delivered in about two weeks, with optional monthly support after delivery.',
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
      'The AI-Native Org Audit and the AI-Ready Site Audit are both free. The AI-Native Org Build is $2,500 one time, delivered in about two weeks, with optional monthly support after delivery. Book a 15-minute scoping call at https://cal.com/rajivbhusalapp/scopingcall to scope any engagement.',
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
      'llms.txt is a markdown file, published at /llms.txt, that helps AI systems discover and understand the important pages on a website. AI Agentship generates and maintains it as part of every AI-Ready Website Build.',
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
      'Yes. We can retrofit an existing website or build a new one, depending on the platform and scope. The free AI-Ready Site Audit is the fastest way to find out which path fits.',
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
      'After launch, we review how AI assistants comprehend your site, monitor issues, and recommend improvements. Every AI-Ready Website Build includes a 30-day post-launch AI visibility review; managed systems include continuous reporting and iteration.',
    source: '/faq.md',
    keywords: ['after', 'launch', 'post', 'support', 'review', 'monitor', 'maintenance'],
  },
  {
    id: 'contact',
    question: 'How do I get started?',
    answer:
      'Start with the free Billable-Hour Leak Audit at aiagentship.com/diagnostics/billable-hour-leak. Book a 15-minute scoping call at https://cal.com/rajivbhusalapp/scopingcall to scope a deployment, or use the contact page.',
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


