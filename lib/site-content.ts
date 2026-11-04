export const SITE_CTA_URL = 'https://whop.com/ai-agentship-com/research-system-builder/'
export const SITE_CTA_LABEL = 'Get the Research Intelligence Starter'
export const SITE_PRO_URL = 'https://whop.com/ai-agentship-com/research-system-builder/'
export const SITE_AUDIT_URL = 'https://whop.com/ai-agentship-com/research-workflow-audit/'
export const SITE_MAX_URL = 'https://calendly.com/chat-aiagentship/30min'
export const SITE_CONTACT_URL = 'https://linkedin.com/company/aiagentship'
export const SITE_CONSULTATION_URL = 'https://calendly.com/chat-aiagentship/30min'
export const SITE_CONSULTATION_LABEL = 'Discuss a Managed Research Intelligence System'
export const SITE_TITLE = 'Research Intelligence Systems for Business Teams | AI Agentship'
export const SITE_HEADLINE = 'Research intelligence systems for business research teams.'
export const SITE_SUBHEADLINE = 'AIAgentship builds the AI-agent research layer behind your sales, delivery, and strategy work, turning accounts, markets, competitors, and signals into expert-reviewed intelligence.'
export const SITE_DESCRIPTION = 'AI research intelligence systems for GTM teams, agencies, consultancies, and recruiters. Turn recurring account and market research into expert-reviewed briefs.'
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
  headline: 'Your experts should be shaping the answer, not rebuilding the research pack.',
  description: 'Account briefs, proposals, and client assessments all need context before expert judgment can begin. When that groundwork lives in individual habits and scattered files, each new request starts with another round of source hunting, checking, and formatting. The result is less time for analysis and a harder path to reuse what the firm already knows.',
} as const
export const SITE_SOLUTION = {
  headline: 'A bounded research workflow, built around your method and review standards.',
  description: 'We define the business question and decision, map approved sources, configure focused agent tasks, and set evidence and acceptance criteria. Agents gather and organize material into a draft; your named expert checks claims, citations, gaps, and relevance before accepting the brief. The workflow is tested on real work and documented for repeat use.',
} as const
export const SITE_FOUNDER = {
  name: 'Rajiv Bhusal',
  role: 'Founder and Forward-Deployed Operator',
  thesis: "An organization's research advantage grows when its methods and findings become reusable capability.",
  thesisExplanation: 'Build the capability. Review the evidence. Put the findings to work.',
} as const
export const SITE_CAPABILITIES = ['Business research systems', 'GTM account research', 'Buyer and ICP research', 'Market and industry research', 'Competitor intelligence', 'Client opportunity research', 'Proposal and campaign research', 'Partner assessment research', 'Recruitment market research', 'Sourced research briefs', 'Approved source governance', 'Evidence tracking and expert review', 'Research operations and handover']
export const SITE_DEPARTMENTS = [
  { name: 'GTM account research', group: 'Win and grow work', question: 'What should the team know about each target account before outreach, discovery, or a proposal?', inputs: 'Lead list, approved company sources, CRM context, and the teamâ€™s qualification method', output: 'Sourced account briefs with company context, relevant developments, evidence links, and open questions', reviewer: 'Account owner or sales lead' },
  { name: 'Buyer and ICP research', group: 'Win and grow work', question: 'Which organizations and buying roles fit the firmâ€™s stated ideal customer profile?', inputs: 'Approved account data, documented ICP criteria, public company sources, and buyer-role definitions', output: 'Evidence-backed ICP profiles, account segments, and buying-role research', reviewer: 'GTM or research lead' },
  { name: 'Proposal and pitch research', group: 'Win and grow work', question: 'What should the team understand about the prospect, market, and brief before shaping a proposal?', inputs: 'Approved prospect sources, RFP or brief, prior proposal materials, and service methodology', output: 'Proposal research packs with prospect context, relevant evidence, and questions to resolve', reviewer: 'Proposal owner or subject-matter expert' },
  { name: 'Campaign and audience research', group: 'Win and grow work', question: 'What audience, category, or competitor evidence should inform campaign planning?', inputs: 'Approved audience research, campaign objectives, customer materials, and public market sources', output: 'Campaign research briefs, audience themes, and sourced messaging inputs', reviewer: 'Strategy or campaign lead' },
  { name: 'Partner and ecosystem assessment', group: 'Win and grow work', question: 'Which potential partners fit the stated criteria, and what evidence supports the assessment?', inputs: 'Partner criteria, approved company sources, public ecosystem information, and internal relationship context', output: 'Partner profiles, comparison briefs, and documented fit questions', reviewer: 'Partnerships lead' },
  { name: 'Client opportunity research', group: 'Deliver client work', question: 'What evidence could inform the next recommendation, account plan, or client conversation?', inputs: 'Approved client materials, engagement history, market sources, and the decision to support', output: 'Client context and opportunity briefs that separate evidence, interpretation, and open questions', reviewer: 'Client or engagement lead' },
  { name: 'Market and industry landscapes', group: 'Deliver client work', question: 'How is a market organized, and which developments are relevant to the business question?', inputs: 'Approved industry sources, registries, reports, and the clientâ€™s scope and terminology', output: 'Market maps, segment summaries, and sourced industry updates', reviewer: 'Engagement lead or subject-matter expert' },
  { name: 'Competitor intelligence', group: 'Track markets and talent', question: 'What has changed in the competitor set that may matter to a client or campaign?', inputs: 'Approved competitor websites, public announcements, product information, and prior reviewed findings', output: 'Dated competitor profiles and change briefs with supporting sources', reviewer: 'Strategy or account lead' },
  { name: 'Recruitment market research', group: 'Track markets and talent', question: 'How is the relevant employer, role, and talent market changing for a search or client brief?', inputs: 'Approved public employer and labor-market sources, role requirements, and client search criteria', output: 'Employer landscape briefs, role and market context, and pre-call research', reviewer: 'Recruiter or research lead' },
  { name: 'Industry and policy monitoring', group: 'Track markets and talent', question: 'Which changes in selected industries or public rules may affect the business or its clients?', inputs: 'Approved regulator, registry, trade-body, and company sources with defined topics and dates', output: 'Change alerts and periodic briefs that distinguish confirmed updates from items needing review', reviewer: 'Relevant practice or compliance lead' },
  { name: 'Customer and voice-of-market synthesis', group: 'Learn from customers', question: 'What recurring themes appear across approved customer and market feedback?', inputs: 'Permitted customer interviews, survey responses, support themes, and market sources', output: 'Evidence-linked theme summaries with caveats and representative source references', reviewer: 'Research, product, or client lead' },
  { name: 'Executive decision research', group: 'Inform decisions', question: 'What evidence, assumptions, and unresolved questions should inform this defined decision?', inputs: 'Decision brief, approved internal documents, market evidence, and named decision criteria', output: 'Sourced decision briefs separating observed facts, assumptions, and options', reviewer: 'Named decision owner' },
] as const
export const SITE_RESEARCH_EXAMPLES = [
  { title: 'Account Research', audience: 'Consulting firm', question: 'What should we know before discovery calls and proposals?', output: 'Sourced briefs before discovery calls and proposals.' },
  { title: 'Competitor Intelligence', audience: 'Marketing agency', question: 'What relevant competitor or market changes should we know?', output: 'Evidence-backed updates on relevant changes.' },
  { title: 'Market Research', audience: 'Advisory firm', question: 'How is this market structured and changing?', output: 'Structured landscapes supporting strategy and client work.' },
] as const
export const SITE_MAX_SUPPORT = "AI Agentship builds, operates, and improves one recurring research workflow with your team. You provide the research question, approved sources, named reviewer, access, and feedback. We own the build, operation, quality process, and ongoing improvement. Additional workflows, higher volume, custom integrations, and expanded data access are scoped separately. Third-party software and AI usage are separate."

