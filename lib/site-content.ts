export const SITE_CTA_URL = 'https://whop.com/ai-agentship-com/research-system-starter/'
export const SITE_CTA_LABEL = 'Get Research System Starter'
export const SITE_PRO_URL = 'https://whop.com/ai-agentship-com/research-system-builder/'
export const SITE_AUDIT_URL = 'https://whop.com/ai-agentship-com/research-workflow-audit/'
export const SITE_MAX_URL = 'https://calendly.com/chat-aiagentship/30min'
export const SITE_CONTACT_URL = 'https://linkedin.com/company/aiagentship'
export const SITE_CONSULTATION_URL = 'https://calendly.com/chat-aiagentship/30min'
export const SITE_CONSULTATION_LABEL = 'Discuss a Managed Research System'
export const SITE_TITLE = 'Business Research Systems for Expertise-Led Firms | AI Agentship'
export const SITE_HEADLINE = 'Stop wasting billable hours on manual business research'
export const SITE_SUBHEADLINE = 'We build agentic business research systems for agencies, consultancies, and recruitment firms. Agents gather sources and draft briefs on accounts, competitors, and markets using your method. Your experts review every brief before anyone uses it'
export const SITE_DESCRIPTION = 'Agentic business research systems for agencies, consultancies, and recruitment firms. Turn recurring account, competitor, and market research into sourced briefs for expert review.'
export const SITE_OPERATOR_COPY = {
  eyebrow: 'Forward-Deployed Operator',
  headline: 'The Forward-Deployed Operator behind your research capability.',
  introduction: 'At AI Agentship, a Forward-Deployed Operator works alongside your team to define the research question, prepare approved sources, configure agent tasks, establish review standards, and introduce the workflow into everyday use.',
  roleQuestion: 'Operation and upkeep',
  roleAnswer: 'They document operation, investigate failures, and help maintain the sources and methods the system depends on. Ongoing responsibilities are agreed during scoping.',
} as const
export const SITE_PROCESS_COPY = 'Measure Time-to-Value (TTV) from agreed kickoff to the first research output accepted by its named reviewer. Record actual use separately.'
export const SITE_MEASURES = [
  ['Quality', 'Quality against agreed acceptance criteria.'],
  ['Human effort', 'Preparation, review, and correction effort.'],
  ['Total cost', 'Include AI, software, data, and retries alongside human effort.'],
  ['Actual use', 'Use in a specific decision or deliverable.'],
  ['Reuse', 'Relevant, checked evidence and methods used again.'],
] as const
export const SITE_GAP = {
  headline: 'Research is an investment. Why treat it like an ongoing administrative tax?',
  description: 'When specialists spend billable time gathering basic information, checking sources, and formatting briefs, less capacity remains for advice and client work. Each new account or market assessment can also recreate context the firm has already paid to assemble.',
} as const
export const SITE_SOLUTION = {
  headline: 'A bounded research workflow, built around your method and review standards.',
  description: 'We define the business question and decision, map approved sources, configure focused agent tasks, and set evidence and acceptance criteria. Agents gather and organize material into a draft; your named expert checks claims, citations, gaps, and relevance before accepting the brief. The workflow is tested on real work and documented for repeat use.',
} as const
export const SITE_FOUNDER = {
  name: 'Rajiv Bhusal',
  role: 'Founder · Forward-Deployed Operator',
  thesis: 'An organization’s research advantage grows when its methods and findings become reusable capability.',
  thesisExplanation: 'Build the capability. Review the evidence. Put the findings to work.',
} as const
export const SITE_CAPABILITIES = ['Agentic research systems', 'Sourced research briefs', 'Evidence extraction', 'Company knowledge', 'Research methods', 'Agent research quality', 'Research workspaces', 'Connected data and tools', 'Research reporting', 'Agent task permissions']
export const SITE_DEPARTMENTS = [
  { name: 'Boutique B2B consultancies', question: 'What market structure, competitor moves, or client opportunities should inform the recommendation?', inputs: 'Approved market sources, client context, and the consultancy’s research method', output: 'Market landscape briefs, competitor benchmarking, and client opportunity briefs', reviewer: 'Engagement lead or subject-matter expert' },
  { name: 'B2B marketing and GTM agencies', question: 'What should the team know about this account, its competitors, or its campaign context?', inputs: 'Lead list, approved company sources, campaign context, and agency methodology', output: 'Account research briefs, competitor intelligence updates, and campaign research briefs', reviewer: 'Account or strategy lead' },
  { name: 'Recruitment and executive search firms', question: 'What verified company and buyer context will make the next conversation more informed?', inputs: 'Target accounts, approved company and market sources, and recruiter criteria', output: 'Account research briefs, ICP and buyer research, and pre-call briefs', reviewer: 'Recruiter or research lead' },
] as const
export const SITE_RESEARCH_EXAMPLES = [
  { title: 'Account Research', audience: 'Consulting firm', question: 'What should we know before discovery calls and proposals?', output: 'Sourced briefs before discovery calls and proposals.' },
  { title: 'Competitor Intelligence', audience: 'Marketing agency', question: 'What relevant competitor or market changes should we know?', output: 'Evidence-backed updates on relevant changes.' },
  { title: 'Market Research', audience: 'Advisory firm', question: 'How is this market structured and changing?', output: 'Structured landscapes supporting strategy and client work.' },
] as const
export const SITE_MAX_SUPPORT = "AI Agentship builds, operates, and improves one recurring research workflow with your team. You provide the research question, approved sources, named reviewer, access, and feedback. We own the build, operation, quality process, and ongoing improvement. Additional workflows, higher volume, custom integrations, and expanded data access are scoped separately. Third-party software and AI usage are separate."

