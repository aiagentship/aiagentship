// Static sample blueprint for the AI-Native Org Audit.
//
// A read-only example of what a finished blueprint looks like, rendered on
// /ai-native-org-audit/sample. The company is fictional (northwind-advisory.example),
// the numbers are illustrative, and nothing here is a real customer result or a
// guarantee. It mirrors the real ResultPayload shape exactly so the sample page
// and the real results page can never drift apart.

import { BOOKING_URL, WORKFORCE_KIT_URL, ORG_BUILD_URL, absoluteUrl } from '../offer.ts'
import type { ResultPayload } from './serialize.ts'

const GENERATED_AT = '2026-10-06T09:00:00.000Z'

export const SAMPLE_PAYLOAD: ResultPayload = {
  resultId: 'sample',
  domain: 'northwind-advisory.example',
  confirmed: true,
  generatedAt: GENERATED_AT,
  partial: false,
  warnings: [],

  scores: {
    overall: 62,
    preliminary: false,
    note: 'A mid-size profile: services and proof are public, but pricing, process detail and review rules are not written down yet.',
    dimensions: [
      {
        key: 'knowledge',
        label: 'Knowledge readiness',
        score: 68,
        explanation: 'How much usable company knowledge already exists in a findable place.',
        inferredShare: 0.45,
      },
      {
        key: 'workflow',
        label: 'Workflow readiness',
        score: 57,
        explanation: 'How clearly the repeatable work is identified and how much of it is written down.',
        inferredShare: 0.3,
      },
      {
        key: 'tools',
        label: 'Tool and data access',
        score: 64,
        explanation: 'Whether the tools an agent would need are known and reachable.',
        inferredShare: 0.4,
      },
      {
        key: 'team',
        label: 'Team readiness',
        score: 70,
        explanation: 'Whether someone can own an agent and review its work.',
        inferredShare: 0.2,
      },
      {
        key: 'governance',
        label: 'Governance',
        score: 51,
        explanation: 'How clear the guardrails are for letting an agent do real work.',
        inferredShare: 0.5,
      },
    ],
  },

  executiveSummary:
    'Northwind Advisory (a fictional 12-person consulting firm used for this sample) explains its services clearly in public, but pricing, step-by-step processes and case outcomes live in slide decks and people’s heads. Four repeatable workflows stand out: proposal drafting, client onboarding, monthly reporting and inbound lead triage. With seven Company Brain collections filled in and a six-agent team where every agent has a named human owner and a review gate, this firm could start with one agent on proposal drafting and grow from there. This is guidance for planning, not a guarantee of results.',

  workflows: [
    {
      id: 'wf-proposal-drafting',
      name: 'Proposal drafting',
      classification: 'agent_runs_it_with_review',
      automationPotential: 78,
      weeklyHours: 6,
      estimatedHoursSavedPerWeek: 3.6,
      hoursSavedFormula: '6 hours/week x 60% (assumption for "agent runs it with review")',
      rationale:
        'Drafting repeats a stable structure from past proposals and service descriptions, which is exactly the material a Company Brain holds. A person still shapes scope and price before anything goes to a client.',
    },
    {
      id: 'wf-client-onboarding',
      name: 'Client onboarding',
      classification: 'agent_assists_a_person',
      automationPotential: 55,
      weeklyHours: 4,
      estimatedHoursSavedPerWeek: 1.4,
      hoursSavedFormula: '4 hours/week x 35% (assumption for "agent assists a person")',
      rationale:
        'Checklist assembly and document collection can be drafted automatically, but kickoff conversations and contract questions stay with a person.',
    },
    {
      id: 'wf-monthly-reporting',
      name: 'Monthly client reporting',
      classification: 'agent_runs_it_with_review',
      automationPotential: 72,
      weeklyHours: 3,
      estimatedHoursSavedPerWeek: 1.8,
      hoursSavedFormula: '3 hours/week x 60% (assumption for "agent runs it with review")',
      rationale:
        'The report shape is fixed and the inputs are structured, so an agent can assemble a first draft every month. A consultant reviews the numbers before the client sees them.',
    },
    {
      id: 'wf-inbound-triage',
      name: 'Inbound lead triage',
      classification: 'keep_human_led',
      automationPotential: 38,
      weeklyHours: 2,
      estimatedHoursSavedPerWeek: 0.1,
      hoursSavedFormula: '2 hours/week x 5% (assumption for "keep human-led for now")',
      rationale:
        'Volume is low and the judgement call matters: who to reply to first is a partner decision. Keep it human-led until the rest of the brain is in place.',
    },
  ],

  brainMap: [
    {
      name: 'services',
      exists: 'exists',
      detail: 'Four service lines with descriptions and deliverables, published on the public site.',
      only_company_can_supply: 'Which services are actively sold right now versus retired.',
    },
    {
      name: 'past_work_and_cases',
      exists: 'partial',
      detail: 'Three case studies public; the wider project history sits in an internal deck.',
      only_company_can_supply: 'Outcomes, timelines and client-approved quotes from past engagements.',
    },
    {
      name: 'processes_and_sops',
      exists: 'missing',
      detail: 'No written process documents found; delivery steps live with individual consultants.',
      only_company_can_supply: 'How proposals, onboarding and reporting are actually done, step by step.',
    },
    {
      name: 'icp_and_objections',
      exists: 'partial',
      detail: 'Industries and company sizes are named publicly; common objections are not documented.',
      only_company_can_supply: 'The objections prospects raise and how the firm answers them today.',
    },
    {
      name: 'brand_voice',
      exists: 'exists',
      detail: 'Consistent tone across the site and published articles: plain, direct, evidence-first.',
      only_company_can_supply: 'Phrases and words the firm never uses.',
    },
    {
      name: 'pricing_and_policies',
      exists: 'missing',
      detail: 'No pricing information in public; engagement models are quoted case by case.',
      only_company_can_supply: 'Fee ranges, payment terms and the policies that govern them.',
    },
    {
      name: 'client_history',
      exists: 'partial',
      detail: 'Client list is public in parts; full history with contacts lives in the CRM.',
      only_company_can_supply: 'Who the firm works with, who owns each relationship, and what was promised.',
    },
  ],

  roadmap: [
    {
      phase: '1-5',
      title: 'One agent, minimum brain',
      goals: [
        'Publish services and processes into one place',
        'Start the proposal drafter on a single repeatable workflow',
      ],
      agents: ['proposal-drafter'],
      brain_needed: ['services', 'processes_and_sops'],
    },
    {
      phase: '6-10',
      title: 'Second agent and shared access',
      goals: ['Add the onboarding coordinator', 'Agree what each agent may read and write'],
      agents: ['onboarding-coordinator'],
      brain_needed: ['past_work_and_cases', 'icp_and_objections'],
    },
    {
      phase: '11-14',
      title: 'Review cadence and handoff',
      goals: [
        'Add the report assembler',
        'Set the weekly review the team actually keeps',
        'Hand the system over with a written maintenance routine',
      ],
      agents: ['report-assembler'],
      brain_needed: ['brand_voice', 'pricing_and_policies'],
    },
  ],

  risksAndGuardrails: [
    'Agent drafts for clients are never sent without a named human reading them first.',
    'Pricing stays human-authored until the pricing collection is reviewed and approved.',
    'Client-confidential material stays out of agent context unless the firm explicitly allows it.',
    'Every stored fact keeps its source so a stale claim can be found and corrected.',
  ],

  whatWeNeedFromYou: [
    'One written version of the proposal and onboarding process, even if it is rough.',
    'The fee ranges and policies you are comfortable making visible to agents.',
    'A named owner who will review agent output in the first 30 days.',
  ],

  nextStep: {
    text: 'If you would rather have this built for you, book 15-minute scoping call and we will walk through the AI-Native Org Foundation Build: $2,500 one time, delivered in 14 days, with optional monthly support after delivery.',
    bookingUrl: `${BOOKING_URL}?org_audit_run=sample`,
  },

  resultUrl: absoluteUrl('/ai-native-org-audit/sample'),

  team: {
    agents: [
      {
        id: 'proposal-drafter',
        name: 'Proposal Drafter',
        mission: 'Assemble a first draft of new proposals from approved services, past cases and fee ranges.',
        owner_role: 'Managing partner',
        trigger: 'A qualified request for proposal arrives',
        cadence: 'Per proposal',
        inputs: ['Request for proposal', 'Services collection', 'Past cases collection'],
        outputs: ['Proposal draft with sources'],
        tools_and_integrations: ['Document workspace', 'CRM'],
        skills: [
          'Matching past case studies to a new brief',
          'Drafting scope and deliverables from approved services',
          'Applying approved fee ranges without improvising',
        ],
        recommended_tools: [
          { tool: 'Document workspace', use: 'Assemble the proposal draft from templates' },
          { tool: 'CRM', use: 'Read the enquiry and record the next step' },
        ],
        autonomy_level: 'drafts',
        human_review_gate: 'The owning partner rewrites scope and price and approves before it is sent.',
        handoffs: [{ to: 'quality-reviewer', from: 'proposal-drafter', passes: 'Draft with its sources attached' }],
        existing_metric: 'Hours from request to first draft',
        risks_and_guardrails: ['Quoting from a stale case or fee range'],
        effort: 'low',
        dependencies: ['Services and past cases collections'],
        evidence_refs: ['wf-proposal-drafting'],
      },
      {
        id: 'onboarding-coordinator',
        name: 'Onboarding Coordinator',
        mission: 'Prepare the kickoff checklist, collect the right documents and draft the welcome note for each new client.',
        owner_role: 'Delivery lead',
        trigger: 'A contract is signed',
        cadence: 'Per new client',
        inputs: ['Signed contract', 'Client answers'],
        outputs: ['Kickoff checklist', 'Document request list'],
        tools_and_integrations: ['Project tracker', 'Email'],
        skills: [
          'Running a fixed kickoff checklist without skipping steps',
          'Collecting missing client documents',
          'Drafting kickoff agendas and reminder messages',
        ],
        recommended_tools: [
          { tool: 'Project tracker', use: 'Create and track the kickoff checklist' },
          { tool: 'Email', use: 'Draft document requests for the delivery lead to send' },
        ],
        autonomy_level: 'acts_with_approval',
        human_review_gate: 'The delivery lead approves every message that goes to the client.',
        handoffs: [],
        existing_metric: 'Days from signature to kickoff',
        risks_and_guardrails: ['Requesting documents the client does not have yet'],
        effort: 'medium',
        dependencies: ['Processes and onboarding checklist'],
        evidence_refs: ['wf-client-onboarding'],
      },
      {
        id: 'report-assembler',
        name: 'Report Assembler',
        mission: 'Pull the month’s structured inputs into the standard client report format for consultant review.',
        owner_role: 'Consultant',
        trigger: 'The monthly reporting date is reached',
        cadence: 'Monthly',
        inputs: ['Project tracker export', 'Report template'],
        outputs: ['Report draft'],
        tools_and_integrations: ['Project tracker', 'Spreadsheet'],
        skills: [
          'Pulling figures from structured sources into the report template',
          'Spotting anomalies and figures that need a human check',
          'Writing a plain-language narrative around the numbers',
        ],
        recommended_tools: [
          { tool: 'Spreadsheet', use: 'Pull the month’s figures into the report template' },
          { tool: 'Project tracker', use: 'Read project status and hours' },
        ],
        autonomy_level: 'drafts',
        human_review_gate: 'A consultant checks every figure before the report reaches the client.',
        handoffs: [{ to: 'quality-reviewer', from: 'report-assembler', passes: 'Report draft with figures linked to sources' }],
        existing_metric: 'Hours spent per report',
        risks_and_guardrails: ['Carrying a wrong figure from an upstream export'],
        effort: 'low',
        dependencies: ['Report template and metric definitions'],
        evidence_refs: ['wf-monthly-reporting'],
      },
      {
        id: 'research-analyst',
        name: 'Research Analyst',
        mission: 'Gather and summarise the background a new engagement needs, with sources attached to every claim.',
        owner_role: 'Consultant',
        trigger: 'A new engagement is opened',
        cadence: 'Per engagement',
        inputs: ['Engagement brief', 'Public sources'],
        outputs: ['Research brief with citations'],
        tools_and_integrations: ['Web search', 'Document workspace'],
        skills: [
          'Finding and assessing sources for a brief',
          'Summarising background material with citations',
          'Separating confirmed facts from assumptions',
        ],
        recommended_tools: [
          { tool: 'Web search', use: 'Gather current background on a new engagement' },
          { tool: 'Document workspace', use: 'Save the sourced brief next to the engagement' },
        ],
        autonomy_level: 'drafts',
        human_review_gate: 'The engagement lead reads the brief and checks the sources before work starts.',
        handoffs: [],
        existing_metric: 'Time from brief to research pack',
        risks_and_guardrails: ['Citing a source that has changed or disappeared'],
        effort: 'low',
        dependencies: ['Past cases and ideal client collections'],
        evidence_refs: ['wf-proposal-drafting', 'wf-inbound-triage'],
      },
      {
        id: 'quality-reviewer',
        name: 'Quality Reviewer',
        mission: 'Check drafted work against the firm’s standards and voice before a person sees it.',
        owner_role: 'Delivery lead',
        trigger: 'Any agent draft is ready for review',
        cadence: 'Continuous during the week',
        inputs: ['Agent drafts', 'Brand voice collection'],
        outputs: ['Review notes on each draft'],
        tools_and_integrations: ['Document workspace'],
        skills: [
          'Checking drafts against the brand voice and standards',
          'Flagging claims that have no source',
          'Returning work with specific, actionable notes',
        ],
        recommended_tools: [
          { tool: 'Document workspace', use: 'Read each draft with its sources attached' },
        ],
        autonomy_level: 'suggests',
        human_review_gate: 'Suggestions only; the human decides what changes.',
        handoffs: [],
        existing_metric: 'Issues found per draft',
        risks_and_guardrails: ['Approving a draft the reviewer did not fully read'],
        effort: 'low',
        dependencies: ['Brand voice and process collections'],
        evidence_refs: ['wf-proposal-drafting', 'wf-monthly-reporting'],
      },
      {
        id: 'inbox-triager',
        name: 'Inbox Triager',
        mission: 'Sort inbound enquiries, draft a reply and flag which ones a partner should answer personally.',
        owner_role: 'Operations manager',
        trigger: 'A new enquiry lands in the shared inbox',
        cadence: 'Daily',
        inputs: ['Shared inbox', 'Ideal client collection'],
        outputs: ['Suggested reply draft', 'Priority flag'],
        tools_and_integrations: ['Email'],
        skills: [
          'Classifying inbound messages by intent and urgency',
          'Drafting routine replies in the brand voice',
          'Escalating anything unusual with context attached',
        ],
        recommended_tools: [
          { tool: 'Email', use: 'Sort the shared inbox and draft routine replies' },
          { tool: 'CRM', use: 'Look up who is writing in and what they bought' },
        ],
        autonomy_level: 'suggests',
        human_review_gate: 'No reply is sent without a person pressing send.',
        handoffs: [{ to: 'research-analyst', from: 'inbox-triager', passes: 'Account background for a priority enquiry' }],
        existing_metric: 'Time to first reply',
        risks_and_guardrails: ['Misreading the priority of an enquiry'],
        effort: 'low',
        dependencies: ['Ideal client and objection collections'],
        evidence_refs: ['wf-inbound-triage'],
      },
    ],
    departments: [
      {
        name: 'leadership',
        focus: 'Owns what gets automated next, the review gates, and anything that leaves the firm.',
        agents: [],
      },
      {
        name: 'research',
        focus: 'Gathers the background new engagements need and keeps sources attached to every claim.',
        agents: ['research-analyst'],
      },
      {
        name: 'sales',
        focus: 'Drafts proposals and keeps pipeline records accurate after every conversation.',
        agents: ['proposal-drafter'],
      },
      {
        name: 'marketing',
        focus: 'Keeps published content and positioning consistent with the brand voice.',
        agents: [],
      },
      {
        name: 'operations',
        focus: 'Runs onboarding, reporting and the shared inbox day to day.',
        agents: ['onboarding-coordinator', 'report-assembler', 'inbox-triager'],
      },
      {
        name: 'customer_support',
        focus: 'Answers client questions with the same approved wording every time.',
        agents: [],
      },
      {
        name: 'finance',
        focus: 'Tracks invoicing and fee ranges; pricing stays human-approved.',
        agents: [],
      },
      {
        name: 'agent_workforce',
        focus: 'Houses the agents themselves: their jobs, limits and weekly review.',
        agents: ['quality-reviewer'],
      },
    ],
    tool_recommendations: [
      {
        category: 'Knowledge base',
        why: 'Where the seven Company Brain collections live so every agent reads the same facts.',
        examples: ['Notion', 'GitHub', 'Google Docs'],
      },
      {
        category: 'CRM',
        why: 'Holds the enquiry, client and pipeline records the proposal and triage agents read.',
        examples: ['HubSpot', 'Pipedrive', 'Airtable'],
      },
      {
        category: 'Task and queue tracking',
        why: 'Gives each agent a work queue and the owners a place to see what is pending review.',
        examples: ['ClickUp', 'Asana', 'Linear'],
      },
      {
        category: 'Team chat',
        why: 'Where review gates and escalations reach the accountable human.',
        examples: ['Slack', 'Microsoft Teams'],
      },
      {
        category: 'Documents and spreadsheets',
        why: 'Where drafts are assembled and the monthly figures are pulled from.',
        examples: ['Google Workspace', 'Microsoft 365'],
      },
    ],
    team_map_mermaid:
      'graph TD\n  proposal-drafter["Proposal Drafter"]\n  onboarding-coordinator["Onboarding Coordinator"]\n  report-assembler["Report Assembler"]\n  research-analyst["Research Analyst"]\n  quality-reviewer["Quality Reviewer"]\n  inbox-triager["Inbox Triager"]\n  human["Human owners"]\n  proposal-drafter --> quality-reviewer\n  report-assembler --> quality-reviewer\n  proposal-drafter --> human\n  onboarding-coordinator --> human\n  report-assembler --> human\n  research-analyst --> human\n  quality-reviewer --> human\n  inbox-triager --> human',
    shared_brain_access_rules: [
      'Every agent may read the services and processes collections.',
      'Only the owning human writes to a stored fact; agents propose changes with their source.',
    ],
    escalation_path:
      'Any output that leaves the company, or any figure a client would see, goes back to the accountable human before it is sent.',
    review_cadence: 'A short weekly review of agent output, plus a check on anything client-facing as it happens.',
    build_order: [
      { agent_id: 'proposal-drafter', minimum_brain: 'Services and one written proposal process.' },
      { agent_id: 'onboarding-coordinator', minimum_brain: 'The onboarding checklist as a written process.' },
      { agent_id: 'report-assembler', minimum_brain: 'Report template and metric definitions.' },
      { agent_id: 'research-analyst', minimum_brain: 'Past cases and ideal client collections.' },
      { agent_id: 'quality-reviewer', minimum_brain: 'Brand voice and review standards.' },
      { agent_id: 'inbox-triager', minimum_brain: 'Ideal client and objection collections.' },
    ],
    top_three: [
      { agent_id: 'proposal-drafter', why: 'The clearest win: a repeatable, high-effort workflow with public material to draft from.' },
      { agent_id: 'onboarding-coordinator', why: 'Fixes the first experience every new client has, with a hard human approval gate.' },
      { agent_id: 'report-assembler', why: 'Turns a fixed monthly chore into a draft a consultant reviews instead of writes.' },
    ],
  },

  brainPreview: [
    {
      id: 'services-overview',
      title: 'Services overview',
      content:
        'Four service lines with a one-paragraph description, deliverables and who each one is for, drafted from the public services page and kept in one place so every agent quotes the same wording.',
      status: 'drafted',
      sources: [],
      confidence: 'high',
    },
    {
      id: 'proposal-process',
      title: 'Proposal process',
      content:
        'A five-step proposal process drafted from how the sample firm describes its work. Needs your edit: only your team can confirm the steps, who signs off and the usual turnaround.',
      status: 'needs_input',
      sources: [],
      confidence: 'medium',
    },
    {
      id: 'past-cases',
      title: 'Past work and cases',
      content:
        'Three public case summaries with the situation, what was done and what changed, each linked back to its public page so nothing is quoted out of context.',
      status: 'drafted',
      sources: [],
      confidence: 'high',
    },
    {
      id: 'ideal-clients',
      title: 'Ideal clients and objections',
      content:
        'Industries, company sizes and the three objections that appear most often in public content, drafted from the site. Your edit needed on the answers you give to each objection.',
      status: 'needs_input',
      sources: [],
      confidence: 'medium',
    },
    {
      id: 'brand-voice',
      title: 'Brand voice',
      content:
        'Tone rules drafted from published articles: plain, direct, evidence-first, no hype. Includes a short list of words and claims the firm avoids.',
      status: 'drafted',
      sources: [],
      confidence: 'high',
    },
    {
      id: 'pricing-policies',
      title: 'Pricing and policies',
      content:
        'Engagement models and fee ranges, drafted from what is public. Nothing can be published from this card until your team approves the numbers.',
      status: 'needs_input',
      sources: [],
      confidence: 'low',
    },
    {
      id: 'review-standards',
      title: 'Review standards',
      content:
        'What a human must check before agent work leaves the firm: figures traced to a source, client-facing text read in full, pricing never auto-generated.',
      status: 'needs_input',
      sources: [],
      confidence: 'medium',
    },
  ],

  upgrade: {
    kitUrl: WORKFORCE_KIT_URL,
    bookingUrl: BOOKING_URL,
    orgBuildUrl: ORG_BUILD_URL,
  },
  visitorAnswers: [
    { key: 'team_size', value: '16-30' },
    { key: 'department_focus', value: 'research,sales,operations' },
    { key: 'agent_autonomy', value: 'drafts' },
    { key: 'oversight_owner', value: 'founder' },
  ],
  automationRecipes: [
    {
      name: 'Proposal draft from brief',
      targets: 'Slow proposal turnaround',
      trigger: 'New qualified lead or RFP received',
      steps: ['Pull past similar proposals from the brain', 'Draft a proposal using the firm template', 'Route to a human for pricing and final review'],
      connectors: ['Zapier', 'Google Docs', 'CRM'],
      human_review: 'A human checks pricing, scope and tone before anything is sent.',
      estimated_hours_saved_per_week: '3-6 hours',
    },
  ],
}
