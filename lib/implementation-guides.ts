import type { SiteGuide } from './site-guides'

// Practical methods and illustrative examples; no customer results or delivery guarantees.
export const IMPLEMENTATION_GUIDES: SiteGuide[] = [
  {
    slug: 'time-to-value',
    title: 'Time-to-Value (TTV): definition, formula, and AI examples',
    description: 'Measure Time-to-Value from kickoff to a verified AI outcome. Includes a formula, worked example, milestone brief, and quality and cost guardrails.',
    publishedAt: '2026-10-18', updatedAt: '2026-10-18',
    answer: 'Time-to-Value (TTV) measures the elapsed time between a defined starting event and a useful business outcome. For an initial AI deployment, AI Agentship measures from the agreed kickoff to the first result verified by the workflow owner. Define the outcome before building and track quality, cost, and review effort alongside speed.',
    sections: [
      { id: 'metric-definition', title: 'How do you calculate Time-to-Value?', paragraphs: [
        'TTV = verified value timestamp minus agreed start timestamp. Use calendar hours or days consistently. The start might be a customer onboarding event or an implementation kickoff; name it explicitly so people know which interval is being measured. Comparing unlike starting points can make an unchanged process appear faster.',
        'For a first AI workflow, agree the milestone with its owner before work starts. Record the deliverable, acceptance standard, baseline, intended use, and cost boundary. A connected tool or a completed demo is a technical milestone. It becomes a value milestone only when the agreed business benefit is demonstrated.'
      ] },
      { id: 'worked-example', title: 'Worked example: the first accepted client report', paragraphs: [
        'Illustrative example, not an AI Agentship customer result: an agency starts a reporting implementation on October 4. On October 10, the account owner accepts and uses a real client report that meets the agreed source and accuracy checks. The first-value TTV is 6 calendar days. The clock includes the time spent resolving access and reviewing the output.',
        'Suppose a comparable report previously required four hours of preparation and review, and the new report requires two and a half hours. That single observation supports the first milestone if the quality and cost checks also pass. It does not establish a sustained saving, monthly ROI, or the capacity to serve additional clients. Check repeated reporting cycles before making those claims.'
      ] },
      { id: 'value-brief', title: 'A first-value brief your team can use', paragraphs: [
        'Write these fields before configuring the agent: workflow and owner; who receives the result; start event and timestamp; current baseline; first-value event; acceptance evidence; permitted sources and tools; reviewer; cost limit; and the next scheduled use. Keep this brief beside the task and its output so a reviewer can inspect what was actually agreed.',
        'For a research workflow, the first-value event could be a sourced brief used in a real client decision with less total research and checking effort than comparable work. For onboarding, it could be a verified client setup that enables the first agreed service activity. Choose the event that matters to that team rather than reusing a generic activation label.'
      ] },
      { id: 'avoid-gaming', title: 'Keep delays, failures, and review in the measurement', paragraphs: [
        'Do not restart the main clock when data or permissions become available. Record blocked time separately so its cause can be fixed. Keep unfinished and cancelled implementations visible. A median drawn only from completed successes can look better while more customers never reach value.',
        'Compare similar workflows and report both completion time and the share reaching value within the agreed target. Alongside TTV, track material errors, review and rework hours, and total delivery cost including AI usage and allocated software. A faster result is not an improvement if it transfers more risk or unpaid correction to the team.'
      ] },
      { id: 'fdo-role', title: 'How does an FDO work toward shorter TTV?', paragraphs: [
        'A Forward-Deployed Operator connects business discovery with implementation and adoption. The FDO helps define the outcome, prepare context, resolve access, configure agent tasks, and make review and ownership explicit. This gives the team a practical way to address the blockers between kickoff and value.',
        'TTV is the first milestone, not the end of operations. The team still needs a runbook, exception handling, a named maintainer, and evidence that the result can be repeated. Timing depends on scope and readiness; neither a fixed deadline nor a percentage reduction is implied.'
      ] },
    ],
    checklist: ['Name the start event and do not reset it.', 'Agree one valuable outcome and its owner.', 'Record the baseline and acceptance evidence.', 'Include blocked time, review, rework, and total cost.', 'Keep incomplete deployments visible.', 'Verify repeated use after the first milestone.'],
    sources: [{ title: 'Gainsight: customer onboarding metrics and TTV', url: 'https://www.gainsight.com/glossary/entry/customer-onboarding-metrics/' }, { title: 'TSIA: forward-deployed engineering and operating outcomes', url: 'https://www.tsia.com/blog/forward-deployed-engineering-ai-era' }],
    relatedSlugs: ['forward-deployed-operator', 'ai-implementation-roadmap', 'ai-reporting'],
  },
  {
    slug: 'forward-deployed-operator-vs-engineer',
    title: 'Forward-Deployed Operator vs Engineer: FDO and FDE compared',
    description: 'Compare FDO and FDE responsibilities, technical depth, operating ownership, and Time-to-Value. Choose the capabilities your AI implementation needs.',
    publishedAt: '2026-10-18', updatedAt: '2026-10-18',
    answer: 'Forward-Deployed Engineers usually emphasize building technical solutions inside a customer environment. At AI Agentship, Forward-Deployed Operators emphasize connecting the business workflow, systems, people, and adoption around a verified outcome. The roles overlap, titles vary, and complex implementations may need both engineering depth and operating ownership.',
    sections: [
      { id: 'responsibilities', title: 'What does each role own?', paragraphs: [
        'An FDE may build production software, integrations, data pipelines, and the architecture required for a deployment. A useful evaluation asks whether the person can implement, test, and maintain the technical system the engagement requires. Customer collaboration and business outcomes are part of forward-deployed engineering too.',
        'An FDO maps how the work actually happens, agrees the first valuable result, coordinates knowledge and tool access, configures the workflow, and helps the team use it. The FDO can write code, use low-code tools, or partner with engineers. Operating judgment does not remove the need for technical depth where the system demands it.'
      ] },
      { id: 'ttv', title: 'Why Time-to-Value matters to both roles', paragraphs: [
        'Code deployed is not the same as a business outcome accepted. Track the path from the agreed kickoff to the first verified result, including the time spent resolving unclear requirements, access, review, and adoption. Engineering and operating work can each remove different blockers on that path.',
        'For an agency reporting workflow, an engineer might build a reliable data connector and a tested processing service. An operator might define the report standard, source owners, review queue, account-team handoff, and first-value evidence. Assign these responsibilities explicitly even when one person covers both roles.'
      ] },
      { id: 'choose-capability', title: 'Choose capabilities before choosing the title', paragraphs: [
        'Start with the work. If the problem requires custom infrastructure, secure integrations, or production code, identify who supplies and supports that engineering. If the bottleneck is unclear ownership, scattered knowledge, repeated handoffs, or low adoption, identify who can redesign and run that workflow with the team.',
        'Use a short responsibility brief: outcome owner; technical owner; source owner; reviewer; deployment approver; and runbook maintainer. One person can cover several responsibilities, but none should disappear between a vendor, an engineer, and the customer team.'
      ] },
      { id: 'evaluation', title: 'What should you ask before an engagement?', paragraphs: [
        'Ask for the scope, required access, acceptance tests, first-value milestone, and handover responsibilities. Ask how missing data, rejected outputs, and unavailable tools are handled. A prototype can demonstrate an approach, but it does not prove the reliability or economics of your live workflow.',
        'The FDO title is emerging rather than a universal professional standard. Judge the actual responsibilities and evidence. AI Agentship uses the term for the person connecting business understanding, hands-on implementation, and operational ownership; the agreed engagement determines how much ongoing operation is included.'
      ] },
    ],
    checklist: ['Define the outcome and technical constraints.', 'Assign engineering and operating responsibilities.', 'Name the reviewer and adoption owner.', 'Agree first-value evidence and total cost boundaries.', 'Document support, handover, and ongoing ownership.'],
    sources: [{ title: 'TSIA: FDE roles, service pods, and operating models', url: 'https://www.tsia.com/blog/forward-deployed-engineering-ai-era' }],
    relatedSlugs: ['forward-deployed-operator', 'time-to-value', 'ai-implementation-roadmap'],
  },
  {
    slug: 'ai-implementation-roadmap',
    title: 'AI implementation roadmap: from pilot to verified value',
    description: 'Plan a scoped AI implementation with a first-value brief, readiness checks, representative tests, adoption, and a documented handover.',
    publishedAt: '2026-10-18', updatedAt: '2026-10-18',
    answer: 'An AI implementation roadmap connects a business outcome to the knowledge, tools, agent tasks, evaluation, and adoption needed to deliver it. Start with one real workflow and an agreed first-value milestone. Expand only after the owner accepts the result and the team can repeat it within quality, cost, and permission boundaries.',
    sections: [
      { id: 'choose-workflow', title: '1. Select a workflow with a measurable result', paragraphs: [
        'Pick work the team already performs and can inspect: a recurring client report, an onboarding brief, or a research update. Name the owner, current inputs, expected output, and intended user. A request to transform the entire business is too broad to test as a first deployment.',
        'Write the baseline before the build: preparation time, review and rework effort, turnaround, material errors, and current delivery cost. Agree what the first useful outcome would demonstrate. This becomes the value brief for the project, not a guarantee that AI is the best solution.'
      ] },
      { id: 'readiness', title: '2. Resolve readiness and access', paragraphs: [
        'List the sources, tools, permissions, decisions, and people required. For each dependency record an owner, the current blocker, and what must be true before testing live work. Start with approved read-only access where possible and configure client boundaries explicitly.',
        'Keep the Time-to-Value clock anchored to the agreed kickoff while recording blocked time separately. If a source cannot be obtained, either change the scope transparently or stop. Quietly replacing missing business evidence with model-generated content is not a readiness solution.'
      ] },
      { id: 'build-and-test', title: '3. Build the smallest useful workflow and test it', paragraphs: [
        'Separate deterministic steps, such as arithmetic and required-field checks, from AI tasks such as extracting or drafting. Define input and output formats, permitted tools, approval boundaries, and what happens when a step fails. Keep the draft and supporting evidence together.',
        'Use representative tasks and failure cases: missing files, stale figures, contradictory sources, invalid access, and an output the reviewer rejects. Record the expected result before the test. A smooth happy-path demonstration does not show that the workflow is ready for everyday work.'
      ] },
      { id: 'value-gate', title: '4. Verify value with the responsible team', paragraphs: [
        'The exit gate is an agreed result used in a real workflow, with evidence that its acceptance and benefit conditions are met. Record the acceptance timestamp, reviewer, output, source versions, total effort, and usage cost. Compare similar work rather than a simple task with a complex baseline.',
        'An FDO helps connect the technical build to this operating gate. If the output is unusable or review costs erase the benefit, the project has learned something but has not met the value milestone. Revise the workflow, scope, or approach rather than counting deployment itself as success.'
      ] },
      { id: 'handover', title: '5. Hand over, observe, and decide whether to expand', paragraphs: [
        'A handover package should explain how to start and stop the workflow, inspect sources, approve an output, handle an exception, and recover from a failed connection. Name the maintainer and reviewer, record the supported scope, and make access removal part of the operating procedure.',
        'Observe repeated use before adding more work. Review quality, latency, cost per accepted output, and the effort required from the team. The roadmap is a sequence of evidence gates rather than a fixed number of days; timing and support depend on the implementation.'
      ] },
    ],
    checklist: ['Write the outcome and baseline.', 'Assign owners for data, access, review, and adoption.', 'Build only the connections the task requires.', 'Test normal work and failures.', 'Record the first verified result.', 'Hand over and evaluate repeated use before expanding.'],
    sources: [{ title: 'TSIA: design, activation, realized outcomes, and ongoing evolution', url: 'https://www.tsia.com/blog/forward-deployed-engineering-ai-era' }, { title: 'IBM: agentic workflows and traditional automation', url: 'https://www.ibm.com/think/topics/agentic-workflows' }],
    relatedSlugs: ['time-to-value', 'ai-workflow-automation', 'agent-ready-workspace'],
  },
  {
    slug: 'ai-workflow-automation',
    title: 'AI workflow automation: build a useful agentic workflow',
    description: 'Choose between rules and AI agents, map a workflow, set tool permissions, test failure paths, and measure Time-to-Value with human review.',
    publishedAt: '2026-10-18', updatedAt: '2026-10-18',
    answer: 'AI workflow automation uses models for tasks such as interpreting information, extracting fields, or drafting within a business process. An agentic workflow can also choose steps or tools within defined boundaries. Use deterministic automation for predictable rules and calculations, and retain explicit ownership, review, and exception handling around AI decisions.',
    sections: [
      { id: 'rules-or-agents', title: 'When should you use rules, AI, or an agent?', paragraphs: [
        'Use rules when the required behavior is known: validate a date, sum accepted figures, route a form by a fixed category, or check that a required field exists. Use a model when the task involves language or ambiguous information that fixed rules cannot handle well. Neither choice removes the need for testing.',
        'An agent adds flexibility when the next permitted step depends on what it finds. That flexibility introduces more operating cases to inspect. A fixed sequence with one model call may be sufficient; multiple agents are not a prerequisite for a useful workflow.'
      ] },
      { id: 'workflow-record', title: 'Map the workflow before connecting tools', paragraphs: [
        'For each step record: trigger, input, source owner, transformation, output, permitted action, reviewer, and failure route. Keep human decisions visible alongside automated steps. If nobody can explain who accepts the output, the workflow is not ready to operate.',
        'Example design: an onboarding form passes required-field checks; an agent drafts a setup brief from approved client information; an operator verifies missing details; and a person approves the handoff. The draft does not authorize the agent to create accounts, send messages, or change customer records.'
      ] },
      { id: 'tool-boundaries', title: 'Give tools narrow responsibilities', paragraphs: [
        'Connect only the sources and actions needed by the workflow through supported APIs or MCP interfaces. Apply access controls in the connected systems and runtime. Written instructions in a task file are not a substitute for permission enforcement.',
        'Define timeouts, retry limits, duplicate handling, and a human fallback. If a tool is unavailable, preserve the task state and show what remains incomplete. Avoid hidden retries that create repeated writes or turn a low-cost task into an expensive loop.'
      ] },
      { id: 'test-and-measure', title: 'Test accepted work, not just successful tool calls', paragraphs: [
        'Test a normal case, incomplete input, conflicting evidence, access denial, and a rejected draft. Inspect the final artifact and action record. A successful API response only confirms a technical step; it does not establish that the team received a useful result.',
        'An FDO uses Time-to-Value (TTV) to connect the implementation to its first verified business outcome. Track total delivery cost and human review effort as well. Retest after changing the model, knowledge, tools, or instructions, and expand only when repeated work meets the standard.'
      ] },
    ],
    checklist: ['Choose rules for predictable behavior.', 'Define the workflow record and acceptance owner.', 'Give agents only the tools the task needs.', 'Set retry and exception boundaries.', 'Test incomplete inputs and rejected outputs.', 'Verify business value and repeated use.'],
    sources: [{ title: 'IBM: what agentic workflows are and how they operate', url: 'https://www.ibm.com/think/topics/agentic-workflows' }],
    relatedSlugs: ['ai-implementation-roadmap', 'ai-reporting', 'ai-knowledge-base'],
  },
  {
    slug: 'ai-reporting',
    title: 'AI reporting for agencies: automate preparation, keep review',
    description: 'Build a client-reporting workflow with trusted data, metric definitions, agent drafts, human approval, and a measurable first-value milestone.',
    publishedAt: '2026-10-18', updatedAt: '2026-10-18',
    answer: 'AI reporting combines reliable data preparation with model-assisted summaries, explanations, and report drafts. For agencies and professional firms, a useful system keeps metric definitions, sources, client context, and human approval together. The goal is an accepted report that supports client work, not simply a document generated faster.',
    sections: [
      { id: 'define-report', title: 'Define the report the client actually needs', paragraphs: [
        'Start with one recurring report and the decision it supports. Name the account owner, reporting period, required measures, source systems, and approval standard. Keep data collection, calculations, narrative drafting, and client delivery as separate responsibilities.',
        'A report contract can use these fields: measure name; business definition; source and source owner; date range and time zone; calculation rule; known limitation; narrative question; reviewer; and delivery destination. This makes the report reviewable before AI writes its commentary.'
      ] },
      { id: 'source-to-draft', title: 'Connect sources and prepare an evidence-backed draft', paragraphs: [
        'Collect approved data and calculate defined metrics with deterministic queries or code. Supply the model with the results, relevant client context, and the report format. Ask it to distinguish observed changes from possible explanations and to flag missing information.',
        'Do not infer the cause of a performance change from correlation alone. If a channel shows lower conversions, the draft should point to the observed figures and identify what needs investigation. An agent should not invent an explanation to fill an empty section.'
      ] },
      { id: 'review-gate', title: 'Make review part of the workflow', paragraphs: [
        'The reviewer checks figures, time periods, source freshness, client identity, claims, and recommendations. Preserve the source snapshot or query record used for the draft. Keep rejected versions and corrections available so recurring problems can be fixed at their source.',
        'A suggested output record includes draft link, source references, unresolved questions, review state, reviewer, acceptance timestamp, and delivery approval. A completed draft does not automatically authorize a client email or an update to a business record.'
      ] },
      { id: 'reporting-ttv', title: 'Measure the first useful report and subsequent cycles', paragraphs: [
        'Agree a first-value milestone before implementation: a real report is accepted and used, meets its standard, and demonstrates the intended benefit against comparable baseline work. Measure Time-to-Value from the agreed kickoff to that verified event. A sample dashboard or fabricated dataset is useful for testing but does not satisfy a live reporting milestone.',
        'For subsequent cycles, compare preparation, review and rework, turnaround, and total cost per accepted report. Include connector costs, model usage, and human effort. A faster draft that increases checking time may not improve delivery economics. Use representative reporting periods before claiming a sustained improvement.'
      ] },
    ],
    checklist: ['Name the report, decision, and owner.', 'Write metric definitions and source requirements.', 'Calculate figures outside the narrative model.', 'Keep evidence and unresolved questions beside the draft.', 'Require approval before client delivery.', 'Measure first value and repeated accepted reports.'],
    sources: [{ title: 'Supermetrics: AI-powered marketing reporting for agencies', url: 'https://supermetrics.com/blog/ai-powered-marketing-reporting-agencies' }, { title: 'Gainsight: defining Time-to-Value', url: 'https://www.gainsight.com/glossary/entry/customer-onboarding-metrics/' }],
    relatedSlugs: ['time-to-value', 'ai-workflow-automation', 'ai-knowledge-base'],
  },
  {
    slug: 'ai-knowledge-base',
    title: 'AI knowledge base: build a company brain agents can use',
    description: 'Organize business knowledge for AI with source ownership, retrieval, permissions, evidence, and evaluation tied to a useful workflow.',
    publishedAt: '2026-10-18', updatedAt: '2026-10-18',
    answer: 'An AI knowledge base makes approved business information retrievable by people and AI systems. A useful company brain includes source ownership, dates, permissions, definitions, and reviewed examples. Retrieval can ground a response in company content, but it does not guarantee accuracy, current information, or permission enforcement by itself.',
    sections: [
      { id: 'start-with-questions', title: 'Start with a workflow and its real questions', paragraphs: [
        'Choose the work the knowledge must support: preparing a client brief, answering a process question, or drafting a report. List the questions a competent team member would need to answer and the approved sources behind each answer. Uploading every document does not define a useful knowledge system.',
        'A starter record can contain title, source URL or location, owner, approved use, client boundary, version, last review date, and expiry rule. Keep methods, metric definitions, policies, and reviewed examples distinguishable so the system can use the right kind of evidence.'
      ] },
      { id: 'retrieval', title: 'What retrieval-augmented generation does', paragraphs: [
        'Retrieval-augmented generation, or RAG, retrieves relevant material and supplies it to a model as context for a response. Its usefulness depends on whether the correct information is retrieved and whether the response uses that evidence appropriately. A vector database is one possible component, not the whole business operating system.',
        'Keep source references visible to the person checking the answer. Test questions that use different wording from the documents and questions that need information from more than one source. More retrieved text is not automatically better context.'
      ] },
      { id: 'boundaries', title: 'Make permissions and missing evidence explicit', paragraphs: [
        'Apply access boundaries before retrieval and output. A shared prompt telling an agent not to expose another client is not sufficient isolation. Configure controls in the source systems, retrieval service, workspace, and agent runtime used by the implementation.',
        'Define what happens when a document is stale, sources disagree, or the user lacks access. A useful response can say that evidence is missing and route the question to its owner. The system should not invent a policy or silently treat an old example as a current rule.'
      ] },
      { id: 'evaluate', title: 'Evaluate the company brain against accepted work', paragraphs: [
        'Create a small, representative question set with expected sources and reviewer notes. Include an answerable question, an ambiguous question, a missing answer, a stale source, and a prohibited cross-client request. Record source relevance, unsupported claims, correct refusal or escalation, and review effort.',
        'Connect the knowledge base to one useful workflow before expanding. An FDO organizes the knowledge, access, instructions, and review around its first valuable result. Measure Time-to-Value to that verified event, then check whether knowledge maintenance and repeated use remain sustainable.'
      ] },
    ],
    checklist: ['Name the workflow and its knowledge questions.', 'Record source ownership, dates, and approved use.', 'Configure access outside the prompt.', 'Return evidence with the answer.', 'Test stale, missing, and prohibited information.', 'Measure a verified workflow result and ongoing maintenance effort.'],
    sources: [{ title: 'Microsoft Learn: retrieval-augmented generation and its challenges', url: 'https://learn.microsoft.com/en-us/azure/search/retrieval-augmented-generation-overview' }],
    relatedSlugs: ['agent-ready-workspace', 'ai-implementation-roadmap', 'ai-reporting'],
  },
]
