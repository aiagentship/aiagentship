# AI-Native Org Blueprint: ramotion.com

Generated 10/11/2026 · Run 85e0b15f7bb3c5c45c91c4


> Most of this rests on what your website says (84%), so treat it as preliminary.

## Executive summary

Ramotion is a digital product and design agency that serves startups and larger companies with branding, UI/UX, motion, and development services. Their website shows a decent amount of service information, but detailed processes and pricing are not fully captured. The most repeatable tasks are proposals, client onboarding, reporting, and handling inbound enquiries, each taking a few hours a week. Knowledge is scattered across the site and internal docs, and tool access for automation is limited. A small team could start by letting an AI draft proposals while a human reviews them. The first concrete step is to gather core service descriptions, pricing hints, and a simple proposal SOP for the AI to use.

## Readiness scores

**Overall: 61/100**

- **Knowledge readiness: 56/100**. How much usable company knowledge already exists in a findable place.
- **Workflow readiness: 65/100**. How clearly the repeatable work is identified and how much of it is written down.
- **Tool and data access: 43/100**. Whether the tools an agent would need are known and reachable.
- **Team readiness: 60/100**. Whether someone can own an agent and review its work.
- **Governance: 82/100**. How clear the guardrails are for letting an agent do real work.

## Workflow map

### Digital product and design agency delivering measurable business outcomes through design, technology, and psychology.
- Classification: agent assists a person
- Automation potential: 51/100
- Why: Score 51/100: Repeatability 70/100, written down 50/100, 4.4 hours a week. An agent can prepare and draft this while a person stays in the loop.
- Estimated 1.5 hours a week back (4.4 hours/week x 35% (assumption for "agent assists a person"))

### Writing proposals and estimates
- Classification: agent assists a person
- Automation potential: 52/100
- Why: Score 52/100: Repeatability 75/100, written down 50/100, 4.4 hours a week. An agent can prepare and draft this while a person stays in the loop.
- Estimated 1.5 hours a week back (4.4 hours/week x 35% (assumption for "agent assists a person"))

### Client onboarding
- Classification: agent assists a person
- Automation potential: 52/100
- Why: Score 52/100: Repeatability 75/100, written down 50/100, 4.4 hours a week. An agent can prepare and draft this while a person stays in the loop.
- Estimated 1.5 hours a week back (4.4 hours/week x 35% (assumption for "agent assists a person"))

### Reporting and client updates
- Classification: agent assists a person
- Automation potential: 52/100
- Why: Score 52/100: Repeatability 75/100, written down 50/100, 4.4 hours a week. An agent can prepare and draft this while a person stays in the loop.
- Estimated 1.5 hours a week back (4.4 hours/week x 35% (assumption for "agent assists a person"))

### Answering new enquiries
- Classification: agent assists a person
- Automation potential: 52/100
- Why: Score 52/100: Repeatability 75/100, written down 50/100, 4.4 hours a week. An agent can prepare and draft this while a person stays in the loop.
- Estimated 1.5 hours a week back (4.4 hours/week x 35% (assumption for "agent assists a person"))

## Company Brain map

### services
- State: exists
- What is there: Branding, web design, product design, motion design, documentation & workshops, UI/UX design are listed on the website.
- Only the company can supply: Detailed service specifications, pricing tiers, and any proprietary methodology.

### past_work_and_cases
- State: missing
- What is there: No case studies or project details are present in the supplied evidence.
- Only the company can supply: Project case studies, client names (with permission), outcomes, and visual assets.

### processes_and_sops
- State: missing
- What is there: The evidence does not include any written standard operating procedures.
- Only the company can supply: SOPs for proposals, onboarding, reporting, and enquiry handling.

### icp_and_objections
- State: partial
- What is there: Audience sections mention startups, established companies, and target industries, but no detailed personas or objection lists.
- Only the company can supply: Full buyer personas, typical objections, and decision‑maker roles.

### brand_voice
- State: missing
- What is there: No explicit brand voice guidelines are provided.
- Only the company can supply: Tone of voice documents, style guides, and preferred messaging.

### pricing_and_policies
- State: missing
- What is there: Pricing information is not present in the gathered data.
- Only the company can supply: Price tables, discount policies, payment terms, and contract templates.

### client_history
- State: partial
- What is there: A total of 350+ projects is mentioned, but no specific client history is available.
- Only the company can supply: Anonymized client lists, project timelines, and repeat‑business indicators.

## Agent team design

