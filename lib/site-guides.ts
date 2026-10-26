import { IMPLEMENTATION_GUIDES } from './implementation-guides'

export type SiteGuide = {
  slug: string
  title: string
  description: string
  answer: string
  sections: { id: string; title: string; paragraphs: string[] }[]
  checklist: string[]
  publishedAt?: string
  updatedAt?: string
  sources?: { title: string; url: string }[]
  relatedSlugs?: string[]
}

export const guideDates = (guide: SiteGuide) => ({ published: guide.publishedAt || '2026-10-14', modified: guide.updatedAt || '2026-10-16' })
export const relatedGuides = (guide: SiteGuide) => guide.relatedSlugs
  ? guide.relatedSlugs.flatMap(slug => SITE_GUIDES.filter(item => item.slug === slug && item.slug !== guide.slug))
  : SITE_GUIDES.filter(item => item.slug !== guide.slug).slice(0, 3)

export const SITE_GUIDES: SiteGuide[] = [
  {
    slug: 'agentic-research-system',
    title: 'How a Forward-Deployed Operator builds an agentic research system',
    description: 'A practical path from a recurring business question to sourced evidence, an expert-reviewed brief, and a repeatable research workflow.',
    answer: 'A Forward-Deployed Operator starts with a recurring question and the expert who owns the answer. Together they define the research standard, connect approved sources, configure agents to gather and extract evidence, build a traceable brief and review path, test real questions, and hand over a workflow the team can repeat. Time-to-Value is measured to the first accepted insight, not the first AI draft.',
    publishedAt: '2026-10-26',
    updatedAt: '2026-10-26',
    sources: [
      { title: 'OpenAI: Forward Deployed Engineering', url: 'https://openai.com/business/forward-deployed-engineering/' },
      { title: 'Anthropic: How we built our multi-agent research system', url: 'https://www.anthropic.com/research/multi-agent-research-system' },
      { title: 'Anthropic: Building effective agents', url: 'https://www.anthropic.com/research/building-effective-agents' },
      { title: 'Anthropic: Demystifying evals for AI agents', url: 'https://www.anthropic.com/research/demystifying-evals-for-ai-agents' },
    ],
    sections: [
      { id: 'choose-question', title: 'Choose a question worth answering repeatedly', paragraphs: [
        'Start with work the firm already does: a market landscape, client opportunity brief, diligence question, or recurring performance explanation. Name the expert who will use the answer. Collect a few real examples, the current turnaround and review effort, and what an accepted result must contain. A single valued workflow creates a useful first milestone and keeps implementation scope visible.',
        'The FDO sits with the team to learn the decisions behind the work: which sources are trusted, how conflicting figures are resolved, which claims need direct evidence, and when a reviewer must step in. Those choices become the research method. They cannot be inferred reliably from a folder of documents alone.'
      ] },
      { id: 'design-sources', title: 'Design source access and an evidence trail', paragraphs: [
        'Inventory internal documents, structured data, and external sources for the first question. Record owners, freshness, permissions, and client boundaries. Connect only what the workflow needs, often with read-only access at first. The system should preserve a link or document reference, date, and relevant excerpt for material findings so a reviewer can follow the evidence.',
        'Set rules for missing, stale, and contradictory sources. An agent should mark an unresolved point and ask for review instead of filling the gap with a plausible statement. The FDO tests these exceptions early because research credibility depends on how the system behaves when evidence is thin.'
      ] },
      { id: 'configure-agents', title: 'Give agents focused research jobs', paragraphs: [
        'Define the input question, source boundaries, expected evidence record, brief format, and stopping conditions. An agent can search approved sources, extract relevant facts, compare competing evidence, and draft a brief. A human remains responsible for interpreting the evidence and approving consequential conclusions.',
        'Use the simplest architecture that works. Predictable questions may need a repeatable sequence of retrieval, extraction, drafting, and review. Open-ended questions spanning independent source sets may benefit from a lead researcher coordinating focused search agents. Multi-agent research can improve breadth, but it increases cost and coordination work; the FDO chooses it only when the task justifies that complexity.'
      ] },
      { id: 'review-evaluate', title: 'Test the brief with the experts who will use it', paragraphs: [
        'Run representative questions, including hard cases with missing data or conflicting sources. Check whether each material claim has suitable evidence, whether the brief answers the question, what uncertainty remains, and how much expert correction it needs. Save the failures and corrections as evaluation cases before changing instructions or tools.',
        'The first accepted brief is a business milestone only when its owner can use it for real work. Record elapsed time from kickoff, preparation and review effort, quality, and total delivery cost. A fast draft that takes longer to repair has not shortened the time to useful value.'
      ] },
      { id: 'handover', title: 'Make the system usable after the first brief', paragraphs: [
        'Document the source list, research steps, agent permissions, review rules, and exception path. Train the people who will request, review, and maintain research. Decide who updates sources and methods when the firm changes how it works.',
        'Expand to new questions only after the first workflow works repeatedly. Reuse the evidence and review structure while adjusting the source set, method, and acceptance checks for each new topic. The FDO helps the team own the system; any continuing operator role is agreed separately.'
      ] },
    ],
    checklist: ['Pick one recurring question and name its expert owner.', 'Capture current turnaround, review effort, and acceptance standard.', 'List approved sources, owners, freshness, and access limits.', 'Define agent tasks, evidence records, brief format, and exception rules.', 'Test real questions and hard cases with expert reviewers.', 'Measure time to the first accepted insight plus quality, effort, and cost.', 'Document operation, train the team, and retest changes before expansion.'],
    relatedSlugs: ['forward-deployed-operator', 'time-to-value', 'ai-native-operations'],
  },
  {
    slug: 'forward-deployed-operator',
    updatedAt: '2026-10-18',
    sources: [{"title": "TSIA: forward-deployed roles and operating outcomes", "url": "https://www.tsia.com/blog/forward-deployed-engineering-ai-era"}, {"title": "Gainsight: defining Time-to-Value", "url": "https://www.gainsight.com/glossary/entry/customer-onboarding-metrics/"}],
    title: 'What is a Forward-Deployed Operator?',
    description: 'Understand the FDO role: define a first valuable result, remove blockers, build AI workflows, verify value, and help the team repeat it.',
    answer: 'At AI Agentship, a Forward-Deployed Operator (FDO) works alongside a business to turn an AI opportunity into a working, adopted workflow. They define the first valuable result, organize knowledge, connect approved tools, configure agent tasks, and help people verify and repeat the outcome.',
    sections: [
      { id: 'start-with-work', title: 'Start with the work and its owner', paragraphs: [
        'Choose one recurring business task. A useful first task has an identifiable input, a named owner, and an output someone already needs. A weekly client report, an onboarding brief, or a research update makes the scope easier to inspect than a goal such as automate the company.',
        'Map the current process before configuring an agent. Record where information comes from, what judgment is involved, who can approve an action, and what happens when information is missing. The FDO works with the operational team to make those responsibilities explicit.'
      ] },
      { id: 'build-agent-system', title: 'Build the system the agent works in', paragraphs: [
        'Prepare approved business documents, definitions, examples, and task instructions. Put the inputs, expected output, tool access, and review requirements in a consistent structure. This gives an agent usable context rather than a collection of disconnected prompts.',
        'Configure only the connections the task needs. A research workflow might read approved documents and prepare a brief. A reporting workflow might read a spreadsheet, apply agreed metric definitions, and draft an update. Actions that change business records need their own permissions and approval rules.'
      ] },
      { id: 'test-and-handover', title: 'Test, hand over, and improve', paragraphs: [
        'Test representative examples and failure cases: missing documents, stale data, contradictory sources, unavailable tools, and incomplete outputs. Review accuracy, completeness, operating cost, and the work a person still needs to do. Define acceptance checks before calling the workflow ready.',
        'Document how to run the task, check the output, handle exceptions, and stop or recover the workflow. Train the responsible owner. Record corrections and retest changes to instructions, knowledge, or tools; repeated use alone does not guarantee that an agent improves.'
      ] },
      { id: 'time-to-value', title: 'Measure Time-to-Value (TTV)', paragraphs: [
        'Agree the workflow, owner, baseline, acceptance standard, and cost limits before building. For the first deployment, measure Time-to-Value (TTV) as elapsed time from engagement kickoff to the first useful business result verified by that owner. A connected API, completed demo, or duplicated workspace alone is not evidence of value.',
        'For example, a real client report is accepted and used, meets the agreed quality standard, and demonstrates lower preparation and review effort than comparable baseline work. Keep access delays, scope changes, and unfinished engagements visible. Track total cost, quality, and rework alongside elapsed time, then verify that the team can repeat the result. Timing depends on the workflow; no fixed delivery time or improvement is guaranteed.'
      ] },
      { id: 'ways-to-start', title: 'Choose a practical starting point', paragraphs: [
        'Join the free Forward Deployed Operator community on Whop to access the Agentic Research OS and explore an agent-ready Notion structure with sample data. Forward Deployed Operator Pro expands the templates, instructions, and configuration guides for builders. AI Implementation Support provides coaching while you implement. Fully custom implementation is scoped separately.',
        'You do not need engineering experience to inspect the sample workspace. Connecting live tools can require API configuration, coding, or technical assistance. Pick the support level around the actual workflow and the implementation skills your team has.'
      ] },
    ],
    checklist: ['Define the first-value milestone and baseline.', 'Name the task and its owner.', 'Define inputs, output, permissions, and review.', 'Prepare approved context and examples.', 'Test normal work and failure cases.', 'Document operation and train the owner.'],
  },
  {
    slug: 'ai-native-operations',
    updatedAt: '2026-10-18',
    sources: [{"title": "IBM: agentic workflows and automation", "url": "https://www.ibm.com/think/topics/agentic-workflows"}],
    title: 'How do you build AI-native operations?',
    description: 'A practical method for organizing knowledge, agent tasks, connected tools, human review, and improvement around real business work.',
    answer: 'AI-native operations means designing business work so AI agents can use structured knowledge, follow defined instructions, run tasks through approved tools, and prepare outputs people can review. A Forward-Deployed Operator connects these pieces and helps the operational team run the system.',
    sections: [
      { id: 'one-workflow', title: 'Choose one workflow before expanding', paragraphs: [
        'Start where repeated preparation is visible: collecting client intake information, assembling a weekly status report, updating a research brief, or checking a dashboard. Describe the result in business terms and name the person responsible for accepting it.',
        'Record a baseline for preparation time, review and rework effort, turnaround, and total cost per accepted deliverable. Define the first business result worth reaching, then compare real work with that baseline using similar examples. Use Time-to-Value (TTV) to track time from kickoff to the first result verified by its owner. A polished demonstration does not establish business value or operating reliability.'
      ] },
      { id: 'knowledge-and-tools', title: 'Give agents knowledge and bounded tools', paragraphs: [
        'Organize methods, source definitions, process notes, and reviewed examples into a company knowledge structure. Keep source dates and ownership visible so the reviewer can identify stale or conflicting information. Use task-specific context instead of granting every agent access to every document.',
        'Connect the tools required by the workflow through the interfaces they support, including APIs or MCP where appropriate. Match access to the task. Read-only access is often a useful first step for research or reporting; permissions to send messages or change records need separate consideration.'
      ] },
      { id: 'tasks-and-review', title: 'Make task state and review visible', paragraphs: [
        'Each task needs an owner, its current state, an expected output, and a review path. Record the sources used, actions taken, exceptions found, and what remains unresolved. These records help the operational team understand what an agent prepared and what needs a decision.',
        'For example, an agent preparing a client report can collect approved updates, draft the report in the agreed format, and flag missing figures. A person checks the figures and conclusions before delivery. The workflow should show an incomplete result when inputs are missing rather than quietly inventing them.'
      ] },
      { id: 'operate-and-improve', title: 'Run an improvement loop', paragraphs: [
        'Review a representative set of completed tasks. Track useful measures such as completeness, source accuracy, exceptions, review time, and usage cost. Save corrections, update the relevant knowledge or instructions, and rerun the checks before applying the change to live work.',
        'Expand to another function only when ownership, access, and acceptance checks are clear. The same structure can support company operations, agency delivery, or professional-firm research and reporting, but the workflow and its review responsibilities still need to be configured for that business.'
      ] },
    ],
    checklist: ['Pick a repeated task with a measurable baseline.', 'Organize approved knowledge for that task.', 'Connect tools with appropriate access.', 'Track tasks, outputs, and exceptions.', 'Review, correct, and retest before expanding.'],
  },
  {
    slug: 'agent-ready-workspace',
    updatedAt: '2026-10-18',
    sources: [{"title": "Microsoft Learn: retrieval, source access, and governance", "url": "https://learn.microsoft.com/en-us/azure/search/retrieval-augmented-generation-overview"}],
    title: 'What makes a workspace ready for AI agents?',
    description: 'Learn how structured knowledge, task briefs, agent instructions, permissions, output records, and review queues make a workspace usable by agents.',
    answer: 'An agent-ready workspace gives AI agents a consistent place to find business knowledge, receive tasks, follow instructions, record outputs, and request human review. It makes the work readable and actionable for agents while keeping ownership and decisions visible to people.',
    sections: [
      { id: 'consistent-structure', title: 'Use a consistent structure', paragraphs: [
        'Create clear places for company knowledge, task records, instructions, outputs, and evaluations. Use stable names and explicit fields. A task brief should explain the goal, input sources, expected output, available tools, approval boundary, and responsible reviewer.',
        'A workspace is not automatically connected because it contains agent instructions. The agent runtime must be configured to read the intended sources and write to approved destinations. Test those connections with sample data before using business information.'
      ] },
      { id: 'business-context', title: 'Prepare business context for retrieval', paragraphs: [
        'Organize approved documents, metric definitions, examples, methods, and process notes. Include enough context for the agent to understand the task and for a person to verify the result. Identify who maintains a source and how updates reach the workflow.',
        'Keep client boundaries and access requirements explicit. A shared template does not itself isolate client data or enforce tool permissions. Those controls must be configured in the workspace, connected systems, and runtime used for the implementation.'
      ] },
      { id: 'reviewable-outputs', title: 'Store outputs with review context', paragraphs: [
        'Keep the draft, supporting sources, unresolved questions, and action record together. Give reviewers a clear way to approve, request a correction, or mark the result incomplete. For research, reports, and dashboards, evidence and definitions should travel with the output.',
        'Record failures as well as successful runs. Missing inputs, permission errors, unavailable tools, and conflicting sources are useful operating signals. An agent-ready system should make exceptions visible so a person can decide what happens next.'
      ] },
      { id: 'free-workspace', title: 'Access the research system through the free community', paragraphs: [
        'Join the free Forward Deployed Operator community on Whop to access the Agentic Research OS. Its Notion workspace organizes sources, agent tasks, and reviewed outputs, with a sample workflow and setup guide so you can inspect the structure before adapting it to real work.',
        'The sample uses sample data and is not connected to your tools. Forward Deployed Operator Pro adds reusable systems and configuration material for builders. Technical configuration, third-party subscriptions, model usage, and any custom implementation remain separate from joining the community.'
      ] },
    ],
    checklist: ['Define stable knowledge, task, and output structures.', 'Write instructions with clear input and output requirements.', 'Configure tools and permissions explicitly.', 'Keep sources and exceptions beside each output.', 'Assign a human owner for review and maintenance.'],
  },
  ...IMPLEMENTATION_GUIDES,
]
