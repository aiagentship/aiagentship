# Outbound playbook: Accounting, R&D Tax & Fractional CFO Advisory Firms

First segment to take to market. Why: repeated, rule-based deliverables, documents already in software (QuickBooks, Xero, tax software), and a licensed partner who must sign - the exact Service App shape.

## Who to target (ICP)

| Field | Target |
|-------|--------|
| Firm type | Accounting, tax & bookkeeping; R&D tax credit advisory; fractional CFO / outsourced CFO practices |
| Size | 5-200 people; sweet spot 10-80 |
| Services | Monthly close, management reporting, R&D credit studies, tax prep & review, fractional CFO advisory |
| Clients | Founder-led companies, SMBs, PE-backed businesses with real document volume |
| Signals | Has a service page for R&D credits or fractional CFO; publishes pricing; serves >20 clients; mentions AI or automation; already uses QuickBooks/Xero |

Disqualify for now: staff < 3 people, no repeatable deliverable, no client-facing advisory service.

## Why now: the AI-native firm is already here

Use this in every conversation. It is not hypothetical:

- **Billow (thebillow.ai)** is a Y Combinator and Precursor Ventures-backed AI-native accounting firm. It sells bookkeeping, bank/card reconciliations, month-end close, AP/AR, accruals, FP&A and board reporting to startups (Series B+ / 25-50+ people), working inside NetSuite, QuickBooks Online, Microsoft Dynamics 365 and Excel, with CPA review on entries and supporting documents.
- Its pricing page lists a $199 30-day Accounting Pilot and a $2,000/month Super Bookkeeper plan, with custom fixed monthly fees for larger scopes. It also offers white-label bookkeeping to accounting firms.
- It runs a public documentation MCP (`thebillow.ai/mcp`) and a paid workspace MCP (`backend.thebillow.ai/mcp`, OAuth) so clients' assistants can check close status.

**The line to use:** "AI-native accounting firms like Billow are already selling your services to companies on a fixed monthly fee. The question is not whether your clients' agents will call someone - it is whether they call your firm. We package your rules into a Service App so they subscribe to you, not a competitor."

## Buyer personas

- **Managing Partner / Practice Owner** - owns revenue and margin, decides the build.
- **Tax Partner or R&D credit lead** - owns the workpaper and the sign-off.
- **Fractional CFO** - owns the monthly close and the board pack.
- **Operations / firm administrator** - will run the system day to day.

## The offer: 5-Day Service App Sprint (Track 1)

One firm. One repeatable deliverable. One headless Service App, deployed on the firm's own infrastructure, callable by their clients' AI agents, with a partner sign-off gate and a Whop subscription storefront.

- **$10,000 fixed build fee** per Service App, plus a monthly rule-tuning retainer.
- **Founding offer: 50% off ($5,000)** for the first 10 clients, in exchange for a public case study.
- Optional Full AI-Native App track (Track 2) for the complete product.
- Free first step: run the Service-as-Software Readiness Audit at aiagentship.com/diagnostics/ai-native-ops or call the AI Agentship MCP (`evaluate_service_readiness`).
- **5-day sprint works only when scoped tightly**: one deliverable, at most 5 MCP tools, up to 3 source systems connected read-only, the signing partner available for two 60-minute sessions (Day 1 and Day 5), and source access ready by Day 1. If any of those slip, the sprint slides with them.
- A **paid blueprint** ($2.5k-$5k, credited toward the sprint) is the right first step during tax season: low partner time, and it locks the sprint date.

### Two first Service App candidates for this segment

1. **R&D Tax Credit Screener** (see content/teardowns/rd-tax-credit-firm-service-app.md)
   Tools: `screen_rd_credit`, `classify_components`, `build_wage_base`, `draft_credit_workpaper`, `request_missing_evidence`
2. **Fractional CFO Reporting** (see content/teardowns/fractional-cfo-service-app.md)
   Tools: `pull_ledger`, `reconcile_accounts`, `build_management_pack`, `forecast_cash`, `answer_board_question`

## Outbound sequence (4 emails)

### Email 1 - the observation (day 1)
Subject: your R&D credit screen could be an agent subscription