export const SITE_PACKAGES = [
  { name: 'Starter', title: 'Research Intelligence Starter', url: SITE_PRO_URL, label: 'Get the Research Intelligence Starter', price: '$349', cadence: 'one-time', badge: 'Build one workflow', includes: '', description: 'Build the foundation for one research intelligence workflow with a blueprint, source map, agent task framework, brief template, evidence and review checklist, setup guide, and one implementation walkthrough.', features: ['Research workflow blueprint for one use case', 'Approved-source starter map and AI agent task framework', 'Account brief or research brief template', 'Evidence and review checklist', 'Setup guide and one implementation walkthrough', 'You configure and test the workflow; ongoing operation and live integrations are not included'] },
  { name: 'Managed', title: 'Managed Research Intelligence System', url: SITE_CONSULTATION_URL, label: 'Discuss a Managed Research Intelligence System', price: 'From $2,500', cadence: '/month', badge: 'Built and operated with your team', includes: '', description: 'Build, operate, and improve one recurring research intelligence workflow with your team.', features: ['One recurring workflow, such as account, signal, competitive, or market intelligence', 'Source map and research method', 'AI agent workflow setup and recurring research runs', 'Structured intelligence outputs and expert-review workflow', 'Monthly optimization and ongoing Forward-Deployed Operator support', 'Additional workflows can be added as your system matures'] },
] as const
export const SITE_FAQS = [
  { q: 'What is a research intelligence system?', a: 'It turns a recurring business question into a repeatable AI-assisted workflow with approved sources, evidence records, and expert review.' },
  { q: 'Do you build AI agents?', a: 'Yes. AIAgentship builds bounded AI-agent workflows for collecting, comparing, and structuring research. Humans review and approve outputs before use.' },
  { q: 'Do you replace our team’s judgment?', a: 'No. The system removes repetitive research preparation; your experts retain judgment and approve the intelligence.' },
  { q: 'What is the difference between this and an AI workspace?', a: 'An AI workspace stores documents and helps draft content. A research intelligence system defines the question, sources, workflow, evidence standards, review process, and recurring operation.' },
  { q: 'What is the difference between this and a GTM agency?', a: 'AIAgentship does not run campaigns or send outreach. We build the research layer behind your GTM work.' },
  { q: 'What data sources can we use?', a: 'Approved internal sources, public web sources, CRM data, documents, research databases, and permitted third-party providers may be used, subject to access and permissions.' },
  { q: 'How do you prevent inaccurate or unsupported claims?', a: 'Approved sources, evidence links, confidence levels, contradiction tracking, acceptance criteria, and named human review help surface unsupported or conflicting claims. Review does not guarantee correctness.' },
  { q: 'Who reviews the research?', a: 'Your named expert reviews and approves the output before anyone uses it.' },
  { q: 'How long does implementation take?', a: 'Timing depends on source access, workflow complexity, review requirements, and client availability.' },
  { q: 'What happens after the first workflow is live?', a: 'AIAgentship monitors quality, maintains sources, handles exceptions, tunes agent instructions, and improves the workflow over time.' },
  { q: 'Do we need technical staff?', a: 'Not always. More advanced integrations may require support from your team or a technology provider.' },
  { q: 'Can you work with our existing CRM, data providers, and AI tools?', a: 'Yes, where access and permissions allow.' },
]
