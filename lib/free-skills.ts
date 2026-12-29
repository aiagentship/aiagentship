// Free agent skills AI Agentship gives away as lead magnets.
// Each skill is served as SKILL.md at /skills/<slug> and listed on /skills.

export type FreeSkill = {
  slug: string
  name: string
  description: string
  category: string
  body: string
}

const SERVICE_APP_BLUEPRINT = `# Service App Blueprint

## What this skill does
Turns one repeatable advisory deliverable into a Service App design: the callable MCP service software a client's AI agent subscribes to. Output is a one-page blueprint a partner can approve.

## When to use it
- A firm has a deliverable that follows repeatable rules or precedents.
- Clients already use AI tools for first-pass work.
- You need to decide what to sell, how to charge, and what a partner must sign off on.

## Method
1. **Pick the deliverable.** Choose the one that repeats weekly and has a clear definition of done (contract review, tax review, diligence reading, statement tie-outs, compliance filings).
2. **Extract the rules.** Write down inputs, exceptions, edge cases and house style. This becomes the Company Brain rule set.
3. **Name the MCP tools.** 3 to 6 verb-first tools, for example:
   - review_contract_clause
   - redline_suggest
   - cite_precedent
4. **Define the approval gate.** Which outputs leave the firm? Who approves, and in which channel (Slack, Teams, Telegram)?
5. **Choose the meter.** Workspace subscription, metered calls, or hybrid with a partner sign-off tier.
6. **Define the eval set.** Five real examples with expected output, plus the pass bar.

## Output template
\`\`\`
Service App: <name>
Deliverable: <what repeats>
MCP tools: <tool_1>, <tool_2>, <tool_3>
Company Brain sources: <systems>
Approval gate: <channel> | sign-off required for: <outputs>
Monetization: <model>
Eval set: 5 examples | pass bar: <n>/5
\`\`\`

## Rules
- Never send anything external without a human approval step.
- Every extracted field cites its source.
- Do not invent benchmarks or promised savings.`

const THROUGHPUT_DIAGNOSTIC = `# Throughput Diagnostic

## What this skill does
Runs a structured bottleneck interview for a professional services firm and returns the constraint, an estimate of trapped partner capacity, and the first Agent Job to deploy.

## When to use it
- A partner says "we cannot take more clients" or "everything waits on me".
- You need to prioritize the first automation or Service App.
- You are preparing a scoping call.

## Method (10 questions)
1. Firm type and headcount?
2. Who buys from you: enterprise teams already using AI, SMBs, or regulated organizations?
3. Which advisory deliverable follows repeatable rules or precedents?
4. How often do partners answer unbilled quick questions?
5. How many days do engagements stall on missing client inputs?
6. Do clients already use AI for first-pass reviews?
7. Which outputs require partner sign-off before release?
8. What breaks first if you signed 3 new flagship clients?
9. How many partner hours per week go to routing and review?
10. Where does firm truth live, and where should agents pause for approval?

## Scoring
- **Recurring revenue capacity** from partner routing hours:
  under 5 hrs/wk ~ $35k/yr; 5-12 ~ $110k/yr; 12-20 ~ $220k/yr; 20+ ~ $325k/yr.
- **First Agent Job** from what breaks first:
  partner bandwidth -> Scope-Guard & Delivery
  intake stalls -> Client Input Recovery
  bid overload -> Tender & Bid Reader
  junior rework -> Client Input Recovery with SKILL.md loop.

## Output template
\`\`\`
Constraint: <the single bottleneck>
Trapped capacity: $<n>/yr (partner routing <h> hrs/wk)
First Agent Job: <name>
MCP tools: <tools>
Approval gate: <channel>
Next step: <one action>
\`\`\`

## Rules
- Name one constraint, not five.
- Estimate with the ranges above; do not invent precise figures.
- The first Agent Job must clear the constraint before anything else is added.`

