# AI-Native Org Blueprint: ideo.com

Generated 10/11/2026 · Run 112c0b7dc25030644faa10

> Your answers plus the website evidence back most of these scores.

## Executive summary

ideo.com is a small consulting firm that produces proposals, handles client onboarding, generates reporting, and responds to inbound inquiries.  Their knowledge is scattered, but the repeatable steps in each workflow are reasonably clear.  A team of agents can draft proposals and email responses while a human stays in the loop, speeding up routine tasks.  The first realistic step is to gather the scattered knowledge into a findable repository so agents can reference accurate information.  Starting with a single knowledge-curating agent will lay the foundation for later agents to assist more directly with proposals, onboarding, reporting, and inbound triage.  This phased approach lets the company manage the learning curve and guardrails without overloading the small team.

## Readiness scores

**Overall: 47/100**

- **Knowledge readiness: 0/100**. How much usable company knowledge already exists in a findable place.
- **Workflow readiness: 65/100**. How clearly the repeatable work is identified and how much of it is written down.
- **Tool and data access: 38/100**. Whether the tools an agent would need are known and reachable.
- **Team readiness: 60/100**. Whether someone can own an agent and review its work.
- **Governance: 82/100**. How clear the guardrails are for letting an agent do real work.

## Workflow map

### Writing proposals and estimates
- Classification: agent assists a person
- Automation potential: 59/100
- Why: Score 59/100: Repeatability 75/100, written down 50/100, 5.5 hours a week. An agent can prepare and draft this while a person stays in the loop.
- Estimated 1.9 hours a week back (5.5 hours/week x 35% (assumption for "agent assists a person"))

### Client onboarding
- Classification: agent assists a person
- Automation potential: 59/100
- Why: Score 59/100: Repeatability 75/100, written down 50/100, 5.5 hours a week. An agent can prepare and draft this while a person stays in the loop.
- Estimated 1.9 hours a week back (5.5 hours/week x 35% (assumption for "agent assists a person"))

### Reporting and client updates
- Classification: agent assists a person
- Automation potential: 59/100
- Why: Score 59/100: Repeatability 75/100, written down 50/100, 5.5 hours a week. An agent can prepare and draft this while a person stays in the loop.
- Estimated 1.9 hours a week back (5.5 hours/week x 35% (assumption for "agent assists a person"))

### Answering new enquiries
- Classification: agent assists a person
- Automation potential: 59/100
- Why: Score 59/100: Repeatability 75/100, written down 50/100, 5.5 hours a week. An agent can prepare and draft this while a person stays in the loop.
- Estimated 1.9 hours a week back (5.5 hours/week x 35% (assumption for "agent assists a person"))

## Company Brain map

### services
- State: missing
- What is there: No documented catalog of services is present.
- Only the company can supply: A list of services, target industries, and pricing.

### past_work_and_cases
- State: missing
- What is there: No case studies or past project summaries are available.
- Only the company can supply: Summaries of completed projects and outcome data.

### processes_and_sops
- State: partial
- What is there: Some SOPs are mentioned in documents, but they are not centrally stored or searchable.
- Only the company can supply: Fully documented, searchable SOPs for each workflow.

### icp_and_objections
- State: missing
- What is there: No defined ideal customer profile or objection handling guide is found.
- Only the company can supply: A clear ICP profile and common objection responses.

### brand_voice
- State: missing
- What is there: No brand voice guidelines or tone examples are recorded.
- Only the company can supply: Brand voice guidelines and style examples.

### pricing_and_policies
- State: missing
- What is there: Pricing models and policy documents are not consolidated.
- Only the company can supply: Pricing structures, terms, and policy documents.

### client_history
- State: missing
- What is there: No consolidated client list or engagement history exists.
- Only the company can supply: Client contact details and engagement history.

## Agent team design

