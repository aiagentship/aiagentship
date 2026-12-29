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
]

export function getFreeSkill(slug: string) {
  return FREE_SKILLS.find((skill) => skill.slug === slug)
}