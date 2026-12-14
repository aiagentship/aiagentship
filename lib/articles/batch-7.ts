import type { Article } from './types'

// AI-native organization operating-model guides: agentic operating model, oversight,
// first-workflow selection, brain maintenance, and agent skill files.
export const BATCH_7: Article[] = [
  {
    slug: 'agentic-operating-model',
    title: 'The Agentic Operating Model Explained',
    description:
      'What an agentic operating model is, the four layers it covers, and how AI-native organizations use it to run agents with clear owners and controls.',
    category: 'Foundations',
    keywords: [
      'agentic operating model',
      'ai-native organization structure',
      'how to organize ai agents',
      'agent governance model',
      'ai operating model',
    ],
    published: '2026-11-14',
    updated: '2026-11-14',
    readingTime: '2 min read',
    answer:
      'An agentic operating model is the organizational design layer around AI agents: who owns each agent, what it may read and do, how agents coordinate work, and where humans approve. Leading frameworks describe four layers: cognitive (specialized agent roles), coordination (how work moves between agents), control (real-time guardrails), and governance (owners, decision rights, audit). AI-native organizations treat this as an operating model, not a tooling project.',
    takeaways: [
      'Agents are organizational actors: they need job descriptions, owners, and limits, not just prompts.',
      'Four layers matter: cognitive, coordination, control, and governance.',
      'Model capability is rarely the failure point; missing structure is.',
      'Start with one workflow inside a written model, then extend it.',
      'See your current gaps with the free [Billable-Hour Leak Audit](/diagnostics/billable-hour-leak).',
    ],
    sections: [
      {
        h2: 'The short answer',
        paragraphs: [
          'An agentic operating model defines how work runs when software agents participate. It answers questions that a stack diagram never does: which agent holds which job, what company knowledge it reads, who is accountable when it acts, and which actions wait for a human.',
          'Researchers describe the same shift in organizational terms: agents have crossed from tools to actors. When an actor can perceive, decide, and act, the management problem becomes structure and accountability rather than model selection.',
        ],
      },
      {
        h2: 'The four layers',
        paragraphs: ['Every layer has to exist; weakness in one shows up as failures in the others.'],
        list: [
          '**Cognitive.** Specialized roles instead of one general-purpose agent: a proposal drafter, a reporting agent, a triage agent. Narrow scope is easier to evaluate, constrain, and audit.',
          '**Coordination.** How work moves between agents and people: hand-offs, shared context, and conflict rules when two agents react to the same signal.',
          '**Control.** Real-time limits: which systems an agent may call, spending and volume thresholds, and guardrails that escalate instead of letting an action complete.',
          '**Governance.** A named human owner per agent, a risk classification, documented decision boundaries, and logs that make past actions explainable.',
        ],
      },
      {
        h2: 'Why good models still fail without it',
        paragraphs: [
          'Most agent failures we see are not model failures. The agent was given broad access, no written job description, and no threshold at which a human takes over. Scope creep follows: the agent starts doing more than it was hired for, and nobody can say exactly where the mandate ended.',
          'The fix is unglamorous. Write the job. Bound the tools. Name the owner. Define the escalation. This is also why a maintained [company brain](/guides/company-brain-explained) matters: an agent without current facts improvises, and improvisation is what governance is built to prevent.',
        ],
      },
      {
        h2: 'Human-on-the-loop, not approve-everything',
        paragraphs: [
          'Approving every action by hand works at ten actions a day and collapses at a hundred. Mature teams move to supervision by exception: humans set the boundaries and thresholds up front, agents operate inside them, and people step in when an action crosses a line.',
          'Sensitive actions still require explicit approval. Client-facing sends, payments, and record changes never complete on an agent decision alone. The distinction is that routine work flows and exceptions surface, instead of everything queueing on one person.',
        ],
      },
      {
        h2: 'How to start',
        paragraphs: [
          'Run the free [Billable-Hour Leak Audit](/diagnostics/billable-hour-leak) to see which layer you are missing today. The [our delivery engagements](/pricing) ships the first version of the model in practice: one agent with a charter, approval gates, brain collections it reads, and a roadmap for the next four.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is an agentic operating model the same as an AI strategy?',
        a: 'No. A strategy says where AI should create value. The operating model says how an agent actually runs day to day: its job, its owner, its limits, its escalation path, and the knowledge it reads. Strategy without the operating model stays in pilot.',
      },
      {
        q: 'Do we need one model per agent?',
        a: 'You need one written charter per agent covering job, tools, thresholds, and owner. The four layers describe how those charters relate to each other: how agents coordinate, how control is enforced, and how ownership is recorded.',
      },
      {
        q: 'Who should own agents in a small firm?',
        a: 'One accountable human per agent, usually the person who owned the workflow before automation. Ownership means approving exceptions, reviewing logs periodically, and deciding when the charter changes.',
      },
    ],
    related: ['what-is-an-ai-native-organization', 'how-to-build-an-agent-workforce', 'ai-native-org-readiness-checklist', 'eliminate-automate-augment-keep-human'],
    cta: 'audit',
  },
  {
    slug: 'human-in-the-loop-vs-human-on-the-loop',
    title: 'Human-in-the-Loop vs Human-on-the-Loop',
    description:
      'When to approve every agent action yourself, when to supervise by exception, and how AI-native organizations keep control without becoming the bottleneck.',
    category: 'Foundations',
    keywords: [
      'human in the loop',
      'human on the loop',
      'ai approval workflow',
      'agent oversight',
      'ai agent review gate',
    ],
    published: '2026-11-14',
    updated: '2026-11-14',
    readingTime: '2 min read',
    answer:
      'Human-in-the-loop means a person approves each action before it completes. Human-on-the-loop means a person sets the rules and thresholds in advance and supervises by exception, stepping in only when an action crosses a line. Most AI-native organizations use both: in-the-loop approval for sensitive actions (sends, payments, record changes), on-the-loop supervision for high-volume routine work.',
    takeaways: [
      'In-the-loop = approve each action. On-the-loop = set boundaries, intervene on exceptions.',
      'Use in-the-loop for anything client-facing, financial, or irreversible.',
      'Use on-the-loop for high-volume routine work with clear thresholds.',
      'Every escalation needs a named owner or supervision quietly stops happening.',
      'Map your approval design with the free [Billable-Hour Leak Audit](/diagnostics/billable-hour-leak).',
    ],
    sections: [
      {
        h2: 'The short answer',
        paragraphs: [
          'The two patterns differ on one axis: when the human acts. In-the-loop, the human gates the action. On-the-loop, the human sets policy and watches; the action runs unless it trips a rule.',
          'Neither is the correct default. Choosing by action type is the practice that works.',
        ],
      },
      {
        h2: 'Pick by action, not by agent',
        paragraphs: ['A useful split for service firms:'],
        list: [
          '**In-the-loop (approve every time):** sending to a client, anything financial, changing a CRM record of record, publishing under the brand, contract or pricing language.',
          '**On-the-loop (supervise by exception):** drafting proposals from approved case studies, assembling weekly reports, classifying and routing inbound leads, summarizing calls, internal research.',
          '**Never delegate at all:** final pricing decisions, legal commitments, and anything your regulator or contract says a human must decide.',
        ],
      },
      {
        h2: 'Why approve-everything breaks',
        paragraphs: [
          'Approval queues become the bottleneck the automation was meant to remove. When every draft needs a click, the team quietly abandons the system and goes back to doing the work themselves.',
          'On-the-loop fixes the volume problem by moving human attention to the exceptions: low-confidence outputs, actions above a threshold, first runs of a new workflow, and anything touching a new account.',
        ],
      },
      {
        h2: 'What on-the-loop actually requires',
        paragraphs: [
          'Three things, all written down: thresholds an agent may not cross alone (value, volume, audience, novelty), a named person who gets the escalation (not a shared inbox), and logs you can review after the fact.',
          'Without those, on-the-loop degenerates into nobody looking. Supervision by exception only works when the exception route is as easy as the action route.',
        ],
      },
      {
        h2: 'How to start',
        paragraphs: [
          'List the actions your first [agent workflow](/guides/how-to-choose-your-first-agent-workflow) will take, mark each as approve-every-time or exception-only, and assign an owner per exception. The [our delivery engagements](/pricing) ships this as the approval-gate step: Slack or email checkpoints with an audit trail.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Which pattern is safer?',
        a: 'In-the-loop is safer per action but does not scale; on-the-loop scales but depends on well-set thresholds. Sensitive actions should stay in-the-loop regardless of volume.',
      },
      {
        q: 'Can we start with full approval and move later?',
        a: 'Yes, and it is the usual path. Run the first weeks in-the-loop to learn the failure modes, then reclassify actions that proved routine into exception-only with explicit thresholds.',
      },
      {
        q: 'What happens when the escalation owner is away?',
        a: 'Define a backup owner in the charter before launch. An agent with no reachable approver should stop on sensitive actions rather than proceed unattended.',
      },
    ],
    related: ['agentic-operating-model', 'how-to-build-an-agent-workforce', 'how-to-choose-your-first-agent-workflow', 'eliminate-automate-augment-keep-human'],
    cta: 'audit',
  },
  {
    slug: 'how-to-choose-your-first-agent-workflow',
    title: 'How to Choose Your First Agent Workflow',
    description:
      'A practical way to pick the first workflow to automate: frequency, written-down knowledge, tool access, and risk, with examples for service firms.',
    category: 'Playbooks',
    keywords: [
      'first workflow to automate',
      'which process to automate with ai',
      'agent workflow examples',
      'ai automation prioritization',
      'rfp proposal automation',
    ],
    published: '2026-11-14',
    updated: '2026-11-14',
    readingTime: '2 min read',
    answer:
      'Pick the workflow that is frequent, repeatable, mostly written down, reachable through tools you already have, and low enough risk to run with review. For service firms the usual shortlist is proposal and RFP drafting, client reporting, client onboarding, and inbox or lead triage. Score candidates on frequency times hours lost times automation fit, then start with one.',
    takeaways: [
      'Score candidates on frequency, hours lost, knowledge availability, tool access, and risk.',
      'If the knowledge lives only in one person head, fix that before automating.',
      'Proposals, reporting, onboarding, and triage are the usual first picks for service firms.',
      'One workflow to production beats five workflows in demo.',
      'Get your ranked list from the free [Billable-Hour Leak Audit](/diagnostics/billable-hour-leak).',
    ],
    sections: [
      {
        h2: 'The short answer',
        paragraphs: [
          'The best first workflow is not the most impressive one. It is the one your firm runs every week, already does the same way each time, has documented (or can document quickly), and where a mistake costs a review cycle rather than a client.',
          'Automation fit beats ambition. A modest workflow shipped to production teaches you more than a visionary workflow that never leaves the sandbox.',
        ],
      },
      {
        h2: 'Five questions per candidate',
        paragraphs: ['Score each candidate workflow from 1 to 5 on:'],
        list: [
          '**Frequency.** Weekly or more beats quarterly. Volume is what makes hours add up.',
          '**Hours lost.** What does the team spend on it each week, in total, across everyone who touches it?',
          '**Knowledge availability.** Is the method written: templates, checklists, past examples? If only one senior person holds it, capture it first.',
          '**Tool access.** Can an agent reach the inputs and outputs through tools you already run (CRM, docs, email, GitHub, Slack)?',
          '**Risk of a wrong output.** Internal draft with review scores high; direct-to-client send scores low without a hard approval gate.',
        ],
      },
      {
        h2: 'Common first picks for service firms',
        paragraphs: ['These four recur because they are frequent, template-driven, and reviewable:'],
        list: [
          '**Proposal and RFP drafting.** Assemble from past case studies and approved answers; a human edits and sends. Largest hours sink for most consulting and agency teams.',
          '**Client reporting.** Pull metrics, draft the narrative, flag anomalies; a review before it goes out.',
          '**Client onboarding.** Checklist execution, kickoff document assembly, task creation from a fixed sequence.',
          '**Inbox and lead triage.** Classify, route, draft replies, enrich records. High volume, low blast radius when gated.',
        ],
      },
      {
        h2: 'What to avoid first',
        paragraphs: [
          'Anything with no written method (you would be automating folklore), anything that runs four times a year (no payback on setup), and anything where a wrong output is irreversible without a human gate.',
          'Also avoid cross-team consensus picks. The first workflow should have one owner who feels the pain weekly and will defend the review cadence.',
        ],
      },
      {
        h2: 'How to start',
        paragraphs: [
          'The [Billable-Hour Leak Audit](/diagnostics/billable-hour-leak) scores your candidate workflows on these factors and ranks them, with the knowledge gaps named per candidate. The [our delivery engagements](/pricing) then ships the winner as your first production agent with approval gates attached.',
        ],
      },
    ],
    faqs: [
      {
        q: 'What if nothing is documented?',
        a: 'Choose the workflow a senior person can walk through in an hour, and record that walkthrough as the method. Documentation is a one-time cost that the workflow then pays back every week.',
      },
      {
        q: 'How long should the first workflow take to reach production?',
        a: 'One workflow, one owner, and clear inputs should reach a reviewed production run in weeks rather than quarters. If it takes longer, scope is usually the problem: narrow the inputs and the outputs until it runs end to end.',
      },
      {
        q: 'Should we automate the workflow clients pay us for?',
        a: 'Often yes, but with review kept human: the agent assembles from your company brain and past work, and your expert decides what ships. Automate assembly, not judgment.',
      },
    ],
    related: ['how-to-build-an-agent-workforce', 'human-in-the-loop-vs-human-on-the-loop', 'company-brain-explained'],
    cta: 'audit',
  },
  {
    slug: 'how-to-maintain-your-company-brain',
    title: 'How to Maintain Your Company Brain',
    description:
      'Keeping a company brain accurate: owners per collection, a review cadence, what to update after each project, and the decay signals to watch.',
    category: 'Playbooks',
    keywords: [
      'company brain maintenance',
      'knowledge base upkeep',
      'knowledge management cadence',
      'how to keep ai knowledge current',
      'company knowledge base process',
    ],
    published: '2026-11-14',
    updated: '2026-11-14',
    readingTime: '2 min read',
    answer:
      'A company brain stays accurate when every collection has one named owner, updates are triggered by real events (a project closes, a price changes, a new case study ships), and the whole repository gets a short scheduled review. In practice: weekly event-driven updates take minutes, a monthly owner pass catches drift, and quarterly you retire stale pages. Stale brain, wrong agent output.',
    takeaways: [
      'One owner per collection; shared ownership means nobody updates it.',
      'Update on events (project close, pricing change) and on a short calendar, whichever comes first.',
      'The maintenance cost is minutes per week, not a documentation project.',
      'Retire old material; an outdated page is worse than a missing one.',
      'See which collections your audit found missing with the free [Billable-Hour Leak Audit](/diagnostics/billable-hour-leak).',
    ],
    sections: [
      {
        h2: 'The short answer',
        paragraphs: [
          'Maintenance fails for one reason: nobody owns it. A brain without an owner drifts within a quarter, and every agent reading it inherits that drift as confident fact.',
          'The working pattern is small and continuous: event-driven updates plus a scheduled pass. Not an annual cleanup project.',
        ],
      },
      {
        h2: 'Ownership: one name per collection',
        paragraphs: [
          'Each collection (services, processes and SOPs, past work, positioning, voice, pricing, client history) gets exactly one owner. The owner is not the person who writes every line; they are the person accountable for it being current.',
          'Ownership should live in the repository itself, as a field at the top of the collection, so it survives staff changes and is visible to anyone editing.',
        ],
      },
      {
        h2: 'Update on events, then on the calendar',
        paragraphs: ['Two triggers cover almost everything:'],
        list: [
          '**Event triggers (same day):** a project closes (add the case study, extract what changed), pricing or packaging changes, a new objection shows up twice in sales, a process is rewritten.',
          '**Calendar triggers (minutes a week):** owner skims their collection, fixes what changed, flags what they are unsure about, retires what is stale.',
          '**Quarterly:** retire or archive outdated material and check that the [agent workflows](/guides/how-to-choose-your-first-agent-workflow) still match how the firm actually works.',
        ],
      },
      {
        h2: 'Decay signals to watch',
        paragraphs: [
          'Agents surface decay fast. Watch for: answers that contradict each other, output citing a case study or price you retired, agents escalating questions they should be able to answer, and team members bypassing the brain because they do not trust it.',
          'That last signal matters most. Trust loss is faster than content rot: once the team routes around the brain, it stops receiving the updates that keep it true.',
        ],
      },
      {
        h2: 'How to start',
        paragraphs: [
          'The [Billable-Hour Leak Audit](/diagnostics/billable-hour-leak) maps which collections you have and which are missing, so maintenance starts from a known baseline. The [our delivery engagements](/pricing) ships the brain with owners and a maintenance SOP your team runs at handoff.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How much time does maintenance take?',
        a: 'For a small firm with clear owners: minutes per week for event updates and a short monthly pass per collection. The cost of not maintaining is higher: every agent decision rests on the stale parts.',
      },
      {
        q: 'Who should own the brain overall?',
        a: 'One person accountable for the repository as a whole, usually the operator or knowledge lead closest to delivery, with per-collection owners beneath them.',
      },
      {
        q: 'Should the brain live in Notion or GitHub?',
        a: 'Either works. Version control matters more than the brand of tool: you want history, review before changes, and an obvious diff when a fact changes. GitHub, Notion, and Claude Code are all supported starting points.',
      },
    ],
    related: ['company-brain-explained', 'what-is-an-ai-native-organization', 'how-to-build-an-agent-workforce'],
    cta: 'audit',
  },
  {
    slug: 'what-are-agent-skill-files',
    title: 'What Are Agent Skill Files (skill.md)?',
    description:
      'What a skill.md file contains (trigger, brain files, tool connectors, review gate), how agents use them, and how to write your first one.',
    category: 'Technical',
    keywords: [
      'skill.md',
      'agent skill file',
      'ai agent instructions file',
      'how to define an ai agent job',
      'agent prompt specification',
    ],
    published: '2026-11-14',
    updated: '2026-11-14',
    readingTime: '2 min read',
    answer:
      'A skill.md file is the job description for one agent task, written in plain Markdown. It defines when the skill triggers, which company brain files it may read, which tools it may call, and where a human must review before anything ships. Because it is a text file in your repository, the job description is versioned, reviewable, and editable by the same people who maintain your knowledge.',
    takeaways: [
      'skill.md turns an agent task into a reviewable spec: trigger, inputs, tools, gate.',
      'It reads from the company brain instead of embedding facts in the prompt.',
      'Tool connectors are named and bounded per skill, not granted broadly.',
      'The review gate is part of the file, not an afterthought.',
      'Get your first skill written with the free [Billable-Hour Leak Audit](/diagnostics/billable-hour-leak).',
    ],
    sections: [
      {
        h2: 'The short answer',
        paragraphs: [
          'An agent needs a job description the same way a new hire does. A skill.md file is that: one Markdown file describing a single task, its inputs, its tools, and its limits, kept next to the knowledge the task reads.',
          'The format matters less than the properties: it is plain text, it lives in version control, and reviewing a change to it is a pull request rather than a configuration screen nobody reads.',
        ],
      },
      {
        h2: 'The four parts of a skill',
        paragraphs: ['Every skill file we write has the same four sections, so review is predictable:'],
        list: [
          '**Trigger.** What starts this skill and what a good output looks like: a request for a proposal draft, a new lead arriving, a Monday reporting job.',
          '**Brain files read.** Which collections the skill may use: past work and case studies, services and pricing rules, brand voice. Naming them keeps the agent on confirmed facts.',
          '**Tool connectors.** The specific tools the skill may call and what it may do with each: read the CRM, create a draft document, never send.',
          '**review gate.** Where a person approves before anything leaves the system, and who that person is.',
        ],
      },
      {
        h2: 'Why files instead of a control panel',
        paragraphs: [
          'Because your company brain is already a repository, keeping agent jobs in the same place means knowledge and behavior are reviewed together. A pricing change and the skill that quotes pricing show up in the same history.',
          'It also keeps you unbound: the skills travel with your repository, so the system can be handed to your team or run elsewhere without a platform export.',
        ],
      },
      {
        h2: 'A minimal first skill',
        paragraphs: [
          'Start narrow: one trigger, two brain files, one tool with read access, and an explicit gate. For example: on a proposal request, read case studies and services, draft from a template, create a document, and stop for review. Everything the skill does should be explainable from the four sections above.',
          'Scope creep is the common failure: skills that gradually gain tools without gaining limits. Version control makes that visible: someone can see in the diff that a skill just gained write access.',
        ],
      },
      {
        h2: 'How to start',
        paragraphs: [
          'The [Billable-Hour Leak Audit](/diagnostics/billable-hour-leak) designs your starter team and names the first workflow. The [our delivery engagements](/pricing) ships it as a production skill file with connectors and a review gate wired into your stack.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is skill.md a standard?',
        a: 'It is a convention, not a formal specification: a Markdown file describing one agent capability in a consistent structure. The value comes from the shared sections (trigger, brain files, tools, gate) rather than from any governing body.',
      },
      {
        q: 'Do we write these ourselves?',
        a: 'You can. Because they are plain Markdown, a technical founder or operator can draft and review them. If you would rather not, the delivery engagement writes them with you during handoff so your team can maintain them afterward.',
      },
      {
        q: 'How is a skill file different from a prompt?',
        a: 'A prompt is the instruction text. A skill file is the full specification around it: which brain files it reads, which tools it may call, what triggers it, and where review is required. The prompt is one section of the file.',
      },
    ],
    related: ['how-to-build-an-agent-workforce', 'company-brain-explained', 'human-in-the-loop-vs-human-on-the-loop'],
    cta: 'build',
  },
]
