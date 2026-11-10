# AI-Native Org Blueprint: instrument.com

Generated 10/11/2026 · Run 887181d9642c2b7941afc9


> Most of this rests on what your website says (74%), so treat it as preliminary.

## Executive summary

Instrument is a technology‑led brand, product and marketing agency with more than 20 years of experience. They have a solid set of services but their internal knowledge is scattered across the website and internal documents. The first agents would help draft proposals, onboard clients, prepare reporting and triage inbound enquiries, all while humans stay in the loop. The initial step is to launch a single proposal‑writing agent with the services collection and a basic proposal template. From there the team can add agents for onboarding and reporting, then inbound triage, scaling up as they build more knowledge and governance.

## Readiness scores

**Overall: 55/100**

- **Knowledge readiness: 44/100**. How much usable company knowledge already exists in a findable place.
- **Workflow readiness: 65/100**. How clearly the repeatable work is identified and how much of it is written down.
- **Tool and data access: 27/100**. Whether the tools an agent would need are known and reachable.
- **Team readiness: 60/100**. Whether someone can own an agent and review its work.
- **Governance: 82/100**. How clear the guardrails are for letting an agent do real work.

## Workflow map

### Writing proposals and estimates
- Classification: agent assists a person
- Automation potential: 54/100
- Why: Score 54/100: Repeatability 75/100, written down 50/100, 5.5 hours a week. An agent can prepare and draft this while a person stays in the loop.
- Estimated 1.9 hours a week back (5.5 hours/week x 35% (assumption for "agent assists a person"))

### Client onboarding
- Classification: agent assists a person
- Automation potential: 54/100
- Why: Score 54/100: Repeatability 75/100, written down 50/100, 5.5 hours a week. An agent can prepare and draft this while a person stays in the loop.
- Estimated 1.9 hours a week back (5.5 hours/week x 35% (assumption for "agent assists a person"))

### Reporting and client updates
- Classification: agent assists a person
- Automation potential: 54/100
- Why: Score 54/100: Repeatability 75/100, written down 50/100, 5.5 hours a week. An agent can prepare and draft this while a person stays in the loop.
- Estimated 1.9 hours a week back (5.5 hours/week x 35% (assumption for "agent assists a person"))

### Answering new enquiries
- Classification: agent assists a person
- Automation potential: 54/100
- Why: Score 54/100: Repeatability 75/100, written down 50/100, 5.5 hours a week. An agent can prepare and draft this while a person stays in the loop.
- Estimated 1.9 hours a week back (5.5 hours/week x 35% (assumption for "agent assists a person"))

## Company Brain map

### services
- State: exists
- What is there: A list of brand systems, product design and marketing campaigns is publicly available.
- Only the company can supply: Detailed service descriptions, pricing and internal templates.

### past_work_and_cases
- State: missing
- What is there: No case studies or project summaries were found on the site.
- Only the company can supply: Case study documents, project briefs and outcome summaries.

### processes_and_sops
- State: missing
- What is there: No SOPs are publicly provided.
- Only the company can supply: Internal SOPs for proposal drafting, onboarding, reporting and inbox management.

### icp_and_objections
- State: missing
- What is there: No ICP or objection handling scripts are listed.
- Only the company can supply: Client personas, objection handling scripts and FAQ content.

### brand_voice
- State: missing
- What is there: No brand voice guidelines appear on the website.
- Only the company can supply: Brand voice document, tone guidelines and style guides.

### pricing_and_policies
- State: missing
- What is there: Pricing and policy information is not publicly available.
- Only the company can supply: Internal pricing sheets and contractual policies.

### client_history
- State: partial
- What is there: A list of major clients is provided, but no full engagement history.
- Only the company can supply: Full client engagement details, timelines and outcomes.

## Agent team design

### Agent Team Lead
- Mission: Coordinate the agent team for instrument.com, decide what runs next, and keep every handoff and review gate in place.
- Accountable human: Founder or Managing Partner
- Trigger: Daily start of day and whenever an agent finishes a job
- Cadence: Daily
- Inputs: Company Brain: processes; Company Brain: services; Work queue
- Outputs: Prioritised work queue; Escalations to the owner
- Tools: Task queue; Team chat; Shared documents
- Autonomy: suggests
- Human review gate: Owner approves anything that leaves the company or touches a client.
- Handoffs: Orchestrator → Proposal Writer: Proposal brief; Orchestrator → Onboarding Coordinator: Client engagement details; Orchestrator → Reporting Analyst: Reporting schedule; Orchestrator → Inbox Triage: Inbound message queue; Orchestrator → Quality Reviewer: Draft outputs; Orchestrator → Owner: Escalations and prioritised queue
- Measure it uses: Open items carried week to week
- Risks and guardrails: Routing work to the wrong specialist; Holding approvals too long
- Effort: medium
- Depends on: nothing
- Linked to: wf-proposals, wf-client_onboarding, wf-reporting, wf-inbound, name, services, clients