### Team Orchestrator
- Mission: Coordinate the agent team for Ramotion, decide what runs next, and keep every handoff and review gate in place.
- Accountable human: Founder or Managing Partner
- Trigger: Daily start of day and whenever an agent finishes a job
- Cadence: Daily
- Inputs: Company Brain: processes; Company Brain: services; Work queue
- Outputs: Prioritised work queue; Escalations to the owner
- Tools: Task queue; Team chat; Shared documents
- Autonomy: suggests
- Human review gate: Owner reviews any escalations that leave the company or touch a client before they are sent.
- Handoffs: orchestrator → proposal-writer: assigned proposal drafting task; orchestrator → onboarding-coordinator: assigned client onboarding task; orchestrator → reporting-analyst: assigned reporting task; orchestrator → inbox-triage: batch of new inbound messages; proposal-writer → orchestrator: draft proposal for review; onboarding-coordinator → orchestrator: onboarding checklist status; reporting-analyst → orchestrator: draft report; inbox-triage → orchestrator: categorized message queue and any escalations
- Measure it uses: Open items carried week to week
- Risks and guardrails: Routing work to the wrong specialist; Holding approvals too long
- Effort: medium
- Depends on: nothing
- Linked to: wf-description

### Proposal Writer
- Mission: Draft proposals and statements of work for Ramotion from approved services, pricing and past work.
- Accountable human: Account Lead or Founder
- Trigger: Qualified enquiry or renewal
- Cadence: Per request
- Inputs: Company Brain: services; Company Brain: pricing and policies; Company Brain: past work and cases
- Outputs: First-draft proposal; Pricing summary for review
- Tools: Document editor; CRM; Template library
- Autonomy: drafts
- Human review gate: A human approves scope, price and every client‑facing sentence before the proposal is sent.
- Handoffs: proposal-writer → orchestrator: draft proposal
- Measure it uses: Proposals sent per month
- Risks and guardrails: Quoting an out-of-date price; Over-promising scope
- Effort: medium
- Depends on: orchestrator
- Linked to: wf-proposals

### Client Onboarding Coordinator
- Mission: Move new clients of Ramotion through onboarding without anything being forgotten.
- Accountable human: Client Manager or Operations Lead
- Trigger: Signed engagement
- Cadence: Per new client
- Inputs: Company Brain: processes; Company Brain: services; Signed engagement details
- Outputs: Onboarding checklist status; Kickoff agenda; Missing-information request
- Tools: CRM; Task tracker; Calendar; Shared documents
- Autonomy: acts_with_approval
- Human review gate: A human confirms the kickoff date and the documents sent to the client before they are dispatched.
- Handoffs: onboarding-coordinator → orchestrator: onboarding status update
- Measure it uses: Days from signature to kickoff
- Risks and guardrails: Requesting documents the client already sent; Scheduling without human confirmation
- Effort: medium
- Depends on: orchestrator
- Linked to: wf-client_onboarding

### Reporting Analyst
- Mission: Assemble the recurring reports Ramotion already produces, from the data it already tracks.
- Accountable human: Account Lead or Analyst
- Trigger: Recurring reporting date
- Cadence: Weekly or monthly
- Inputs: Company Brain: services; Client data sources; Company Brain: past work and cases
- Outputs: Draft report; Figures flagged for human check
- Tools: Spreadsheet; BI dashboard; Document editor
- Autonomy: drafts
- Human review gate: A human checks every number against the source before the report reaches a client.
- Handoffs: reporting-analyst → orchestrator: draft report
- Measure it uses: Reports delivered on time
- Risks and guardrails: Carrying a stale figure forward; Mixing two clients' data
- Effort: high
- Depends on: orchestrator
- Linked to: wf-reporting

### Inbox Triage Coordinator
- Mission: Sort incoming messages to Ramotion, draft the routine replies, and route anything that needs a person.
- Accountable human: Operations Lead or Practice Manager
- Trigger: New inbound message
- Cadence: Continuous, batched
- Inputs: Shared inbox; Company Brain: services; Company Brain: pricing and policies
- Outputs: Categorised queue; Draft replies; Escalations with context
- Tools: Email; CRM; Team chat
- Autonomy: acts_with_approval
- Human review gate: A human sends any reply that goes to a client or commits the company.
- Handoffs: inbox-triage → orchestrator: escalated messages with context
- Measure it uses: First-response time
- Risks and guardrails: Replying with an out-of-date answer; Missing an urgent message
- Effort: medium
- Depends on: orchestrator
- Linked to: wf-inbound

### Team map

```mermaid
graph TD
    orchestrator["Orchestrator"] --> proposal-writer["Proposal Writer"]
    orchestrator --> onboarding-coordinator["Onboarding Coordinator"]
    orchestrator --> reporting-analyst["Reporting Analyst"]
    orchestrator --> inbox-triage["Inbox Triage"]
    proposal-writer --> orchestrator
    onboarding-coordinator --> orchestrator
    reporting-analyst --> orchestrator
    inbox-triage --> orchestrator
```

### Shared brain access rules

- Orchestrator: read/write all Company Brain collections
- Proposal Writer: read services, pricing, past work; write draft proposals
- Client Onboarding Coordinator: read processes, services, engagement details; write onboarding status and agenda
- Reporting Analyst: read services, client data sources, past work; write draft reports
- Inbox Triage Coordinator: read services, pricing, policies; write categorized queues and draft replies

### Escalation path

Whenever an agent reaches its human_review_gate or flags an issue, the item is escalated to the designated owner role for that agent.

### Review cadence