const WEBSITE_AGENT_AUDIT = `# Website Agent Audit

## What this skill does
Audits any website for AI-agent readiness: discovery files, crawler access, structured data, and whether an agent can act on the site. Uses AI Agentship's free MCP tool audit_website when available.

## When to use it
- A firm asks "can AI agents use our website?"
- You are preparing an AI-native website or Service App pitch.
- You need a quick technical read before a scoping call.

## Method
1. If you have MCP access to AI Agentship, call the tool \`audit_website\` with { url }.
2. Otherwise fetch these paths yourself: /robots.txt, /sitemap.xml, /llms.txt, /agents.txt, /.well-known/mcp.json.
3. Check the homepage raw HTML for a single H1, sequential headings, and text without JavaScript.
4. Check for JSON-LD Organization schema with contact details.
5. Note whether an MCP/WebMCP surface exists for agents to take an action.

## Scoring (0-100)
- Discovery (40): robots.txt AI access, sitemap, llms.txt, agents file.
- Data quality (40): titles, descriptions, schema, heading order, content depth.
- Actionability (20): docs and MCP discovery, agent-callable actions.

## Output template
\`\`\`
Site: <url>
Score: <n>/100
Discovery: <n>/40 | Data: <n>/40 | Action: <n>/20
Top 3 fixes: <fix_1>; <fix_2>; <fix_3>
\`\`\`

## Rules
- Report only what you observed.
- The score does not predict AI citations, rankings, traffic, leads or revenue.`

const SERVICE_APP_30_DAYS = `# Service App in 30 Days

## What this skill does
Turns one repeatable advisory deliverable into a live Service App subscription in four weeks, deployed in the firm's own infrastructure.

## When to use it
- A partner has decided to sell expertise as software.
- You need a week-by-week plan with gates, not theory.

## Method
If AI Agentship's MCP is available, call \`plan_service_app_deployment\` with the firm's deliverable, approval channel, sign-off requirement and systems. Otherwise follow this plan:

### Week 1 - Rules extraction (gate: eval set ready)
- Codify inputs, exceptions, edge cases and house style for the deliverable.
- Build a golden eval set from five real completed matters.
- Name the signing partner and the exact outputs that leave the firm.

### Week 2 - Company Brain + Service App MCP (gate: tools respond)
- Connect document and communication systems with zero migration.
- Stand up the MCP server with 3-6 verb-first tools.
- Permission each source; client boundaries explicit.

### Week 3 - Approval gate + meter (gate: one approved release)
- Wire Approve / Edit / Reject cards in the firm's channel.
- Set price per call and the workspace tier that includes sign-off.
- Audit trail on every call.

### Week 4 - First client agent (gate: measured)
- Onboard one client agent.
- Track calls, approvals, edits and recurring revenue.
- Decide the next tool or the next practice area.

## Guardrails
- A partner approves every release.
- Answers scoped to approved precedents.
- Every field cites its source.
- Measure against five real examples before expanding.

## Output template
\`\`\`
Service App: <name>
Week 1 gate: <met|not met>
Week 2 gate: <met|not met>
Week 3 gate: <met|not met>
Week 4 gate: <met|not met>
Recurring revenue to date: $<n>
Next decision: <tool|practice area|retainer>
\`\`\``

export const FREE_SKILLS: FreeSkill[] = [
  {
    slug: 'service-app-blueprint',
    name: 'Service App Blueprint',
    description: 'Turn one repeatable advisory deliverable into a Service App design: MCP tools, approval gate, monetization model and eval set.',
    category: 'Product development',
    body: SERVICE_APP_BLUEPRINT,
  },
  {
    slug: 'throughput-diagnostic',
    name: 'Throughput Diagnostic',
    description: 'Run a structured bottleneck interview for a professional services firm and name the constraint, trapped capacity and first Agent Job.',
    category: 'Diagnostics',
    body: THROUGHPUT_DIAGNOSTIC,
  },
  {
    slug: 'website-agent-audit',
    name: 'Website Agent Audit',
    description: 'Audit any website for AI-agent readiness: discovery files, structured data, and whether an agent can act on it.',
    category: 'Agent readiness',
    body: WEBSITE_AGENT_AUDIT,
  },
  {
    slug: 'service-app-in-30-days',
    name: 'Service App in 30 Days',
    description: 'A four-week plan with gates to take one repeatable deliverable live as a Service App subscription in your own infrastructure.',
    category: 'Product development',
    body: SERVICE_APP_30_DAYS,
  },
]

export function getFreeSkill(slug: string) {
  return FREE_SKILLS.find((skill) => skill.slug === slug)
}