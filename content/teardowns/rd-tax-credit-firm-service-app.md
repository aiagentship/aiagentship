---
title: R&D Tax Credit Advisory Firm Service App Teardown
category: Vertical Teardown
target_buyer: R&D tax credit advisory firms, specialty tax shops, accounting practices with an R&D credit practice
monetization_model: Workspace subscription + metered screening calls, partner sign-off tier
summary: How an R&D tax credit advisory firm turns its credit screening and four-part-test workpaper into a headless Service App that clients' AI agents call.
---

# R&D Tax Credit Advisory Firm Service App Teardown

## The firm
A specialty tax advisory or accounting practice with an R&D credit line. Every engagement repeats the same shape: collect the client's facts, group business components, apply the four-part test, build the wage base, and produce a partner-reviewed workpaper.

That work is rule-heavy, document-heavy and sign-off-gated. Exactly what an agent can delegate and what a firm must still sign.

## The Service App candidate
**R&D Tax Credit Screener Service App** - screen, classify and draft a credit workpaper as MCP tools.

## MCP tools
- `screen_rd_credit(facts)` - qualifying indicators and the first-pass estimate range
- `classify_components(projects, records)` - business components and the four-part test for each
- `build_wage_base(headcount, time_records, funded_research)` - qualified wages with exclusions
- `draft_credit_workpaper(components, evidence_index)` - a partner-reviewable workpaper with citations
- `request_missing_evidence(component_ids)` - the exact list of missing documents to chase

## What stays with the firm
- The judgment on whether a component qualifies
- The final position and the signed workpaper
- The client relationship

## Pricing model
- Workspace subscription per firm (base tier)
- Metered calls: 1 credit per screening, 2 per full workpaper
- Sign-off tier: includes a partner review of anything that leaves the firm

## 5-day sprint
- Day 1: extract the firm's screening rules, name the signing partner, and collect 5 past credit studies for the golden eval set
- Day 2: Company Brain over past studies, templates and tax docs; connect sources read-only
- Day 3: ship `screen_rd_credit`, `classify_components`, `build_wage_base` and `draft_credit_workpaper` on the MCP server with a Slack/Teams Approve · Edit · Reject gate
- Day 4: run the golden eval on the 5 studies and fix failures; wire the Whop storefront (trial, subscription, MCP access key)
- Day 5: onboard one client agent, UAT, handoff; measure completion rate and partner review hours

## North-star metrics
- Task completion rate per tool
- Partner review hours per credit study before and after
- Recurring revenue from workspaces and metered calls
- Edit rate on partner approvals (should fall as SKILL.md learns)

## Why this teardown
R&D credit work is the cleanest Service App: documented rules, checkable math, repeated engagements and a partner already required to sign. A client's agent can delegate the screen; the firm still owns the position.
