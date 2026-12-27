import { BOOKING_URL } from './offer.ts'

export const SITE_CTA_URL = 'https://cal.com/rajivbhusalapp/ai-native-app-scope'
export const SITE_CTA_LABEL = 'Book a Scoping Call'
export const SITE_PRO_URL = 'https://cal.com/rajivbhusalapp/ai-native-app-scope'
export const SITE_AUDIT_URL = 'https://cal.com/rajivbhusalapp/ai-native-app-scope'
export const SITE_MAX_URL = BOOKING_URL
export const SITE_CONTACT_URL = 'https://linkedin.com/company/aiagentship'
export const SITE_CONSULTATION_URL = BOOKING_URL
export const SITE_CONSULTATION_LABEL = 'Book a Throughput Engineering Scoping Call'
export const SITE_TITLE = 'Forward-Deployed AI-Native Systems Design | AI Agentship'
export const SITE_HEADLINE = 'Throughput Engineering for document-heavy firms.'
export const SITE_SUBHEADLINE = 'A Forward-Deployed Architect embeds with your firm, finds the operational bottleneck capping your capacity, installs an owned Company Brain, Company Harness, and Agent Factory in your environment, and mints domain-trained Agent Jobs to accelerate that constraint.'
export const SITE_DESCRIPTION = 'Forward-Deployed AI-Native Systems Design for GTM teams, agencies, consultancies, and recruiters. Throughput Engineering: we install owned Company Brain, Company Harness, and Agent Factory inside your firm, minting governed Agent Jobs at your throughput bottleneck.'
export const SITE_OPERATOR_COPY = {
  eyebrow: 'Forward-Deployed Architect',
  headline: 'The Forward-Deployed Architect behind your throughput system.',
  introduction: 'At AI Agentship, a Forward-Deployed Architect embeds inside your firm to identify the single operational bottleneck capping your capacity, installs an owned Company Brain, Company Harness, and Agent Factory in your environment, and mints domain-trained Agent Jobs to clear that constraint.',
  roleQuestion: 'Architecture and upkeep',
  roleAnswer: 'They document the system architecture, investigate failures, and help maintain the Company Brain, Agent Factory, and Agent Jobs. Ongoing responsibilities are agreed during scoping.',
} as const
export const SITE_PROCESS_COPY = 'Measure throughput from agreed kickoff to the first Agent Job running at your bottleneck. Record actual capacity gains separately.'
export const SITE_MEASURES = [
  ['Throughput', 'Revenue capacity per partner, before and after Agent Job deployment.'],
  ['Payroll leverage', 'Revenue per delivery employee and projects per person.'],
  ['Bottleneck clearance', 'Time from client input to project start, unbilled delivery days, days to invoice.'],
  ['Senior review hours', 'Partner time spent on first drafts vs. one-click Approve · Edit · Reject.'],
] as const
export const SITE_GAP = {
  headline: 'Your revenue is capped by partner review time, not by market demand.',
  description: 'Every document-heavy firm hits a capacity ceiling it cannot hire through. Partner review time becomes the bottleneck. Junior coordination layers slow every delivery. Client inputs go missing. Tribal memory walks out the door when staff leave. The constraint is not headcount—it is the single operational bottleneck that every project funnels through.',
} as const
export const SITE_SOLUTION = {
  headline: 'Agent Jobs deployed at your throughput bottleneck.',
  description: 'A Forward-Deployed Architect embeds with your firm, identifies the single operational bottleneck capping your capacity, installs an owned Company Brain, Company Harness, and Agent Factory in your environment, and mints domain-trained Agent Jobs—governed digital roles deployed directly at your bottleneck. Senior experts hold strategy and final sign-off while Agent Jobs run intake, document synthesis, scope protection, and billing prep 24/7 inside your Company Harness.',
} as const
export const SITE_FOUNDER = {
  name: 'Rajiv Bhusal',
  role: 'Founder and Forward-Deployed Architect',
  thesis: "An organization's throughput grows when its operational constraints become owned, governed Agent Jobs.",
  thesisExplanation: 'Install the system. Mint the Agent Jobs. Measure the throughput.',
} as const
export const SITE_CAPABILITIES = ['Throughput Engineering', 'Company Brain deployment', 'Company Harness installation', 'Agent Factory role minting', 'Agent Job deployment', 'Agentic Document Processing', 'AI-native website build', 'Throughput bottleneck diagnosis', 'Governed digital roles', 'Slack & Telegram HITL calibration', 'Deterministic verification', 'FinOps guardrails']
export const SITE_DEPARTMENTS = [
  { name: 'Input Recovery', group: 'Clear intake bottlenecks', question: 'Which client requests stall waiting for missing documents, approvals, or credentials?', inputs: 'Client requests, email, Slack, intake forms, SOW documents', output: 'Client Input Recovery Agent Job—one tracked record per request with owner, deadline, and billing line', reviewer: 'Delivery lead' },
  { name: 'Scope Protection', group: 'Prevent unbilled drift', question: 'Where does SOW scope expand quietly without corresponding billing?', inputs: 'Signed SOWs, change orders, client emails, project tracking', output: 'Scope-Guard Associate Agent Job—catches unbilled SOW drift with clause citations and drafts deliverables', reviewer: 'Engagement partner' },
  { name: 'Billing Readiness', group: 'Accelerate cash collection', question: 'Why do invoices go out late or incomplete?', inputs: 'Time records, delivery artifacts, client sign-offs, contract terms', output: 'Billing Readiness Officer Agent Job—reconciles delivery evidence into audit-ready invoice packets', reviewer: 'Finance partner' },
] as const
export const SITE_RESEARCH_EXAMPLES = [
  { title: 'Input Recovery Agent Job', audience: 'Consulting firm', question: 'Which client requests stall waiting for missing inputs?', output: 'One tracked record per client request with owner, deadline, and billing line.' },
  { title: 'Scope-Guard Agent Job', audience: 'Accounting firm', question: 'Where does scope expand without corresponding billing?', output: 'Catches unbilled SOW drift with clause citations.' },
  { title: 'Billing Readiness Agent Job', audience: 'Legal firm', question: 'Why do invoices go out late or incomplete?', output: 'Reconciles delivery evidence into audit-ready invoice packets.' },
] as const
export const SITE_MAX_SUPPORT = "AI Agentship builds, operates, and improves one throughput system with your firm. You provide the operational context, named decision-maker, access, and feedback. We own the build, operation, quality process, and ongoing improvement. Additional Agent Jobs, higher volume, custom integrations, and expanded data access are scoped separately. Third-party software and LLM usage are separate."