### Agent Team Lead
- Mission: Coordinate the agent team for ideo.com, decide what runs next, and keep every handoff and review gate in place.
- Accountable human: Managing Partner
- Trigger: When a new task enters the queue
- Cadence: daily
- Inputs: Company Brain: processes; Company Brain: services; Work queue
- Outputs: Prioritised work queue; Escalations to the owner
- Tools: Task queue; Team chat; Shared documents
- Autonomy: suggests
- Human review gate: Owner approves anything that leaves the company or touches a client.
- Handoffs: none
- Measure it uses: needs defining
- Risks and guardrails: Avoid misprioritising tasks that could delay client deliverables.
- Effort: medium
- Depends on: nothing
- Linked to: wf-proposals, wf-client_onboarding, wf-reporting, wf-inbound

### Proposal Writer
- Mission: Draft proposals and statements of work for ideo.com from approved services, pricing and past work.
- Accountable human: Account Lead
- Trigger: When a new proposal request arrives
- Cadence: as needed
- Inputs: Company Brain: services; Company Brain: pricing and policies; Company Brain: past work and cases
- Outputs: First-draft proposal; Pricing summary for review
- Tools: Document editor; CRM; Template library
- Autonomy: drafts
- Human review gate: A human approves scope, price and every client-facing sentence before sending.
- Handoffs: proposal_writer-ideo → owner: First-draft proposal
- Measure it uses: needs defining
- Risks and guardrails: Ensure pricing matches approved rates.
- Effort: medium
- Depends on: orchestrator-ideo
- Linked to: wf-proposals

### Client Onboarding Coordinator
- Mission: Move new clients of ideo.com through onboarding without anything being forgotten.
- Accountable human: Operations Lead
- Trigger: When a new client signs an engagement
- Cadence: as needed
- Inputs: Company Brain: processes; Company Brain: services; Signed engagement details
- Outputs: Onboarding checklist status; Kickoff agenda; Missing-information request
- Tools: CRM; Task tracker; Calendar; Shared documents
- Autonomy: acts_with_approval
- Human review gate: A human confirms the kickoff date and the documents sent to the client.
- Handoffs: onboarding_coordinator-ideo → owner: Kickoff agenda
- Measure it uses: needs defining
- Risks and guardrails: Prevent missing deliverables that delay project start.
- Effort: medium
- Depends on: orchestrator-ideo
- Linked to: wf-client_onboarding

### Reporting Analyst
- Mission: Assemble the recurring reports ideo.com already produces, from the data it already tracks.
- Accountable human: Account Lead
- Trigger: When a reporting cycle begins
- Cadence: weekly
- Inputs: Company Brain: services; Client data sources; Company Brain: past work and cases
- Outputs: Draft report; Figures flagged for human check
- Tools: Spreadsheet; BI dashboard; Document editor
- Autonomy: drafts
- Human review gate: A human checks every number against the source before it reaches a client.
- Handoffs: reporting_analyst-ideo → owner: Draft report
- Measure it uses: needs defining
- Risks and guardrails: Ensure data accuracy and compliance with privacy rules.
- Effort: high
- Depends on: orchestrator-ideo
- Linked to: wf-reporting

### Inbox Triage Coordinator
- Mission: Sort incoming messages to ideo.com, draft the routine replies, and route anything that needs a person.
- Accountable human: Operations Lead
- Trigger: When a new email arrives
- Cadence: continuous
- Inputs: Shared inbox; Company Brain: services; Company Brain: pricing and policies
- Outputs: Categorised queue; Draft replies; Escalations with context
- Tools: Email; CRM; Team chat
- Autonomy: acts_with_approval
- Human review gate: A human sends anything that goes to a client or commits the company.
- Handoffs: inbox_triage-ideo → owner: Escalations with context
- Measure it uses: needs defining
- Risks and guardrails: Avoid sending inappropriate replies.
- Effort: medium
- Depends on: orchestrator-ideo
- Linked to: wf-inbound

### Team map

```mermaid
graph TD
"orchestrator-ideo" --> "proposal_writer-ideo"
"orchestrator-ideo" --> "onboarding_coordinator-ideo"
"orchestrator-ideo" --> "reporting_analyst-ideo"
"orchestrator-ideo" --> "inbox_triage-ideo"
"proposal_writer-ideo" --> "owner"
"onboarding_coordinator-ideo" --> "owner"
"reporting_analyst-ideo" --> "owner"
"inbox_triage-ideo" --> "owner"
```

