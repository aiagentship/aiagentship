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

## 21-day sprint
- Week 1: extract the firm's screening rules and 5 past credit studies; build the golden eval set
- Week 2: Company Brain over past studies, templates and tax docs; ship `screen_rd_credit` and `classify_components`
- Week 3: Slack/Teams Approve · Edit · Reject gate; Whop storefront with trial, subscription and MCP access key; onboard one client agent
- Week 4: add `build_wage_base` and `draft_credit_workpaper`; measure completion rate and partner review hours

## North-star metrics
- Task completion rate per tool
- Partner review hours per credit study before and after
- Recurring revenue from workspaces and metered calls
- Edit rate on partner approvals (should fall as SKILL.md learns)

## Why this teardown
R&D credit work is the cleanest Service App: documented rules, checkable math, repeated engagements and a partner already required to sign. A client's agent can delegate the screen; the firm still owns the position.
