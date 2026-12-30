---
title: Partner Approval Router
category: Operations
target_buyer: Professional services firms, B2B expert operators, fractional leaders
monetization_model: Workspace subscription; sign-off tier priced per seat
summary: Route agent-produced work to the right partner for sign-off, with a one-click Approve / Edit / Reject card, a reason, and a learning loop.
---

# Partner Approval Router

## What this skill does
Sits between an Agent Job and a human partner. It decides who must approve an output, formats the approval card, records the decision, and turns every edit or rejection into training data.

## When to use it
- Any output that leaves the firm: a client email, a filing, an invoice, a legal opinion.
- You want a sign-off gate without slowing routine work.

## Method
1. **Classify the output.** Type (email, document, filing, invoice, opinion), risk (high / medium / low), and client.
2. **Pick the approver.** From the firm's matrix: by matter, practice area, risk, and availability. One named owner, never a queue.
3. **Build the card:**
   - What the agent produced (short summary)
   - The evidence and citations
   - The numbers, verified
   - The proposed action and its blast radius
4. **Ask one question:** Approve / Edit / Reject. Edits capture the corrected text and a short reason.
5. **Record the decision.** Store the card, the decision, the reason, and the time in the task ledger.
6. **Feed the loop.** Every edit or rejection updates SKILL.md and the golden eval set.

## Card template
```
[ Agent Job ] Scope-Guard Associate
[ Output ] Change order for Acme (Clause 4.2)
[ Evidence ] SOW Clause 4.2; email thread #442
[ Numbers ] $4,800 additional fee, verified
[ Action ] Send to client
( Approve ) ( Edit ) ( Reject )
```

## Guardrails
- An agent never approves its own output.
- No approval, no release - especially external sends and financial actions.
- Rejections always carry a reason so the loop can learn.
- Escalate when no approver is available within the SLA.
