import type { Article } from './types'

// AI-native organization guides: company brains, agent workforces, org audits, knowledge layers.
export const BATCH_6: Article[] = [
  {
    slug: 'what-is-an-ai-native-organization',
    title: 'What Is an AI-Native Organization?',
    description:
      'A practical definition of AI-native organizations: company brains, agent workforces, governed workflows, and the operating model that turns scattered knowledge into reliable AI work.',
    category: 'Foundations',
    keywords: [
      'what is an ai-native organization',
      'ai-native company',
      'ai native business operating model',
      'company brain definition',
      'agent workforce',
    ],
    published: '2026-11-14',
    updated: '2026-11-14',
    readingTime: '2 min read',
    answer:
      'An AI-native organization is a company whose operating knowledge lives in one maintained company brain and whose workflows run through a governed agent workforce. Humans set strategy, approve sensitive actions, and own outcomes. Agents handle research, drafting, routing, and reporting from that shared brain, so answers stay consistent and work does not depend on whoever happens to be free.',
    takeaways: [
      'AI-native is an operating model, not a conversational agent on your website.',
      'The company brain holds services, past work, processes, voice, and pricing so agents stop guessing.',
      'An agent workforce does real jobs with review gates, not toy demos.',
      'Start with one workflow, prove it, then expand.',
      'See your gaps with the free [AI-Native Ops Diagnostics](/diagnostics/ai-native-ops).',
    ],
    sections: [
      {
        h2: 'The short answer',
        paragraphs: [
          'Most teams already use AI. Few are AI-native. The difference is structural. An AI-native organization keeps the facts agents need in one place, assigns agents clear jobs with review, and measures whether work actually got easier.',
          'That structure is what lets a proposal writer pull the right case study, an onboarding agent follow your real checklist, and an assistant answer "what do you sell and for how much" the same way your best salesperson would.',
        ],
      },
      {
        h2: 'The four parts',
        paragraphs: ['Every AI-native organization we build has the same four parts.'],
        list: [
          '**Company brain.** A version-controlled knowledge layer: services, past work, processes, brand voice, pricing rules, and the gaps between what is written and what people actually do.',
          '**Agent workforce.** A small set of agents with named jobs, owners, and review gates. One production agent first, then a roadmap, not twenty half-wired bots.',
          '**Governed tools.** MCP or API connectors that let agents read approved context and act only inside clear boundaries. Slack, CRM, Notion, GitHub, email: whatever you already run.',
          '**Human control.** Anything client-facing, financial, or irreversible waits for explicit human approval. Agents propose. Your team decides.',
        ],
      },
      {
        h2: 'Why models alone are not enough',
        paragraphs: [
          'Models keep improving, but they still do not know your scoping rules, your discount policy, or which case study matches a fintech buyer. Without a brain, every agent re-derives the company from stale PDFs and chat history. That is how you get confident nonsense.',
          'An AI-native setup inverts that. The model does what models are good at: drafting, classifying, summarizing. The brain does what only your company can do: state the truth about how you work.',
        ],
      },
      {
        h2: 'What changes day to day',
        paragraphs: [
          'RFP and proposal prep stops starting from a blank page. Client onboarding follows the same checklist every time. Reporting pulls from shared metrics instead of three spreadsheets. New hires ask the brain instead of interrupting the same senior person.',
          'None of that requires replacing your stack. It requires one maintained source of truth and a first agent wired into a workflow you already run.',
        ],
      },
      {
        h2: 'How to start',
        paragraphs: [
          'Run the free [AI-Native Ops Diagnostics](/diagnostics/ai-native-ops). It maps the brain your agents need, designs a starter team, and recommends the first workflow. Prefer to see how machines read your public site first? Use the free [AI-Native Website Audit](/diagnostics/ai-native-website). When you are ready to build, the [engagement options](/pricing) ships the brain plus one production agent in 5 days.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is an AI-native organization the same as "using ChatGPT at work"?',
        a: 'No. ChatGPT is a tool people open. An AI-native organization has a company brain those tools and agents read from, defined jobs for agents, and approval gates on sensitive actions. Usage without structure does not create a durable operating advantage.',
      },
      {
        q: 'Do we need to replace our CRM, Slack, or Notion?',
        a: 'No. The brain can live in GitHub, Notion, or Claude Code, and agents connect to the tools you already use through MCP or APIs. We design around your stack, not a forced migration.',
      },
      {
        q: 'How many agents should we start with?',
        a: 'One production agent on a high-ROI workflow: proposals, lead enrichment, onboarding, or reporting. Expansion follows proof. The audit and delivery engagement both include a prioritized roadmap for the next agents.',
      },
    ],
    related: ['company-brain-explained', 'how-to-build-an-agent-workforce', 'ai-native-org-readiness-checklist'],
    cta: 'audit',
  },
  {
    slug: 'company-brain-explained',
    title: 'What Is a Company Brain (and How Do You Build One)?',
    description:
      'What a company brain is, what it must contain (services, past work, processes, voice, pricing), how to structure it, and how to keep it from going stale.',
    category: 'Foundations',
    keywords: [
      'company brain',
      'business knowledge layer for ai',
      'organizational knowledge base for agents',
      'structured company knowledge',
      'ai knowledge base for business',
    ],
    published: '2026-11-14',
    updated: '2026-11-14',
    readingTime: '2 min read',
    answer:
      'A company brain is a single, maintained, machine-readable source of truth about how your business works: services, past work, processes, voice, pricing, and the rules agents must follow. You build it by extracting what already exists (decks, SOPs, CRM notes), filling gaps with the people who own the work, storing it as structured markdown in a tool your team already uses, and reviewing it on a fixed cadence so it does not rot.',
    takeaways: [
      'Five collections matter first: services, past work, processes, voice, pricing.',
      'Write for agents and humans: short facts, clear owners, no marketing fluff.',
      'Version control it (Git, Notion history, or Claude Code) like any other production asset.',
      'Assign an owner and a review cadence; a stale brain is worse than no brain.',
      'Map what you are missing with the free [AI-Native Ops Diagnostics](/diagnostics/ai-native-ops).',
    ],
    sections: [
      {
        h2: 'What belongs in the brain',
        paragraphs: [
          'Start with the five collections agents hit first when they try to represent or act for you.'],
        list: [
          '**Services.** What you sell, who it is for, what is in and out of scope, typical timelines.',
          '**Past work.** Case studies, outcomes, industries, proof points an agent can quote without inventing numbers.',
          '**Processes.** SOPs, delivery steps, approval paths, escalation rules.',
          '**Voice.** Tone, words you use, words you refuse, examples of good copy.',
          '**Pricing.** Published prices, discount rules, what requires a human quote.',
        ],
      },
      {
        h2: 'Format: markdown over slide decks',
        paragraphs: [
          'Agents and crawlers handle plain structure better than PDFs. One file or folder per topic, stable headings, bullet facts, explicit "unknown" when something is not documented. Put it where your team already works: a private GitHub repo, a Notion database, or a Claude Code project.',
          'If a fact only lives in someone’s head, the brain should say so. "Needs input from delivery lead" is a valid state. Invented completeness is not.',
        ],
      },
      {
        h2: 'How to extract what you already have',
        paragraphs: [
          'Pull from the usual suspects: website and sales decks, proposal templates, onboarding checklists, pricing pages, past SOWs, and the answers your best people give on calls. Cluster them into the five collections. Delete contradictions. Mark confidence: drafted from public info vs confirmed by an owner.',
          'Our free [AI-Native Ops Diagnostics](/diagnostics/ai-native-ops) does this pass on your public presence and emails you a map of what exists and what is missing.',
        ],
      },
      {
        h2: 'Keeping it alive',
        paragraphs: [
          'A brain without an owner becomes a museum. Assign one person (or a rotating role) to review pricing and services monthly, processes after every delivery change, and voice after every major campaign. Wire updates into the same places you already ship: PR review for Git, page comments for Notion.',
          'Agents should cite the brain, not the internet, for company facts. When the brain changes, every agent that reads it inherits the fix.',
        ],
      },
      {
        h2: 'From brain to agent team',
        paragraphs: [
          'The brain is necessary, not sufficient. Agents still need jobs, tool access, and review gates. That is the agent workforce half of an [AI-native organization](/guides/what-is-an-ai-native-organization). The [engagement options](/pricing) ships both: a version-controlled brain and one production agent wired into your tools.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is a company brain just a Notion wiki?',
        a: 'A wiki is a place to put pages. A company brain is structured for retrieval and action: fixed collections, owner-confirmed facts, pricing and process rules, and an explicit gap list. Format matters less than discipline and completeness for the workflows agents actually run.',
      },
      {
        q: 'Where should we store it?',
        a: 'Where your team already collaborates and where history is preserved: private Git, Notion, or Claude Code. Avoid a single shared drive folder of mixed PDFs. Version history is part of the product.',
      },
      {
        q: 'How long does it take to build the first version?',
        a: 'A public-surface draft can be mapped in the free audit in minutes. A confirmed first version for one workflow usually takes days of owner input, not months. The delivery engagement packages extraction, structure, and handoff in a 5-Day AI-Native Service Firm Sprint.',
      },
    ],
    related: ['what-is-an-ai-native-organization', 'how-to-build-an-agent-workforce', 'ai-native-org-readiness-checklist'],
    cta: 'audit',
  },
  {
    slug: 'how-to-build-an-agent-workforce',
    title: 'How to Build an Agent Workforce (Without Breaking Trust)',
    description:
      'A step-by-step way to design, ship, and expand an agent workforce: pick one workflow, define jobs and review gates, wire tools, measure, then scale.',
    category: 'Playbooks',
    keywords: [
      'how to build an ai agent workforce',
      'ai agents for business workflows',
      'multi agent team for company',
      'human in the loop agents',
      'agent workforce design',
    ],
    published: '2026-11-14',
    updated: '2026-11-14',
    readingTime: '2 min read',
    answer:
      'Build an agent workforce by choosing one high-ROI workflow, defining the minimum company brain that workflow needs, designing one production agent with a named owner and a review gate, wiring only the tools it needs, and measuring cycle time and error rate for two weeks before you add the next agent. Expand from proof, not from an org chart of bots.',
    takeaways: [
      'One workflow first: proposals, onboarding, lead enrichment, or reporting.',
      'Every agent needs a job description, tools, brain access, and a review gate.',
      'Human approval on anything client-facing or financial, by default.',
      'Measure cycle time and rework before you celebrate automation.',
      'Get a starter team design from the free [AI-Native Ops Diagnostics](/diagnostics/ai-native-ops).',
    ],
    sections: [
      {
        h2: 'Pick the workflow, not the agent',
        paragraphs: [
          'Start where time is burned weekly and errors are expensive: proposal drafting from past case studies, client onboarding checklists, lead research before outreach, or recurring client reporting. Write the current human path in five steps. If you cannot write the path, you are not ready to automate it.',
        ],
      },
      {
        h2: 'Define the agent like a hire',
        paragraphs: ['For each agent, answer these before you write a prompt.'],
        list: [
          '**Job.** One sentence: what outcome does this agent own?',
          '**Brain inputs.** Which collections (services, past work, pricing, voice) does it read?',
          '**Tools.** Which systems may it read or write? Read-only first.',
          '**Review gate.** What must a human approve before anything leaves the building?',
          '**Escalation.** When does it stop and hand off?',
        ],
      },
      {
        h2: 'Ship the smallest useful version',
        paragraphs: [
          'Wire one agent into one tool path. Prefer drafts a human sends over autonomous sends. Keep the brain slice small and confirmed. Run it on real work for two weeks next to the human process. Log every correction: those corrections are the next brain updates and the next guardrails.',
        ],
      },
      {
        h2: 'Measure what matters',
        paragraphs: [
          'Track time-to-first-draft, human edit rate, and cycle time end to end. Do not track "messages sent by agent" as a success metric. If edit rate stays high, the brain or the job definition is wrong, not the model.',
        ],
      },
      {
        h2: 'Expand in roadmap order',
        paragraphs: [
          'After the first agent is boringly reliable, add the next one that shares the same brain slice: proposal writer → onboarding coordinator → reporting analyst. Shared context compounds; twenty isolated agents do not. The delivery engagement includes a five-agent roadmap with tool dependencies and build order.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Should agents email clients autonomously?',
        a: 'Not at first. Ship drafts with human send. Add autonomy only for low-risk, high-volume paths after edit rates stay low for weeks. Sensitive and transactional actions always keep explicit human approval.',
      },
      {
        q: 'How is this different from Zapier automations?',
        a: 'Zapier moves data on rules you hardcode. An agent workforce interprets messy inputs (a half-written RFP, a messy CRM note) using the company brain, then drafts or routes work. Rules still matter; the brain is what stops the automation from inventing facts.',
      },
      {
        q: 'What if our processes are a mess?',
        a: 'That is normal, and it is what the audit surfaces. Document the path as it actually runs, not as the handbook claims. Clean the highest-volume workflow first; leave the long tail for later.',
      },
    ],
    related: ['what-is-an-ai-native-organization', 'company-brain-explained', 'ai-native-org-readiness-checklist'],
    cta: 'audit',
  },
  {
    slug: 'ai-native-org-readiness-checklist',
    title: 'AI-Native Organization Readiness Checklist (24 Checks)',
    description:
      'A 24-check checklist across knowledge, agents, tools, governance, and site legibility so you know whether your company is ready for an AI-native operating model.',
    category: 'Playbooks',
    keywords: [
      'ai native organization checklist',
      'ai readiness checklist for companies',
      'agent readiness checklist',
      'is our company ready for ai agents',
      'ai operations readiness',
    ],
    published: '2026-11-14',
    updated: '2026-11-14',
    readingTime: '2 min read',
    answer:
      'You are ready for an AI-native operating model when your company facts live in one owned place, at least one workflow is fully documented, agents have a single production job with a review gate, tools are connected read-only first, pricing and voice are unambiguous, and your public site is legible to both people and machines. Score yourself across the 24 checks below, then run the free audit for an external pass.',
    takeaways: [
      'Score five areas: knowledge, workflow, agents, governance, and public legibility.',
      'Missing docs and ambiguous pricing block agents more than model choice does.',
      'One documented workflow beats ten vague automation ideas.',
      'Governance (approval gates, audit logs) is a ship requirement, not a phase two.',
      'Validate externally with the free [AI-Native Ops Diagnostics](/diagnostics/ai-native-ops) and [AI-Native Website Audit](/diagnostics/ai-native-website).',
    ],
    sections: [
      {
        h2: 'How to use this checklist',
        paragraphs: [
          'Mark each item yes, partial, or no. Aim for yes on governance and pricing before you expand agents. Partial on brain completeness is fine for a first workflow if the gaps are labeled.',
        ],
      },
      {
        h2: 'Knowledge (company brain)',
        paragraphs: [''],
        list: [
          'Services are written with scope and who they are for.',
          'At least three past-work examples exist with real context (no invented metrics).',
          'Current delivery process is documented as steps, not folklore.',
          'Brand voice has examples of good and bad copy.',
          'Pricing or pricing rules are written down, including what needs a human quote.',
          'One owner is named for keeping the above current.',
          'Contradictions between site, decks, and proposals have been resolved.',
          'Gaps are labeled "needs input" instead of guessed.',
        ],
      },
      {
        h2: 'Workflow and agents',
        paragraphs: [''],
        list: [
          'One high-ROI workflow is written end to end in five steps.',
          'A single production agent has a one-sentence job description.',
          'The agent has a named human owner.',
          'A review gate exists before anything client-facing or financial leaves.',
          'Escalation path is written (when the agent stops).',
          'Tools for the first agent are listed and scoped (read vs write).',
          'Success metrics are defined: cycle time, edit rate, or rework.',
        ],
      },
      {
        h2: 'Governance and public legibility',
        paragraphs: [''],
        list: [
          'Sensitive actions require explicit human approval.',
          'Agent activity can be logged or reviewed after the fact.',
          'Public site states services, audience, and pricing clearly to a stranger.',
          'FAQ answers the real buying questions in plain language.',
          'Site is crawlable: robots.txt allows major AI crawlers, sitemap is clean.',
          'Machine-readable layer exists: schema, llms.txt or markdown mirrors, or both.',
          'Facts on site match facts in proposals and social profiles.',
          'A free external audit has been run and priority fixes are queued.',
        ],
      },
      {
        h2: 'What to do with your score',
        paragraphs: [
          'Strong on knowledge, weak on agents: you are ready to ship the first workflow. Strong on agents, weak on governance: stop expanding until approval gates and logs exist. Weak everywhere: start with the free [AI-Native Ops Diagnostics](/diagnostics/ai-native-ops) for a blueprint, or the [AI-Native Website Audit](/diagnostics/ai-native-website) if the public site is the bottleneck.',
          'When you want the system built for you, the [engagement options](/pricing) covers brain, first agent, roadmap, and handoff in a 5-Day AI-Native Service Firm Sprint.',
        ],
      },
    ],
    faqs: [
      {
        q: 'What score means we are ready?',
        a: 'There is no universal number. The hard gates are: pricing rules written, one documented workflow, a review gate on sensitive actions, and an owner for the brain. Everything else can improve while the first agent runs.',
      },
      {
        q: 'Does this checklist replace the free audit?',
        a: 'No. This is a self-check. The AI-Native Ops Diagnostics researches your public presence and designs a starter brain and team. The AI-Native Website Audit scores how machines read your website. Use the checklist to know what questions to ask.',
      },
      {
        q: 'How often should we re-run it?',
        a: 'Quarterly, or after a pricing change, a major rebrand, or your first agent going live. Readiness drifts the same way documentation does.',
      },
    ],
    related: ['what-is-an-ai-native-organization', 'company-brain-explained', 'how-to-build-an-agent-workforce'],
    cta: 'audit',
  },
]
