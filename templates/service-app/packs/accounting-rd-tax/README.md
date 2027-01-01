# Accounting, R&D Tax & Fractional CFO pack

First outbound vertical. Two subtypes, each a Service App on the shared chassis (`templates/service-app`).

## Subtype A: R&D Tax Credit Screener
Source teardown: content/teardowns/rd-tax-credit-firm-service-app.md

| MCP tool | Job | Requires partner approval |
|-----------|-----|---------------------------|
| `screen_rd_credit` | Qualifying indicators + first-pass estimate range | no |
| `classify_components` | Business components + four-part test per component | no |
| `build_wage_base` | Qualified wages with funded-research exclusions | no |
| `draft_credit_workpaper` | Partner-reviewable workpaper with citations | yes |
| `request_missing_evidence` | Exact list of missing documents | no |

## Subtype B: Fractional CFO Reporting
Source teardown: content/teardowns/fractional-cfo-service-app.md

| MCP tool | Job | Requires partner approval |
|-----------|-----|---------------------------|
| `pull_ledger` | Read QuickBooks/Xero + bank statements into one structured set | no |
| `reconcile_accounts` | Bank to GL tie-out with exceptions | no |
| `build_management_pack` | Income statement, balance sheet, cash flow, KPIs with commentary | yes |
| `forecast_cash` | Rolling 13-week cash forecast | no |
| `answer_board_question` | Cited answer from closed books and past board packs | yes |

## Company Brain layout
- `firm-rules/`: chart-of-accounts conventions, materiality thresholds, tax positions, R&D screening rules
- `templates/`: prior board packs, credit studies, engagement letters
- `clients/<client-id>/`: permissioned per client, source links, version history
- `pricing-guardrails.md`: rate card, discount ceilings, sign-off thresholds

## Pricing
- Workspace subscription per firm (base tier)
- Metered calls (1 credit per screen/report, 2 per full workpaper)
- Partner sign-off tier (includes human review before release)

## Evals
Record five real completed engagements. Each eval case is {input, expected tool output, pass bar}. Measure task completion rate per tool.

## Outbound
See docs/outbound/accounting-rd-tax-fractional-cfo.md.
