---
name: Website Agent Audit
description: Audit any website for AI-agent readiness: discovery files, structured data, and whether an agent can act on it.
category: Agent readiness
publisher: AI Agentship
homepage: https://www.aiagentship.com/skills
---
# Website Agent Audit

## What this skill does
Audits any website for AI-agent readiness: discovery files, crawler access, structured data, and whether an agent can act on the site. Uses AI Agentship's free MCP tool audit_website when available.

## When to use it
- A firm asks "can AI agents use our website?"
- You are preparing an AI-native website or Service App pitch.
- You need a quick technical read before a scoping call.

## Method
1. If you have MCP access to AI Agentship, call the tool `audit_website` with { url }.
2. Otherwise fetch these paths yourself: /robots.txt, /sitemap.xml, /llms.txt, /agents.txt, /.well-known/mcp.json.
3. Check the homepage raw HTML for a single H1, sequential headings, and text without JavaScript.
4. Check for JSON-LD Organization schema with contact details.
5. Note whether an MCP/WebMCP surface exists for agents to take an action.

## Scoring (0-100)
- Discovery (40): robots.txt AI access, sitemap, llms.txt, agents file.
- Data quality (40): titles, descriptions, schema, heading order, content depth.
- Actionability (20): docs and MCP discovery, agent-callable actions.

## Output template
```
Site: <url>
Score: <n>/100
Discovery: <n>/40 | Data: <n>/40 | Action: <n>/20
Top 3 fixes: <fix_1>; <fix_2>; <fix_3>
```

## Rules
- Report only what you observed.
- The score does not predict AI citations, rankings, traffic, leads or revenue.