### Proposal Writer
- Mission: Draft proposals and statements of work for instrument.com from approved services, pricing and past work.
- Accountable human: Account Lead or Founder
- Trigger: Qualified enquiry or renewal
- Cadence: Per request
- Inputs: Company Brain: services; Company Brain: pricing and policies; Company Brain: past work and cases
- Outputs: First-draft proposal; Pricing summary for review
- Tools: Document editor; CRM; Template library
- Autonomy: drafts
- Human review gate: Human approves scope, price and every client-facing sentence before sending.
- Handoffs: Proposal Writer → Quality Reviewer: First-draft proposal; Proposal Writer → Owner: Final proposal
- Measure it uses: Proposals sent per month
- Risks and guardrails: Quoting an out-of-date price; Over-promising scope
- Effort: medium
- Depends on: orchestrator
- Linked to: wf-proposals, services, clients, name

### Client Onboarding Coordinator
- Mission: Move new clients of instrument.com through onboarding without anything being forgotten.
- Accountable human: Client Manager or Operations Lead
- Trigger: Signed engagement
- Cadence: Per new client
- Inputs: Company Brain: processes; Company Brain: services; Signed engagement details
- Outputs: Onboarding checklist status; Kickoff agenda; Missing-information request
- Tools: CRM; Task tracker; Calendar; Shared documents
- Autonomy: acts_with_approval
- Human review gate: Human confirms the kickoff date and the documents sent to the client.
- Handoffs: Onboarding Coordinator → Quality Reviewer: Onboarding checklist; Onboarding Coordinator → Owner: Kickoff agenda
- Measure it uses: Days from signature to kickoff
- Risks and guardrails: Requesting documents the client already sent; Scheduling without human confirmation
- Effort: medium
- Depends on: orchestrator
- Linked to: wf-client_onboarding, team-size, offices, what-they-do

### Reporting Analyst
- Mission: Assemble the recurring reports instrument.com already produces, from the data it already tracks.
- Accountable human: Account Lead or Analyst
- Trigger: Recurring reporting date
- Cadence: Weekly
- Inputs: Company Brain: services; Client data sources; Company Brain: past work and cases
- Outputs: Draft report; Figures flagged for human check
- Tools: Spreadsheet; BI dashboard; Document editor
- Autonomy: drafts
- Human review gate: Human checks every number against the source before it reaches a client.
- Handoffs: Reporting Analyst → Quality Reviewer: Draft report; Reporting Analyst → Owner: Final report
- Measure it uses: Reports delivered on time
- Risks and guardrails: Carrying a stale figure forward; Mixing two clients' data
- Effort: high
- Depends on: orchestrator
- Linked to: wf-reporting, team-size, clients, name

### Inbox Triage Coordinator
- Mission: Sort incoming messages to instrument.com, draft the routine replies, and route anything that needs a person.
- Accountable human: Operations Lead or Practice Manager
- Trigger: New inbound message
- Cadence: Continuous, batched
- Inputs: Shared inbox; Company Brain: services; Company Brain: pricing and policies
- Outputs: Categorised queue; Draft replies; Escalations with context
- Tools: Email; CRM; Team chat
- Autonomy: acts_with_approval
- Human review gate: Human sends anything that goes to a client or commits the company.
- Handoffs: Inbox Triage → Quality Reviewer: Draft replies; Inbox Triage → Owner: Escalation context
- Measure it uses: First-response time
- Risks and guardrails: Replying with an out-of-date answer; Missing an urgent message
- Effort: medium
- Depends on: orchestrator
- Linked to: wf-inbound, what-they-do, services, locations

### Quality Reviewer
- Mission: Check drafted work from the other agents against instrument.com’s standards before a person sees it.
- Accountable human: Practice Lead or Senior Consultant
- Trigger: Any agent output marked ready for review
- Cadence: Per output
- Inputs: Company Brain: brand voice; Company Brain: processes; Draft output from other agents
- Outputs: Review notes; Pass or return decision
- Tools: Document editor; Checklist library
- Autonomy: suggests
- Human review gate: The human owner makes the final call on anything returned or passed.
- Handoffs: Quality Reviewer → Orchestrator: Review notes; Quality Reviewer → Owner: Pass or return decision
- Measure it uses: Drafts returned for rework
- Risks and guardrails: Approving work it does not understand; Becoming a rubber stamp
- Effort: low
- Depends on: orchestrator
- Linked to: wf-proposals, wf-client_onboarding, wf-reporting, wf-inbound, name

### Team map

```mermaid
graph TD; O("Orchestrator") --> PW("Proposal Writer"); O --> OC("Onboarding Coordinator"); O --> RA("Reporting Analyst"); O --> IT("Inbox Triage"); O --> QR("Quality Reviewer"); PW --> QR; OC --> QR; RA --> QR; IT --> QR; QR --> O; QR --> Owner("Owner"); O --> Owner
  orchestrator["Agent Team Lead"]
  proposal_writer["Proposal Writer"]
  onboarding_coordinator["Client Onboarding Coordinator"]
  reporting_analyst["Reporting Analyst"]
  inbox_triage["Inbox Triage Coordinator"]
  quality_reviewer["Quality Reviewer"]
```