export const SITE_PACKAGES = [
  {
    "name": "Starter",
    "title": "Research System Starter",
    "url": "https://whop.com/ai-agentship-com/research-system-starter/",
    "label": "Get Research System Starter",
    "price": "Free",
    "cadence": "",
    "badge": "Start here",
    "includes": "",
    "description": "A free Notion starter workspace with a sample workflow and setup guidance. Includes templates for research questions, approved sources, evidence records, briefs, and review. Live source and agent connections require configuration.",
    "features": [
      "Templates for research questions and approved sources",
      "Evidence records, research briefs, and review",
      "Sample workflow and setup guidance",
      "Sample data; live source and agent connections require configuration"
    ]
  },
  {
    "name": "Builder",
    "title": "Research System Builder",
    "url": "https://whop.com/ai-agentship-com/research-system-builder/",
    "label": "Get Research System Builder",
    "price": "$349",
    "cadence": "one-time",
    "badge": "Build and test your own workflow",
    "includes": "",
    "description": "For operators, founders, and teams that want to build and test their own research workflow. You configure and test the implementation.",
    "features": [
      "Expanded templates and assets for account research",
      "Source mapping, agent tasks, and evidence tracking",
      "Review, testing, and handover documentation",
      "You configure and test the implementation"
    ]
  },
  {
    "name": "Managed",
    "title": "Managed Research System",
    "url": "https://calendly.com/chat-aiagentship/30min",
    "label": "Discuss a Managed Research System",
    "price": "$2,500",
    "cadence": "/month",
    "badge": "",
    "includes": "",
    "description": "AI Agentship builds, operates, and improves one recurring research workflow with your team. Output is 4–8 research briefs per month or scope agreed during onboarding.",
    "features": [
      "Workflow setup, source governance, and agent configuration",
      "Evidence and review workflow",
      "4–8 research briefs per month or scope agreed during onboarding",
      "Monthly improvement session and handover documentation",
      "Additional workflows, higher volume, custom integrations, and expanded data access scoped separately"
    ]
  }
] as const
export const SITE_FAQS = [
  {
    q: 'What does AI Agentship build?',
    a: 'We build agentic research systems for organizations. Our first specialization is GTM account research: turning lead lists into sourced, reviewed briefs your sales team can use.'
  },
  {
    q: 'What is an agentic research system?',
    a: 'It is a repeatable research workflow connecting an organization’s methods, knowledge, approved sources, AI agents, and expert review. Agents gather and compare evidence and prepare briefs. Reviewers assess conclusions before use.'
  },
  {
    q: 'Who is this for?',
    a: 'B2B marketing and GTM agencies, boutique B2B consultancies, and recruitment research firms whose growth depends on well-sourced answers for outbound, proposals, client delivery, and GTM decisions.'
  },
  {
    q: 'What is Research System Starter?',
    a: 'A free Notion starter workspace with a sample workflow and setup guidance. It includes templates for research questions, approved sources, evidence records, briefs, and review. Live source and agent connections require configuration.'
  },
  {
    q: 'What is Research System Builder?',
    a: 'A $349 one-time set of expanded templates and assets for operators, founders, and teams building and testing their own research workflow. It covers account research, source mapping, agent tasks, evidence tracking, review, testing, and handover documentation.'
  },
  {
    q: 'Do we need engineering skills to get started?',
    a: 'You can use the starter workspace and builder resources without engineering experience. Connecting live sources and agents may require API configuration, coding, data access, or technical assistance.'
  },
  {
    q: 'Are the research agents already connected to our sources?',
    a: 'No. Starter and Builder provide templates and guidance. Live source and agent connections require configuration and approved access, followed by testing against agreed review standards.'
  },
  {
    q: 'What is the Research Workflow Audit?',
    a: 'A $1,250 one-time tailored diagnostic for one recurring research workflow, including a 60-minute walkthrough. It covers the business question and decision, current workflow, sources and gaps, access and data handling, research method and brief format, agent tasks, review and acceptance criteria, TTV milestone, and implementation recommendation. If you begin a Managed Research System within 30 days, the audit fee is credited toward the first month.'
  },
  {
    q: 'What does Managed Research System include?',
    a: 'For $2,500/month, AI Agentship builds, operates, and improves one recurring research workflow with your team. You provide the question, approved sources, named reviewer, access, and feedback; we own the build, operation, quality process, and ongoing improvement. Output is 4–8 research briefs per month or scope agreed during onboarding.'
  },
  {
    q: 'Can I start with account research?',
    a: 'Yes. We turn a lead list into sourced, reviewed account briefs your team can use before outreach, discovery calls, and proposals. The first account research TTV milestone is a brief accepted by its named reviewer and used to prepare outreach or a discovery call.'
  },
  {
    q: 'How can I check the research?',
    a: 'Material claims can include links or document references, and the brief can flag missing or conflicting evidence. Your team decides whether the findings are suitable for its work; review does not guarantee correctness.'
  },
  {
    q: 'What is Research Operations Partnership?',
    a: 'A separately scoped partnership for agencies and AI businesses that want repeatable research and reporting inside client delivery.'
  },
  {
    q: 'How do you measure Time-to-Value (TTV)?',
    a: 'Measure Time-to-Value from agreed kickoff to the first research output accepted by its named reviewer. Record actual use separately. Track quality against acceptance criteria, human preparation and review effort, total cost, and reuse of checked evidence and methods. Financial impact must be observed or identified as an estimate; no fixed TTV is promised.'
  },
  {
    q: 'Do you promise a fixed delivery time?',
    a: 'No. Timing depends on source access, scope, the research method, and adoption. Downloading the free resources is a starting point, not proof of value in a live workflow.'
  }
]