### Shared brain access rules

- orchestrator-ideo: read Company Brain: processes, services; write work queue
- proposal_writer-ideo: read Company Brain: services, pricing, past work; write Draft proposal
- onboarding_coordinator-ideo: read Company Brain: processes, services; write Onboarding checklist
- reporting_analyst-ideo: read Company Brain: services, past work, client data; write Draft report
- inbox_triage-ideo: read Shared inbox, Company Brain: services; write Draft replies

### Escalation path

When an agent's output requires human intervention, it is routed to the owner for approval before any client-facing communication or change to the Company Brain.

### Review cadence

Review is performed as soon as an agent outputs a draft for client-facing content or updates the Company Brain, typically within the same day.

### Build order

- **Agent Team Lead**: basic
- **Proposal Writer**: basic
- **Client Onboarding Coordinator**: basic
- **Reporting Analyst**: advanced
- **Inbox Triage Coordinator**: basic

### Start with these three

- **Agent Team Lead**: Core coordination ensures all work is properly prioritized and escalated.
- **Reporting Analyst**: Reporting is a recurring workflow that must be accurate; early build guarantees data integrity.
- **Client Onboarding Coordinator**: Onboarding prevents client churn; building early ensures client satisfaction.

## 30 / 60 / 90 day roadmap

### Days 30: Foundations

- Gather scattered knowledge into a findable repository
- Set up a knowledge-curating agent
- Define guardrails for data handling
- Integrate basic tool access

Agents: knowledge_curator
Brain needed first: services, processes_and_sops, icp_and_objections, brand_voice

### Days 60: Proposal Enablement

- Deploy proposal_writer to draft proposals
- Establish human review loop with quality_reviewer
- Improve draft turnaround time
- Collect feedback for refinement

Agents: proposal_writer, quality_reviewer
Brain needed first: services, processes_and_sops, brand_voice, pricing_and_policies

### Days 90: Operational Expansion

- Add onboarding_coordinator to draft onboarding packets
- Add reporting_analyst to draft update reports
- Add inbox_triage to draft email responses
- Ensure consistency across all drafts

Agents: onboarding_coordinator, reporting_analyst, inbox_triage, quality_reviewer
Brain needed first: past_work_and_cases, client_history

## Risks and guardrails

- Risk: An agent may draft a proposal that contains incomplete or incorrect service details. Guardrail: All drafts go through a quality_reviewer before delivery.
- Risk: Sensitive client data could be exposed by the agent. Guardrail: Enforce strict data access policies and anonymize information in drafts.
- Risk: The agent’s tone might drift away from the firm’s brand voice. Guardrail: Use a brand_voice collection to guide tone and style.
- Risk: The agent might rely on outdated SOPs if the knowledge base is not kept up to date. Guardrail: Assign a team member to review and update the SOPs regularly.
- Risk: Overreliance on the agent could reduce human engagement with clients. Guardrail: Keep a human review step mandatory for all client-facing outputs.

## What we need from you

- Provide a list of services with pricing and target industries
- Supply past project summaries and outcomes
- Create clear SOP documents for each workflow
- Define the ideal customer profile and common objections
- Write brand voice guidelines and style examples
- Set up access to email, docs, and project management tools for the agents

## Company Brain preview

> Draft from public information. Anything missing says so.

### Company overview

Not found. Needs input from the company.

### Services

Not found. Needs input from the company.

### Target audience

Not found. Needs input from the company.

### Differentiators

Not found. Needs input from the company.

### Proof points

Not found. Needs input from the company.

### Common questions (FAQs)

Not found. Needs input from the company.

### Brand voice

Not found. Needs input from the company.

### Gaps and open questions

Not found. Needs input from the company.

## Next step

Let’s schedule a short call to walk through this blueprint and set the first milestones.

[Book a call](https://calendly.com/chat-aiagentship/30min?org_audit_run=112c0b7dc25030644faa10)

---

This audit is guidance based on public information and your answers. It does not guarantee outcomes.
