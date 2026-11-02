export const SITE_CTA_URL = 'https://whop.com/ai-agentship-com/forward-deployed-operator/'
export const SITE_CTA_LABEL = 'Get Research System Starter'
export const SITE_PRO_URL = 'https://calendly.com/chat-aiagentship/30min'
export const SITE_MAX_URL = 'https://calendly.com/chat-aiagentship/30min'
export const SITE_CONTACT_URL = 'https://linkedin.com/company/aiagentship'
export const SITE_CONSULTATION_URL = 'https://calendly.com/chat-aiagentship/30min'
export const SITE_CONSULTATION_LABEL = 'Discuss a Managed Research System'
export const SITE_TITLE = 'Account Research Systems for B2B Teams | AI Agentship'
export const SITE_HEADLINE = 'Turn lead lists into sourced, reviewed account briefs.'
export const SITE_SUBHEADLINE = 'AI Agentship builds agentic research systems for agencies, consultancies, and recruitment firms whose growth depends on well-sourced answers. We turn lead lists into reviewed briefs your team can use before outreach, discovery calls, and proposals.'
export const SITE_DESCRIPTION = 'Agentic research systems for agencies, consultancies, and recruitment firms. Turn lead lists into sourced, reviewed briefs your team can use.'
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
  headline: 'Your next research question shouldn’t send your team back to zero.',
  description: 'Teams repeat searches, reconstruct context, and check the same background information across projects. Findings get scattered, sources become outdated, and useful methods remain difficult to share.',
} as const
export const SITE_SOLUTION = {
  headline: 'Turn your research method into a system your team can run.',
  description: 'Connect research requests, approved sources, reusable instructions, evidence records, and expert review. Start with one recurring question and a clearly defined output, then expand after the workflow meets its standards and gets used.',
} as const
export const SITE_FOUNDER = {
  name: 'Rajiv Bhusal',
  role: 'Founder · Forward-Deployed Operator',
  thesis: 'An organization’s research advantage grows when its methods and findings become reusable capability.',
  thesisExplanation: 'Build the capability. Review the evidence. Put the findings to work.',
} as const
export const SITE_CAPABILITIES = ['Agentic research systems', 'Sourced research briefs', 'Evidence extraction', 'Company knowledge', 'Research methods', 'Agent research quality', 'Research workspaces', 'Connected data and tools', 'Research reporting', 'Agent task permissions']
export const SITE_DEPARTMENTS = [
  { name: 'Leadership', question: 'What evidence should inform this strategic decision?', inputs: 'Strategy documents, market sources, and prior decisions', output: 'Sourced decision brief', reviewer: 'Decision owner' },
  { name: 'Product', question: 'What are customers asking for and how is the market changing?', inputs: 'Customer feedback, product data, and market sources', output: 'Product research brief', reviewer: 'Product lead' },
  { name: 'Engineering', question: 'Which technical options fit the stated requirements?', inputs: 'Requirements, technical documentation, and relevant benchmarks', output: 'Technical landscape brief', reviewer: 'Engineering lead' },
  { name: 'Design', question: 'What evidence informs this user experience decision?', inputs: 'User research, accessibility guidance, and design references', output: 'Design research brief', reviewer: 'Design lead' },
  { name: 'Marketing', question: 'What has changed for our audience and competitors?', inputs: 'Audience research, competitor sources, and campaign context', output: 'Market and competitor update', reviewer: 'Marketing lead' },
  { name: 'Sales', question: 'What should we know before the next prospect conversation?', inputs: 'Account history, approved prospect sources, and offer context', output: 'Sourced account brief', reviewer: 'Account owner' },
  { name: 'Customer Success', question: 'What client context matters for this renewal or review?', inputs: 'Client history, usage context, and approved external sources', output: 'Client context brief', reviewer: 'Client lead' },
  { name: 'Support', question: 'What evidence and approved guidance address this issue?', inputs: 'Issue history, product documentation, and approved guidance', output: 'Issue research brief', reviewer: 'Support lead' },
  { name: 'Operations', question: 'Where does a recurring process problem arise?', inputs: 'Process records, exception logs, and documented practices', output: 'Process investigation brief', reviewer: 'Process owner' },
  { name: 'Finance', question: 'What do the available figures and market sources indicate?', inputs: 'Approved financial data, assumptions, and market sources', output: 'Sourced financial analysis', reviewer: 'Finance lead' },
  { name: 'Human Team', question: 'What does current talent and workforce evidence suggest?', inputs: 'Workforce data, role requirements, and labor market sources', output: 'Talent research brief', reviewer: 'People lead' },
  { name: 'Agent Team', question: 'Where is agent research weak or hard to trace?', inputs: 'Sample briefs, source references, and review feedback', output: 'Research quality assessment', reviewer: 'Workflow owner' },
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
    "url": "https://whop.com/ai-agentship-com/forward-deployed-operator/",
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
    "url": "https://calendly.com/chat-aiagentship/30min",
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
