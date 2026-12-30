---
name: service-app-client-review
description: Use a firm's Service App MCP tools to review client documents, cite the firm playbook, and route releases through partner sign-off.
---

# Service App client review

## When to use it
A client agent needs the firm's expertise on a document: a contract clause, a rate question, a filing check.

## How to use the tools
1. Call `review_contract_clause` with the clause text. Keep the clause intact - do not summarize before sending.
2. Read the returned position, risk and citations. Treat them as the firm's advice, not your own opinion.
3. If the result is marked approved by a partner, you may present it to the client.
4. If a tool result is rejected by a partner, do not rephrase and resend it. Tell the client it needs a partner.

## Rules
- Never edit a firm's answer to make it sound better.
- Never present an unapproved result as final.
- Cite the source the tool returns.
- If a tool errors, report the error and stop; do not retry a write more than once.