export const SITE_PACKAGES = [
  { name: 'Starter', title: 'Throughput Engineering Starter', url: SITE_PRO_URL, label: 'Book a Throughput Engineering Scoping Call', price: '$10,000', cadence: 'one-time', badge: 'Two-week deployment', includes: '', description: 'Build the foundation for one throughput system: Company Brain deployment, Company Harness installation, and the first Agent Job minted at your bottleneck. Includes setup guide, one implementation walkthrough, and 30-day hypercare.', features: ['Company Brain deployment (10 sources, 100 SOPs)', 'Company Harness installation (8-layer governed runtime)', 'First Agent Job minted at your bottleneck', 'SKILL.md playbook and golden eval sets', 'Slack/Telegram approval gates', 'Setup guide and one implementation walkthrough', '30-day hypercare and full stack ownership'] },
  { name: 'Managed', title: 'Managed Throughput System', url: SITE_CONSULTATION_URL, label: 'Book a Throughput Engineering Scoping Call', price: 'From $7,500', cadence: '/month', badge: 'Operated with your team', includes: '', description: 'Build, operate, and improve one recurring throughput system with your team.', features: ['One recurring Agent Job at your bottleneck', 'Company Brain sync and maintenance', 'Agent Job monitoring and retraining', 'Structured throughput reporting and expert review', 'Monthly optimization and ongoing Forward-Deployed Architect support', 'Additional Agent Jobs can be added as your system matures'] },
] as const
export const SITE_FAQS = [
  { q: 'What is Throughput Engineering?', a: 'Throughput Engineering is our method for identifying the single operational bottleneck capping a firm’s capacity, then installing an owned Company Brain, Company Harness, and Agent Factory with governed Agent Jobs to accelerate that constraint.' },
  { q: 'What is an Agent Job?', a: 'An Agent Job is a governed digital role minted by the Agent Factory. It has explicit inputs, outputs, quality bars, permissions, and a human feedback loop. Examples: Input Recovery Analyst, Scope-Guard Associate, Due Diligence Reader, Billing Readiness Officer.' },
  { q: 'Are you an automation agency?', a: 'No. We are a Forward-Deployed AI-Native Systems Design Firm. We do not sell Zapier/n8n workflows or generic task automation. We build owned AI systems inside your infrastructure with value anchored to throughput, payroll leverage, and revenue capacity per partner.' },
  { q: 'Do you replace our team’s judgment?', a: 'No. The system clears operational bottlenecks; your senior experts retain judgment and approve every high-stakes action through Slack or Telegram gates.' },
  { q: 'What is the difference between this and workflow automation?', a: 'Workflow automation chains tools together. Throughput Engineering installs an owned Company Brain, Company Harness, and Agent Factory inside your infrastructure, then mints governed Agent Jobs that run at your bottleneck with human approval gates.' },
  { q: 'What data sources can we use?', a: 'Your Google Drive, Notion, Slack, transcripts, CRM, and other internal sources—zero forced migration. We structure permissioned Markdown and graph memory over what you already have.' },
  { q: 'How do you prevent inaccurate or unsupported Agent Job output?', a: 'Deterministic verification, bounding-box citations on every document field, SKILL.md playbooks, golden eval sets, and Slack/Telegram Approve · Edit · Reject gates. Every human edit feeds back into the training loop.' },
  { q: 'Who owns the infrastructure?', a: 'You do. Your Company Brain, Company Harness, and Agent Factory live in your environment. You own the code, the playbooks, and the stack with zero platform lock-in.' },
  { q: 'How long does deployment take?', a: 'Two weeks for the first Agent Job at your bottleneck. We diagnose, map, install, and operate with an SLA and monthly capacity commitment.' },
  { q: 'What happens after the first Agent Job is live?', a: 'AI Agentship monitors throughput, maintains the Company Brain, handles exceptions, retrains Agent Jobs, and improves the system over time. Additional Agent Jobs can be added as capacity gains materialize.' },
  { q: 'Do we need technical staff?', a: 'Not always. More advanced integrations may require support from your team or a technology provider.' },
  { q: 'Can you work with our existing CRM, data providers, and AI tools?', a: 'Yes, where access and permissions allow. We connect via governed MCP tools with full audit logs.' },
]
