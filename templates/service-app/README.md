# Service App template

The per-client package we deploy: a firm's expertise exposed as an MCP service its clients' AI agents subscribe to. Code is the interface.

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