Human reviews occur at each agent's human_review_gate, matching the agent's own cadence (daily, per request, or per output).

### Build order

- **Team Orchestrator**: Company Brain: processes, services, pricing, past work, work queue
- **Proposal Writer**: Company Brain: services, pricing, past work
- **Inbox Triage Coordinator**: Company Brain: services, pricing, policies
- **Client Onboarding Coordinator**: Company Brain: processes, services, signed engagement details
- **Reporting Analyst**: Company Brain: services, past work, client data sources

### Start with these three

- **Team Orchestrator**: Provides coordination, assigns work, and ensures all handoffs and reviews are in place.
- **Proposal Writer**: Creates revenue‑critical proposals; early availability accelerates sales cycles.
- **Inbox Triage Coordinator**: Handles inbound enquiries quickly, improving first‑response time and feeding other agents.

## 30 / 60 / 90 day roadmap

### Days 30: Pilot proposal automation

- Set up the proposal_writer agent to draft first‑round proposals.
- Gather core service descriptions and basic pricing snippets into the brain.
- Create a minimal SOP for proposal generation.

Agents: proposal_writer, knowledge_curator
Brain needed first: services, pricing_and_policies, processes_and_sops

### Days 60: Add onboarding and enquiry handling

- Deploy onboarding_coordinator to prepare client onboarding materials.
- Deploy inbox_triage to draft replies to new enquiries.
- Expand SOPs to cover onboarding and inbox triage.
- Enrich icp_and_objections with detailed personas.

Agents: onboarding_coordinator, inbox_triage, knowledge_curator
Brain needed first: services, processes_and_sops, icp_and_objections, client_history

### Days 90: Reporting and quality layer

- Introduce reporting_analyst to draft client update reports.
- Add quality_reviewer to verify all AI‑generated output before delivery.
- Consolidate knowledge across all collections, adding brand_voice where possible.
- Begin populating past_work_and_cases with early project summaries.

Agents: reporting_analyst, quality_reviewer, orchestrator
Brain needed first: services, past_work_and_cases, client_history, brand_voice, processes_and_sops

## Risks and guardrails

- Confidential client data could be exposed; limit agent access to anonymized or scrubbed data and enforce strict permission controls.
- Drafts may contain errors; require a human quality reviewer to approve all outputs before they are sent.
- Tool integration may fail if APIs change; start with manual hand‑offs and document integration steps clearly.
- Agents could drift from brand tone; embed brand_voice guidelines in the brain and run periodic reviews.
- Over‑automation might reduce staff skill retention; schedule regular skill‑refresh sessions and keep humans in the loop for key decisions.

## What we need from you

- A detailed service catalog with pricing ranges and any package definitions.
- Existing SOPs or step‑by‑step checklists for proposals, onboarding, reporting, and enquiry handling.
- Access to the proposal/CRM tools you use (templates, API keys, or export formats).
- Sample client data (anonymized) to train and validate the agents.
- Brand voice and style guide documents.

## Company Brain preview

> Draft from public information. Anything missing says so.

### Company overview

Ramotion is a digital product and design agency founded in 2009 and based in San Francisco. It describes itself as delivering measurable business outcomes through design, technology, and psychology. The firm employs about 70 experts and has completed over 350 projects.

_Sources: https://www.ramotion.com/about/, https://www.ramotion.com/blog/author/juri-vasylenko/ · Confidence: high_

### Services

Ramotion offers strategic branding, naming, brand perception audits, visual identity, custom iconography, illustration, and motion design. It also provides design and development of marketing websites and web applications, as well as UI/UX design for web and mobile. Additional services include product design across all digital touchpoints and brand guidelines documentation with workshops.

_Sources: https://www.ramotion.com/services/, https://www.ramotion.com/work/ · Confidence: high_

### Target audience

The agency serves ambitious startups seeking growth as well as established global companies. Its focus spans technology, finance, healthcare, and consumer goods sectors.

_Sources: https://www.ramotion.com/faq/ · Confidence: high_

### Differentiators

Ramotion positions itself by combining design, technology, and psychology to drive growth for both startups and established firms. This interdisciplinary approach is presented as a core differentiator.

_Sources: https://www.ramotion.com/about/ · Confidence: high_

### Proof points

Since its founding in 2009, Ramotion has completed more than 350 projects and employs a team of roughly 70 experts, indicating extensive experience and capacity.

_Sources: https://www.ramotion.com/about/ · Confidence: high_

### Common questions (FAQs)

Not found. Needs input from the company.

### Brand voice

Not found. Needs input from the company.

### Gaps and open questions

Not found. Needs input from the company regarding any known gaps in service offering, internal processes, or strategic questions.

## Next step

Let’s schedule a short call to review the draft plan, confirm the needed materials, and decide on the first pilot workflow.

[Book a call](https://calendly.com/chat-aiagentship/30min?org_audit_run=85e0b15f7bb3c5c45c91c4)

---

This audit is guidance based on public information and your answers. It does not guarantee outcomes.
