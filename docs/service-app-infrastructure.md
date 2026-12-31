# Service App infrastructure

How AI Agentship stands up a headless Service App for a professional services firm, what the AI agents get from it, and how it is sized.

## What a client buys

A **headless Service App**: an MCP server that exposes the firm's expertise as tools an AI agent can call, with:

1. Knowledge - the firm's SOPs, precedents, pricing rules and past work, indexed from documents that stay where they are.
2. Skills - SKILL.md playbooks teaching the calling agent how to use the service.
3. Tools - the jobs: review a clause, screen a return, check an obligation, tie out figures.
4. Approval gates - partner sign-off before anything leaves the firm.
5. A task ledger and meter - every call is a task with a completion state, and every task is billable.

The agent is the customer; the firm is the product. We build products for AI agents to perform jobs, and the firm owns the product.

## Data flow

```
Client systems (Drive, SharePoint, Notion, Slack, transcripts, CRM, data rooms)
        |  zero migration: connectors read in place
        v
Ingestion (scheduled sync) -> Docling / ADP parse -> Markdown + tables + page citations
        |
        v
Company Brain (7 collections, owners, permissions, versioning, source links)
        |
        v
Index (chunk -> embed (TEI) -> Qdrant vectors + Postgres metadata)
        |
        v
Service App MCP server (on the Company Harness)
  tools: retrieve, verify, compute, draft, route
        |
        v
Governance: deterministic verification, Slack/Teams/Telegram approval gates,
            FinOps guardrails, audit log
        |
        v
Task ledger -> meter -> Whop subscription / metered calls
        |
        v
Learning loop: partner edits -> SKILL.md + golden eval set -> next call is sharper
```

## Capacity model

The source corpus never moves onto the server. The VPS holds the **service layer**: parsed text, vectors, metadata, the app and logs.

Worked example, 1 TB of client documents:

| Layer | Typical size | Notes |
|-------|--------------|-------|
| Parsed text | 15-80 GB | 1 TB of PDFs/Office files collapses heavily after parsing |
| Chunks | ~20M at 500 tokens | ~40 GB text / 500 tokens |
| Embeddings (int8 or fp16) | 20-40 GB | 384-1536 dims; int8 quantization divides by ~4 vs float32 |
| Postgres metadata + ledger | 2-5 GB | rows, tasks, audit |
| App + logs | 5-10 GB | Next/Node app, container images |
| **Total service layer** | **~50-130 GB** | fits a 50-100 GB pilot with int8 embeddings, or a 200 GB node comfortably |

Rules of thumb:
- Index size scales with **parsed text**, not raw corpus size.
- RAM is for the vector index's hot pages and the database: 8-16 GB pilot, 32-64 GB production.
- Throughput scales with **concurrent agent calls**, not corpus size: 2-4 vCPU serves tens of queued tasks.

## VPS sizing

| Tier | Disk | RAM | vCPU | Use |
|------|------|-----|------|-----|
| Pilot | 100 GB | 8-16 GB | 4 | One firm, one department, one Service App |
| Department | 200-500 GB | 32 GB | 8 | Several tools + partner approvals |
| Firm-wide | 1-2 TB | 64 GB+ | 16 | Every department, or a private VPC deployment |

Production may split the vector store and database onto managed services.

## Security

- Service App and sources on a private network; TLS at the edge.
- Secrets in environment settings, never in code or logs.
- Read-only connectors by default; write actions behind approval.
- Client and department boundaries enforced in the Company Brain permissions.
- Zero data retention with model providers where offered.
- The customer owns the data, the code and the infrastructure.

## Deployment checklist

1. Scope the first repeatable deliverable; name the signing partner.
2. Map sources and permissions; connect read-only.
3. Parse and structure the Company Brain; owner per collection.
4. Index and measure retrieval quality on real questions.
5. Ship 3-6 MCP tools with typed schemas and descriptions.
6. Wire the approval gate in the partner's channel.
7. Build the golden eval set (5 real cases) and the pass bar.
8. Meter calls; connect Whop for subscription and access keys.
9. Run the pilot for two weeks; measure task completion rate.
10. Re-score and expand to the next practice area.

## North-star metric

Task completion rate = completed / (completed + rejected + failed). Everything else is secondary.
