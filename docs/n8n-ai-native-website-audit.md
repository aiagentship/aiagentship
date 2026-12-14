# n8n workflow - AI-Native Website Audit report

**Status: built and published** as `AI-Native Website Audit Report`
(workflow `LTbjdBlq4i4gTyVa`, https://n8n.aiagentshiphq.space/workflow/LTbjdBlq4i4gTyVa).

The AI-Ready Site Audit (`/audits/ai-ready-site`) crawls the visitor's site, shows an instant
score, and posts the scored result to the dedicated n8n webhook. The workflow turns that payload
into the AI-Native Website Report PDF and emails it.

## Wiring

- Production webhook: `https://n8n.aiagentshiphq.space/webhook/website-audit`
- Website env: `N8N_WEBSITE_WEBHOOK_URL=https://n8n.aiagentshiphq.space/webhook/website-audit`
  (set in `.env.local`, and in Vercel for Production + Preview)
- The payload is sent server-side; the URL never reaches the browser.

## What the workflow does

1. **Website Audit Webhook** - POST, responds `{"ok":true,"status":"accepted"}` immediately.
2. **Validate Intake** - normalizes the body, requires a valid email and website URL, drops invalid items.
3. **Build Report Model** - score, band, categories, findings, fixes, infrastructure fingerprint, booking URL, file name.
4. **Render Report HTML** - 8-page A4 report: cover, executive summary, scorecard, infrastructure fingerprint, findings, priority fixes, "what is an AI-native website", upgrade path, closing CTA.
5. **Create index.html** -> **Gotenberg PDF** (Documenso's Gotenberg instance) -> **Encode PDF Base64**.
6. **Build Email Payload** -> **Send Report Email** (Plunk, credential "Plunk API (Rajiv B)", from chat@aiagentship.com).
7. **Alert Team** (Telegram).

Verified with a live test execution (n8n execution #188, success).

## Payload contract (what the webhook receives)

```json
{
  "audit_type": "ai-ready-site",
  "source_page": "/audits/ai-ready-site",
  "submitted_at": "2026-12-13T08:00:00.000Z",
  "company_name": "Acme LLP",
  "website_url": "https://acme.com",
  "email": "partner@acme.com",
  "score": 72,
  "categories": { "discovery": 80, "data-quality": 70, "actionability": 55 },
  "pages_crawled": 12,
  "checks": { "passed": 14, "warnings": 6, "failed": 3 },
  "top_fixes": [{ "priority": 1, "title": "...", "detail": "..." }],
  "findings": [
    { "id": "...", "title": "...", "status": "fail", "explanation": "...", "businessImpact": "...", "fix": "..." }
  ],
  "report_id": "acme.com-abc123",
  "share_url": "/audit/acme.com"
}
```

## Prompt to build the workflow

Paste into an n8n AI workflow builder (or hand to an agent that has n8n MCP):

> Build an n8n workflow called "AI-Native Website Audit Report".
>
> **1. Webhook trigger**
> - Method POST, path `website-audit`, response mode "Respond immediately" with `{ "ok": true }`.
> - Expected JSON: `audit_type` (must equal `ai-ready-site`), `email`, `website_url`,
>   `company_name`, `score`, `categories`, `checks`, `findings[]`, `top_fixes[]`, `pages_crawled`,
>   `report_id`, `share_url`.
>
> **2. Validate (IF node)**
> - Continue only if `audit_type` is `ai-ready-site` and `email` matches a basic email pattern.
>   Otherwise stop (NoOp).
>
> **3. Compose the report (AI Agent node)**
> - Input: the full payload.
> - Write a 5-8 page report in Markdown with exactly these sections:
>   1. Cover: "AI-Native Website Report - {{website_url}}" plus the score /100 and date.
>   2. Executive summary: 3-5 sentences, the overall score, the one thing to fix first.
>   3. Scorecard table: overall + discovery / data quality / actionability, with a band
>      (Strong 80+, Solid 60-79, At risk below 60).
>   4. What agents see: one short paragraph per failed or warning check, using its title,
>      explanation and business impact from `findings`. Do not invent checks that are not in the payload.
>   5. Priority fix list: the `top_fixes` in order, each with why it matters and what to do.
>   6. AI-native upgrade path: three steps - fix the technical basics, add structured agent
>      discovery (llms.txt, agents.txt/agents.json), add WebMCP actions for the main conversion path.
>   7. Next step: book the AI-Ready Site call at {{booking_url}}.
> - Rules: never invent statistics, scores or checks; quote only payload values; keep a professional,
>   plain-English tone; no em dashes.
>
> **4. Render HTML**
> - Code node: convert the Markdown to styled HTML (inline CSS, printable A4, brand colors
>   #0D4A36 and #F5F3EE, a simple header and footer with the website URL and page numbers).
>
> **5. PDF**
> - HTTP Request node to the Gotenberg service on the VPS:
>   `POST http://<gotenberg-host>:3000/forms/chromium/convert/html`
>   with the HTML as a multipart file field `files` named `index.html`.
> - Keep the PDF under 8 MB.
>
> **6. Email**
> - Send to `{{email}}` with subject "Your AI-Native Website Report - {{score}}/100".
> - Body: a 3-line summary plus the PDF attached.
> - Use the existing email credential on this n8n instance.
>
> **7. Notify + persist**
> - Post a Slack/Telegram message to the team channel: new website audit lead, company,
>   score, email.
> - Append a row to the Postgres table `website_audit_leads` (email, website_url, company_name,
>   score, report_id, submitted_at) with upsert on `report_id`.
>
> **8. Error handling**
> - On any failure: send an error notification with the payload and the error message;
>   never retry the email blindly (avoid duplicate sends).

## Test after building

```bash
curl -X POST https://n8n.aiagentshiphq.space/webhook/website-audit \
  -H "Content-Type: application/json" \
  -d '{"audit_type":"ai-ready-site","email":"you@example.com","website_url":"https://aiagentship.com","company_name":"AI Agentship","score":72,"categories":{"discovery":80,"data-quality":70,"actionability":55},"pages_crawled":12,"checks":{"passed":14,"warnings":6,"failed":3},"top_fixes":[{"priority":1,"title":"Add llms.txt","detail":"Agents cannot find a curated map of your content."}],"findings":[{"id":"llms-txt","title":"llms.txt","status":"fail","explanation":"No llms.txt found.","businessImpact":"Agents have to guess what matters.","fix":"Publish /llms.txt."}],"report_id":"test-1","share_url":"/audit/example.com"}'
```

Expected: `{"ok":true}` immediately, then the report arrives by email.
