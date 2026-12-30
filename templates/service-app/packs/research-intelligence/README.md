# Research intelligence pack (Agentship Intel MCP)

Agentship Intel MCP is a Service App: deal and document intelligence delegated to agents. This pack maps its tools onto the shared chassis so it conforms to the standard like every other Service App.

Source: gitea `aiagentship/agentship-intel` (Python, server.py) + `aiagentship/agentship-intel-brain` (Company Brain).

## Tool map (Intel -> chassis task)

| Intel tool | Task shape | Sources recorded | Quota |
|------------|-----------|------------------|-------|
| `deal_company_dossier(domain)` | long research task | website, pricing, careers, SEC EDGAR / Companies House / SAM.gov | 1 dossier |
| `deal_shred_document(file_url)` | document task | the document URL | 1 shred |
| `deal_verify_brief(draft, sources)` | deterministic check | the cited sources | free |
| `deal_render_brief_pdf(...)` | artifact task | none | free |
| `market_scan(query_or_domain, limit)` | long research task | SearXNG results, deduped by domain | 1 dossier |
| `skill_search / skill_get / skill_list` | knowledge task | the Skills Library | free |

## What Intel already satisfies

- MCP server with named tools, typed inputs and descriptions
- Workspace subscription meter: Whop license key as bearer, quotas as metered units
- Source discipline: every research item carries its URL and retrieval time
- Deterministic verification (`deal_verify_brief`) before rendering
- Tests directory and its own Company Brain repo

## What it needs to fully conform

1. **Task ledger**: every tool call opens a task (`requested -> in_progress -> completed | failed`) and returns its id. Dossier and market scans are long-running, so `in_progress` plus polling is required.
2. **`get_task_status(task_id)`** tool so an agent can follow a research task.
3. **`get_task_metrics()`** tool exposing the north star: `completion_rate = completed / (completed + failed)` per tool.
4. **Sources on the task record**, not only on the output items (they already exist on items - copy them to the ledger).
5. **Approval gate**: not needed for read-only research; required the moment a brief is sent to a client on the firm's behalf.

## Why it stays a pack, not the template

Intel is a product with its own auth, quotas and PostgreSQL. The template is the shared standard (ledger, gate, meter, evals). Keeping Intel as a pack means one chassis, many Service Apps, one north star.
