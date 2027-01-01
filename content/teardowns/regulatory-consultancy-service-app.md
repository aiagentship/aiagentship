---
title: Regulatory Consultancy Service App Teardown
category: Vertical Teardown
target_buyer: Regulatory & compliance consultancies (11-200 people)
monetization_model: Workspace subscription + per-filing metered calls, sign-off tier for attestations
summary: How a regulatory consultancy packages obligation mapping, evidence checks and filing prep into an agent-callable Service App.
---

# Regulatory Consultancy Service App Teardown

## The firm
A 60-person regulatory advisory. Each engagement re-derives the same obligation maps, evidence chasing is manual, and clients ask "are we compliant for X?" by email every week.

## The Service App candidate
**Compliance Evidence Service App** - map, check, and prepare filings as MCP tools.

## MCP tools
- `map_obligation(regulation_citation, entity_profile)` - obligations, controls, and owners
- `check_evidence(obligation_id, evidence_docs)` - complete / partial / missing with citations
- `prepare_filing(obligation_ids, evidence_index)` - a filing packet with a cover memo
- `status_query(entity_id, framework)` - one client's current compliance posture

## Pricing model
- Workspace subscription per client (base tier, includes `status_query`)
- Metered calls: 1 credit per evidence check, 2 per filing packet
- Attestation tier: partner sign-off on anything submitted to a regulator

## 5-day sprint
- Day 1: pick one framework, codify obligations and the partner's evidence standards, build a 5-case eval set
- Day 2: Company Brain over the policy drive and prior filings; connect sources read-only
- Day 3: ship `map_obligation` and `check_evidence` with a Slack sign-off gate
- Day 4: add `prepare_filing`; run the golden eval; wire the Whop storefront
- Day 5: onboard one client agent, UAT, handoff

## North-star metrics
- Task completion rate per tool
- Evidence-chase days per obligation
- Partner hours per filing packet
- Recurring revenue per client workspace

## Why this teardown
Regulatory work is evidence-heavy, precedented, and sign-off-gated - exactly the shape a Service App handles well, and exactly the work clients already want an agent to do first.

## Guardrails
- No attestation without a partner's explicit sign-off.
- Every obligation row cites its exact source.
- Missing evidence is reported as missing, never assumed.