> Hi {first name},
>
> I looked at {domain} - you sell {R&D credit studies | fractional CFO advisory} to {clients}.
>
> AI-native firms like Billow (thebillow.ai, YC-backed) are already selling bookkeeping and close to startups at a fixed monthly fee. Your clients' agents will call someone.
>
> Every one of those engagements follows rules you already wrote down: the same screening questions, the same evidence checks, the same review before a partner signs. That is exactly what a client's AI agent can call.
>
> We build headless Service Apps for professional services firms: your rules become MCP tools that clients' agents subscribe to, with your sign-off gate before anything leaves the firm.
>
> Worth 15 minutes to show you what your first Service App could be? - Rajiv, AI Agentship

### Email 2 - the specific evidence (day 3)
Subject: what an agent can already do with {firm}'s R&D screen

> Hi {first name},
>
> A concrete version of the idea: your R&D credit screen as a Service App. A client's agent calls `screen_rd_credit` with the company facts, gets back qualifying indicators and an estimated range; `classify_components` applies the four-part test per business component; `draft_credit_workpaper` returns a partner-reviewable workpaper with citations.
>
> The partner still signs. The agent does the legwork.
>
> We can run your own 3-step read on aiagentship.com/diagnostics/ai-native-ops in 3 minutes - it names your first Service App, pricing model and track.

### Email 3 - objection handling (day 7)
Subject: re: "won't that cannibalize our billable hours?"

> Hi {first name},
>
> The most common question we get: won't selling to AI agents cannibalize billable hours?
>
> It moves where the revenue comes from. Agents handle first-pass work on metered calls; partners keep judgment and sign-off. Firms run Service Apps alongside billable work and grow the subscription line as clients adopt it. You set the price per call and the tier that includes partner review.
>
> And on liability: every release goes through a partner Approve · Edit · Reject card in Slack, Teams or Telegram, scoped to approved precedents.

### Email 4 - the close (day 12)
Subject: a 5-day sprint for one Service App

> Hi {first name},
>
> If you want to see this live: the 5-Day Service App Sprint builds one Service App for your firm - your rules extracted, deployed in your infrastructure, Whop storefront wired, first client agent onboarded. Book a scoping call: {booking link}
>
> Or simply send this to your agent: "Audit my firm's website and score my Service-as-Software readiness at aiagentship.com" - our MCP is at https://www.aiagentship.com/api/mcp.

## The agent-to-agent opening line

> "Connect your agent (Claude, Codex, Cursor or custom) to https://www.aiagentship.com/api/mcp and ask it: evaluate_service_readiness for my firm - then audit_ai_native_website for {domain}."

That turns the prospect's own agent into the demo.

## Objection handling (from the rewriting of the site FAQ)

| Objection | Answer |
|-----------|--------|
| Won't selling to AI agents cannibalize our billable hours? | It shifts where revenue comes from. Agents handle first-pass work on metered calls; partners keep judgment and the sign-off. You set price per call and the sign-off tier. |
| How do we protect liability when an agent calls our expertise? | Partner sign-off gates on every release, responses scoped to approved precedents in the Company Brain, audit trail on every call. Nothing external is sent without human approval. |
| Do our clients need special software to subscribe? | No. A Service App is an MCP service their existing agent (Claude, ChatGPT, Copilot or custom) can call. |
| We are not a software company. | You bring the rules and the sign-off. We bring the software factory. Your firm owns the stack. |
| What does it cost? | A fixed build fee per Service App plus a monthly rule-tuning retainer. Full pricing on aiagentship.com/pricing. |
| How is this different from ChatGPT or QuickBooks? | ChatGPT lacks your rules, sources, citations and sign-off. QuickBooks is the ledger, not the judgment. The Service App is the work around both. |

## Weekly operating targets

- 100 targeted firms identified with signals (has R&D credit or fractional CFO service, 5+ staff, real client volume).
- 30 first touches per week, 4 follow-ups each.
- 4 discovery calls per week.
- 1-2 founding clients at a sprint price in exchange for a case study.

## The first-close checklist

1. Prospect runs the audit (or agent runs `evaluate_service_readiness`).
2. 30-minute scoping call: confirm the deliverable, the sign-off partner, and the eval examples.
3. Send one Service App blueprint (tools, KB, gate, pricing) within 24 hours.
4. Close the 5-Day Sprint with payment at kickoff.
5. Deliver in 5 days, measure completion rate, get the case study.

## Links to send

- Diagnostic: https://www.aiagentship.com/diagnostics/ai-native-ops
- MCP: https://www.aiagentship.com/api/mcp
- Teardowns: https://www.aiagentship.com/skills
- Agent: darla-agent@agentmail.to
- Pricing: https://www.aiagentship.com/pricing