### Shared brain access rules

- Orchestrator: read and write all Company Brain collections; manage work queue
- Proposal Writer: read services, pricing, past work; write proposal drafts
- Onboarding Coordinator: read processes, services; write onboarding checklists
- Reporting Analyst: read client data sources, services; write reports
- Inbox Triage: read shared inbox; write categorised queue
- Quality Reviewer: read draft outputs; write review notes

### Escalation path

Any output pending human approval or quality review returns to the owner for final sign‑off.

### Review cadence

Weekly

### Build order

- **Agent Team Lead**: Company Brain: processes, services, work queue
- **Proposal Writer**: Orchestrator output: proposal brief
- **Client Onboarding Coordinator**: Orchestrator output: client engagement details
- **Reporting Analyst**: Orchestrator output: reporting schedule
- **Inbox Triage Coordinator**: Orchestrator output: inbound message queue
- **Quality Reviewer**: Orchestrator output: draft outputs

### Start with these three

- **Agent Team Lead**: Central coordinator, sets priorities for all other agents
- **Proposal Writer**: Creates client-facing proposals, a high‑impact deliverable
- **Client Onboarding Coordinator**: Ensures smooth client onboarding, critical for client satisfaction

## 30 / 60 / 90 day roadmap

### Days 30: Prototype Proposal Assistance

- Set up proposal_writer agent
- Populate services collection
- Create a basic proposal prompt
- Run test proposals with human review

Agents: proposal_writer
Brain needed first: services

### Days 60: Expand Onboarding and Reporting

- Add onboarding_coordinator and reporting_analyst agents
- Create client_history collection
- Define workflow steps and prompts
- Train agents with sample clients

Agents: onboarding_coordinator, reporting_analyst
Brain needed first: services, client_history

### Days 90: Scale Inbound Triage and Governance

- Add inbox_triage and knowledge_curator agents
- Introduce quality_reviewer guardrail
- Refine prompts and priority rules
- Monitor performance and adjust guardrails

Agents: inbox_triage, knowledge_curator, quality_reviewer
Brain needed first: services, client_history, brand_voice

## Risks and guardrails

- Sensitive client data could be exposed in draft proposals – guardrail: use anonymized templates and enforce data handling policies.
- Tone of proposals might not match brand voice – guardrail: embed brand voice guidelines and use a quality reviewer before sending.
- Onboarding steps could be inaccurate – guardrail: require human review before any onboarding material is sent to a client.
- Inbound triage may miss high priority queries – guardrail: flag urgent enquiries for immediate human attention.
- Agent may need CRM data that isn’t available – guardrail: use crm_steward to fetch and sanitize data before it reaches the agent.
- Unapproved content could be published – guardrail: enforce a quality_reviewer gate before any content is released.

## What we need from you

- Detailed SOPs for proposal drafting
- Brand voice guidelines
- Access to internal CRM data for onboarding and reporting agents
- Past case studies or project summaries
- Scripts for handling client objections
- A designated quality reviewer for final checks

## Company Brain preview

> Draft from public information. Anything missing says so.

### Company Overview

Instrument is a brand, product, and marketing design agency that builds digital‑first brands, products, websites, and campaigns. The firm has been in business for more than 20 years and has offices in Portland, New York, and remote locations.

_Sources: https://www.instrument.com/, https://www.instrument.com/about · Confidence: high_

### Services

Instrument offers brand systems, product design, and marketing campaigns tailored for digital‑first brands and products.

_Sources: https://www.instrument.com/services · Confidence: high_

### Target Audience

Instrument works with major brands such as Nike, Google, Oura, ServiceNow, EA, Netflix, Spotify, Pinterest, Microsoft, Patagonia, Uber, Marriott, Instagram, Sephora, Sonos, PayPal, Levi’s, NBA, Nordstrom, Stripe, and Salesforce.

_Sources: https://www.instrument.com/ · Confidence: high_

### Differentiators

Instrument differentiates itself as a technology‑led agency that merges brand, product, and marketing expertise. Its 20+ years of experience and 350+ team provide deep industry insight.

_Sources: https://www.instrument.com/, https://www.instrument.com/about · Confidence: high_

### Proof Points

The agency employs more than 350 employees and operates from two offices, indicating substantial scale and capability.

_Sources: https://www.instrument.com/about · Confidence: high_

### Common Questions

Not found. Needs input from the company. What are the most frequently asked client questions about services, pricing, and delivery times?

### Brand Voice

Not found. Needs input from the company. What tone, style guidelines, and messaging priorities does the brand use?

### Gaps and Open Questions

Not found. Needs input from the company. What additional internal processes or data sources are needed to fully support agent workflows?

## Next step

Let’s schedule a brief call to review this plan and discuss the next steps for building your agent workforce.

[Book a call](https://calendly.com/chat-aiagentship/30min?org_audit_run=887181d9642c2b7941afc9)

---

This audit is guidance based on public information and your answers. It does not guarantee outcomes.
