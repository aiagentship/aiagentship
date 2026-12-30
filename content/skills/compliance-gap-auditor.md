---
title: Compliance Gap Auditor
category: Regulatory & Compliance
target_buyer: Regulatory consultancies, compliance officers, boutique advisory firms
monetization_model: Workspace subscription + per-filing metered calls
summary: Map a firm's obligations to its evidence, score each control, and produce a prioritized remediation plan with owners and dates.
---

# Compliance Gap Auditor

## What this skill does
Takes an obligation set (a regulation, framework, or client policy) and a firm's evidence, then produces a gap register: obligation, control, evidence status, gap severity, owner, and remediation date.

## When to use it
- A client faces an audit, certification, or regulator request.
- Annual compliance refresh.
- After a policy or system change.

## Method
1. **List obligations.** Each requirement as one row with its source citation (section, article).
2. **Map controls.** For each obligation: which policy, process, system, or person implements it.
3. **Check evidence.** For each control: document in place / partially / missing. Record where the evidence lives and its date.
4. **Score the gap.** Severity = regulator impact × likelihood of failure. Critical / High / Medium / Low.
5. **Assign owners and dates.** One owner per gap, a remediation action, and a target date.
6. **Prioritize.** Critical gaps first, then those with a scheduled audit.

## Gap register template
```
Framework: <name> | Scope: <entity> | Date: <date>
Obligation: 4.2 Access reviews (quarterly)
  Control: IT access review via Jira
  Evidence: last review 2025-06 (partial) - missing Q3, Q4
  Severity: High | Owner: IT lead | Fix by: <date>
Summary: 2 Critical, 5 High, 9 Medium. Next audit: <date>.
```

## Guardrails
- Cite the exact obligation source for every row.
- Missing evidence is reported as missing, never assumed.
- Do not certify compliance; a human reviewer signs any attestation.
- Regulator-facing outputs route through partner approval before release.
