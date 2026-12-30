---
title: Contract Redline Guard
category: Legal
target_buyer: Legal practices, in-house counsel, contract managers, agencies
monetization_model: Metered agent calls, partner sign-off tier for opinion letters
summary: Review a contract clause by clause against a firm playbook, flag deviations with risk levels, and draft redlines with cited precedent.
---

# Contract Redline Guard

## What this skill does
Reads a contract, compares each clause to the firm's standard positions, and returns a redline memo: clause, position (acceptable / push back / escalate), risk, suggested language, and the precedent behind it.

## When to use it
- A client sends an MSA, NDA, SOW, or vendor agreement for review.
- You need a fast first pass before a lawyer spends time.
- A client's agent asks "is this clause okay?"

## Method
1. **Segment the contract** into clauses with their section numbers.
2. **Classify each clause**: indemnity, limitation of liability, termination, governing law, IP, payment, confidentiality, data protection, non-compete.
3. **Compare to playbook positions** (from the firm's Company Brain). For each clause record: current language, standard position, deviation.
4. **Score risk**:
   - High: unlimited/one-sided indemnity, uncapped liability, unilateral termination, IP assignment.
   - Medium: non-standard payment terms, broad confidentiality, auto-renewal gaps.
   - Low: formatting, notice periods, boilerplate.
5. **Draft redlines** with fallback positions (preferred / acceptable / walk-away).
6. **Cite the precedent** for every position: a prior negotiated contract or the firm playbook file.

## Output template
```
Contract: <name> | Type: <MSA> | Parties: <a> / <b>
Clause 7.2 Indemnity - PUSH BACK (high)
  Now: "Client shall indemnify Provider for all losses..."
  Standard: mutual indemnity, capped at fees paid
  Redline: "Each party shall indemnify the other..."
  Precedent: <firm playbook / prior deal>
Summary: 3 push-back, 5 acceptable, 1 escalate to partner.
```

## Guardrails
- This is attorney-work-product support, not legal advice.
- Every redline cites the playbook or a prior accredited precedent.
- High-risk clauses always route to a lawyer for sign-off before the client sees them.
- Never paraphrase away a risk; quote the actual clause text.
