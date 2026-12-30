# Service App template

The per-client package we deploy: a firm's expertise exposed as an MCP service its clients' AI agents subscribe to. Code is the interface.

**The MCP server is a task completion server.** Every tool call is a delegated task: the agent sends work, the server returns completed work, an approval request, or a failure - always tied to a task id that can be followed with `get_task_status`.

## What a Service App contains

```
templates/service-app/
  app/api/service-app/route.ts   MCP endpoint (JSON-RPC over HTTP, streamable)
  lib/service-app/tools.ts       Tool registry: the services, their contracts
  lib/service-app/approval.ts    Partner sign-off gate (Slack / Teams / Telegram)
  lib/service-app/meter.ts       Usage meter: calls, credits, subscription tier
  knowledge/company-rules.md     Company Brain rules the tools read
  skills/SKILL.md                Teaches an agent how to use the app well
  evals/cases.json               Golden eval set (real examples)
  evals/run.mjs                  Eval runner with a pass bar
```

## North star: task completion

We delegate the work to AI agents, so the only metric that matters is whether the task completed:

- Every `tools/call` opens a **task** in the ledger (`lib/service-app/tasks.ts`) with the tool, caller and the data/document **sources** it read.
- The task moves `requested -> needs_approval -> completed | rejected | failed`.
- `completion_rate = completed / (completed + rejected + failed)` - exposed through the `get_task_metrics` tool.
- Service-as-Software pricing scales on completed tasks, not seats or tokens.

## Long-running services (research intelligence)

Some services take minutes, not milliseconds - research briefs, data-room reads, market scans. The task ledger is built for that:

1. `tools/call` starts the work and returns the task id with state `in_progress`.
2. The agent polls `get_task_status` with that id.
3. The task ends `completed` (with the deliverable and its sources), `needs_approval`, `rejected` or `failed`.

A research-intelligence product like Agentship Intel MCP slots in as a preset pack on this chassis: its tools are the research tasks, its sources are recorded per task, and its completion rate is the same north star.

## Agent operations

The agent is connected to the firm's data and document sources; the Service App is the service it calls:

- `sources` on a tool call names what the agent read (Drive, SharePoint, data rooms, CRM). The task ledger records it for every completed task.
- The meter (`meter.ts`) records calls and credits per caller for subscription and metered-call pricing.
- The approval gate (`approval.ts`) keeps a partner in the loop before a result leaves the firm.

## The interface contract (for the agent, not a human)

Every tool declares:
- `name` - verb-first, stable forever
- `description` - one sentence: what it does and what it returns
- `inputSchema` / `outputSchema` - typed JSON Schema, every property described
- `annotations` - `readOnlyHint`, `destructiveHint`, `openWorldHint`
- errors - JSON-RPC codes with a human-readable message and retry hint

## Deploy checklist

1. Replace the example tools in `lib/service-app/tools.ts` with the firm's services.
2. Fill `knowledge/company-rules.md` from the firm's precedents and pricing rules.
3. Write `skills/SKILL.md` for the agent that will call it.
4. Record 5 real examples in `evals/cases.json`, run `node evals/run.mjs`.
5. Set env: `SERVICE_APP_APPROVAL_WEBHOOK` (Slack/Teams), `SERVICE_APP_METER_KEY`.
6. Deploy inside the firm's infrastructure. Publish the MCP URL in `/.well-known/mcp.json` and `llms.txt`.
7. Partner signs off on every release through the approval card.

## Pricing model

- Workspace subscription (base tier)
- Metered calls (per agent question)
- Hybrid with a partner sign-off tier

See https://www.aiagentship.com/pricing for the two studio tracks.
