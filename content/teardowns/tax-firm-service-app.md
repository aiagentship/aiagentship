---
title: Tax Firm Service App Teardown
category: Vertical Teardown
target_buyer: Accounting, tax & bookkeeping firms (11-200 people)
monetization_model: Workspace subscription + metered return-review calls, partner sign-off tier
summary: How a boutique tax firm turns return review and R&D screening into a Service App its business clients' AI agents subscribe to.
---

# Tax Firm Service App Teardown

## The firm
A 40-person accounting firm. Tax season caps the partner review queue, recurring questions arrive by email, and business clients already use ChatGPT for first-pass work.

## The Service App candidate
**Tax Review & Position Service App** - review, tie-out, and position lookup as MCP tools.

## MCP tools
- `review_return_section(section_text, entity_type)` - position, risk, and the cited precedent
- `cross_check_figures(return_json, source_docs)` - figure-by-figure tie-out with page citations
- `flag_positions(return_json)` - aggressive positions and the authority behind each
- `screen_rd_credit(facts)` - R&D credit indicators and the wage-base estimate

## Pricing model
- Workspace subscription: $X/mo per client workspace (base tier)
- Metered calls: 1 credit per return-review call
- Partner sign-off tier: includes a human review of anything that leaves the firm, priced per seat

## 5-day sprint
- Day 1: extract the partner's review rules, build the golden eval set from 5 past returns, name the signing partner
- Day 2: Company Brain over the tax drive and prior returns; connect sources read-only
- Day 3: ship `review_return_section` and `cross_check_figures` with Slack Approve · Edit · Reject
- Day 4: add `flag_positions` and the R&D screener; run the golden eval; launch on Whop (trial → subscribe → access key)
- Day 5: onboard one client agent, UAT, handoff; measure calls, approvals and edits

## North-star metrics
- Task completion rate per tool
- Partner review hours per return, before and after
- Recurring revenue from metered calls and workspaces
- Edit rate on partner approvals (should fall as SKILL.md learns)

## Why this teardown
A tax firm is the cleanest proof: the rules are documented, the output is checkable, the partner already signs off, and clients already delegate work to agents.

## Guardrails
- The partner signs every position before it reaches the client or the return.
- Every figure cites its source page.
- The Service App never files anything.
