// Agent recipes: Sales, Marketing, Support, Operations.
// Content rules apply: no em dashes, typographic apostrophes in prose,
// no invented statistics, time-to-value is an estimate, never a promise.

import type { CookbookRecipe } from './types.ts'

export const RECIPES_1: CookbookRecipe[] = [
  {
    id: 'r-sales-outbound',
    slug: 'b2b-outbound-research-first-touch',
    title: 'B2B outbound research + first touch',
    department: 'Sales',
    industry: 'B2B SaaS',
    bottleneck: 'B2B outbound',
    summary:
      'Research a target account from live signals and draft a personalized first-touch email that a rep reviews and sends. The agent stops and says so when there is no credible angle.',
    stack: ['HubSpot', 'MCP', 'Claude API', 'n8n'],
    trigger: 'An account is added to the outreach list, or a rep asks for a first touch on a named company.',
    tools: ['HubSpot API (accounts, people, draft activities)', 'MCP server for live news and search', 'Claude API for synthesis and drafting'],
    timeToValue: 'About 2 days',
    difficulty: 'weekend',
    steps: [
      { agent: 'Researcher', action: 'Pull firmographics, role scope and up to two live signals, each with a source URL.', handoff: 'Hands a sourced research note to the Writer.' },
      { agent: 'Writer', action: 'Draft the first touch: one signal, one problem you solve, one proof point, one low-friction ask, under 120 words.', handoff: 'Hands the draft to the Reviewer.' },
      { agent: 'Reviewer', action: 'Score the draft for specificity and length. Reject anything generic enough to fit any account.', handoff: 'Passes the approved draft, or returns it with the reason.' },
      { agent: 'CRM writer', action: 'Save the email as a draft activity on the account, with the research note attached.', handoff: 'Rep opens the draft, edits and sends manually.' },
    ],
    skill: `---
name: b2b-outbound-research
description: Research a target account and draft a personalized first-touch email from live signals. Use when a rep asks to prepare outreach to a named company.
---

# B2B Outbound Research + First Touch

## When to use
- A rep names a target account and wants a first-touch draft today.
- A list of accounts lands in the CRM and needs research before any send.
- An old account has gone quiet and needs a fresh angle.

## Inputs
- Company name and domain (required).
- Prospect name and role (required for the personal touch).
- Product one-liner and the proof point you lead with (required).
- Optional: prior touch history from the CRM.

## Process
1. Pull firmographics: size, industry, funding, recent hires, recent news.
2. Pull the prospec’ role scope from their public profile.
3. Pick at most two relevant signals. Prefer a trigger event (a hiring spree, a launch, a funding round) over generic praise.
4. Draft the first touch: one signal, one problem you solve, one proof point, one low-friction ask. Under 120 words.
5. Score the draft: specific enough that it could only fit this account, short, exactly one ask.
6. Push the draft to the CRM as a draft activity for rep review. Never send.

## Outputs
- CRM draft activity: subject line, body, the signal used, a confidence rating.
- Research note listing every claim with its source URL.

## Tools and integrations
- HubSpot: read account and person records, write draft activities.
- MCP search server: fetch live signals with source URLs.
- Claude API: synthesis and drafting.

## Guardrails
- Never send email. Drafts only, human review required.
- Never state a fact without a source URL in the research note.
- Never invent personal details, mutual connections, or trigger events.
- When no real signal exists, return "no credible angle" with what was checked instead of forcing one.

## Examples
- "Prepare a first touch for Acme Corp, Jane Doe, VP Ops." -> draft plus research note.
- "Check Beta Ltd for an angle." -> honest negative result listing what was searched.`,
    workflow: `{
  "name": "B2B outbound research + first touch",
  "version": 1,
  "trigger": { "type": "crm_event", "event": "account_added_to_outreach_list" },
  "steps": [
    { "id": "research", "agent": "Researcher", "uses": ["HubSpot API", "MCP search"], "action": "Pull firmographics, role scope and up to two live signals with source URLs." },
    { "id": "draft", "agent": "Writer", "uses": ["Claude API"], "needs": ["research"], "action": "Draft the first touch: one signal, one problem, one proof point, one ask, under 120 words." },
    { "id": "score", "agent": "Reviewer", "uses": ["Claude API"], "needs": ["draft"], "action": "Reject generic drafts; require account-specific detail and a single ask." },
    { "id": "push", "agent": "CRM writer", "uses": ["HubSpot API"], "needs": ["score"], "action": "Save as a draft activity with the research note. Never send." }
  ],
  "guardrails": ["drafts only, never send", "every claim carries a source URL", "return no credible angle rather than forcing one"],
  "failure_modes": ["signal feed unavailable -> fall back to firmographics only and mark low confidence", "no signals found -> negative result, no email drafted"]
}`,
    blueprint: {
      architecture:
        'A nightly n8n schedule pulls accounts flagged for outreach and queues one run per account. The Researcher step calls HubSpot for firmographics and an MCP search tool for live news, writing a research note with source URLs to Postgres. The Writer and Reviewer steps call the Claude API in one request each, with the research note as context. Approved drafts are written back to HubSpot as draft activities. Every run stores its inputs, signals used and draft so a rep can audit what the agent saw.',
      guardrails: [
        'Send is never automated: the pipeline can only create draft activities in the CRM.',
        'Every factual claim in the draft must trace to a source URL captured in the research step.',
        'Two signals maximum per email, so research stays cheap and the copy stays human.',
      ],
      metrics: [
        'Share of drafts that reps edit before sending (high editing means the Reviewer bar is wrong).',
        'Share of runs that return "no credible angle" (a healthy rate, not a failure).',
        'Replies per sent draft, compared with hand-written control emails.',
      ],
      failureModes: [
        'Search or news API times out: run with firmographics only, mark the draft low confidence, and never fabricate a signal.',
        'Stale CRM data: if the account record has no domain or industry, skip the run and flag the record for cleanup.',
        'Reviewer and Writer disagree repeatedly on the same account: stop, surface both versions to the rep instead of looping.',
      ],
    },
  },
  {
    id: 'r-sales-lead-triage',
    slug: 'inbound-lead-triage-routing',
    title: 'Inbound lead triage and routing',
    department: 'Sales',
    industry: 'General',
    bottleneck: 'Lead response time',
    summary:
      'Score every inbound form fill against your ideal customer profile, enrich what is missing, and route it to the right rep in Slack with a suggested opening line. Reps get context instead of a raw notification.',
    stack: ['HubSpot', 'Slack', 'Claude API', 'n8n'],
    trigger: 'A form is submitted on the website, a demo is requested, or a pricing page visit converts.',
    tools: ['HubSpot API (form submissions, companies)', 'Slack API (routing channels, DMs)', 'Claude API for scoring rationale'],
    timeToValue: 'About 1 day',
    difficulty: 'quick-win',
    steps: [
      { agent: 'Enricher', action: 'Fill in company size, industry and role seniority from the domain and email.', handoff: 'Hands the enriched lead to the Scorer.' },
      { agent: 'Scorer', action: 'Score against your ICP with a written rationale, not just a number.', handoff: 'Hands score, tier and rationale to the Router.' },
      { agent: 'Router', action: 'Assign by tier and territory: hot leads to the owner rep in DM, warm to the queue, poor fit to nurture.', handoff: 'Posts to Slack with the rationale and a suggested opener.' },
      { agent: 'Scribe', action: 'Write the score and rationale back to the CRM record.', handoff: 'Rep picks up the lead from Slack with full context.' },
    ],
    skill: `---
name: inbound-lead-triage
description: Score, enrich and route inbound leads with a written rationale and a suggested opener. Use when a form fill or demo request arrives.
---

# Inbound Lead Triage and Routing

## When to use
- A demo request or contact form lands.
- A pricing-page visitor starts a chat or fills a form.
- Lead volume makes manual first-look triage slow.

## Inputs
- The submission payload: name, email, company, message (required).
- Your ICP definition: industries, company sizes, seniority, disqualifiers (required once, stored as config).
- Round-robin rules: territories, owners, after-hours coverage (required).

## Process
1. Enrich from the domain: size, industry, likely seniority of the sender.
2. Score against the ICP from 0 to 100 with a written rationale citing each match and miss.
3. Tier it: 70+ hot, 40 to 69 warm, below 40 poor fit.
4. Route: hot to the owning rep by territory, warm to the shared queue, poor fit to nurture with a reason.
5. Post to Slack: tier, rationale, company snapshot, one suggested opening line tied to their message.
6. Write score, tier and rationale back to the CRM record.

## Outputs
- Slack message to the right channel or DM within a minute of submission.
- CRM fields: score, tier, rationale, routed owner.

## Tools and integrations
- HubSpot: read submissions, write scoring fields.
- Slack: routing channels and rep DMs.
- Claude API: enrichment summary, scoring rationale, opening line.

## Guardrails
- Never email the lead automatically. Routing only.
- Never guess enrichment: mark unknown fields unknown rather than inferring them.
- Always show the rationale next to the score, so a rep can disagree.

## Examples
- Demo request from a 200-person logistics firm -> hot, DM to territory owner with opener.
- Personal gmail address with no company -> poor fit, nurture queue with reason.`,
    workflow: `{
  "name": "Inbound lead triage and routing",
  "version": 1,
  "trigger": { "type": "webhook", "event": "form_submitted" },
  "steps": [
    { "id": "enrich", "agent": "Enricher", "uses": ["HubSpot API"], "action": "Fill company size, industry and seniority from domain and email; mark unknowns as unknown." },
    { "id": "score", "agent": "Scorer", "uses": ["Claude API"], "needs": ["enrich"], "action": "Score 0-100 against the stored ICP with a written rationale." },
    { "id": "route", "agent": "Router", "uses": ["Slack API"], "needs": ["score"], "action": "Hot to owner DM, warm to shared queue, poor fit to nurture." },
    { "id": "record", "agent": "Scribe", "uses": ["HubSpot API"], "needs": ["route"], "action": "Write score, tier, rationale and owner back to the CRM record." }
  ],
  "guardrails": ["never email the lead automatically", "unknown enrichment stays unknown", "rationale always travels with the score"],
  "failure_modes": ["enrichment API down -> route on submission data alone and mark low confidence", "no territory match -> post to the shared queue, never drop the lead"]
}`,
    blueprint: {
      architecture:
        'The form webhook hits an n8n workflow that runs enrichment against your company data source, then one Claude API call that returns score, tier, rationale and opener as structured JSON. Routing is pure code: a territory table maps accounts to owners, and Slack block messages carry the rationale. Everything is written back to HubSpot so the CRM stays the source of truth. The whole path runs in well under a minute, which is the point: speed to first look beats a perfect score.',
      guardrails: [
        'No automatic outbound to the lead at any stage; the agent only routes internally.',
        'Enrichment gaps are shown as unknown rather than filled with plausible guesses.',
        'Every Slack message carries the rationale, so reps can override the score out loud.',
      ],
      metrics: [
        'Median minutes from submission to Slack notification.',
        'Rep override rate on scores (a high rate means the ICP config needs work).',
        'Share of hot-tier leads that get a human reply within the hour.',
      ],
      failureModes: [
        'Slack API down: queue messages and retry; the CRM write still happens immediately.',
        'Ambiguous territory: default to the shared queue with an explicit "unassigned" tag rather than guessing an owner.',
        'Spam or job applications: the disqualifier list catches most, and anything suspicious goes to nurture, never to a rep DM.',
      ],
    },
  },
  {
    id: 'r-marketing-webinar-repurpose',
    slug: 'webinar-to-content-engine',
    title: 'Webinar to content engine',
    department: 'Marketing',
    industry: 'B2B SaaS',
    bottleneck: 'Content throughput',
    summary:
      'Turn one recorded webinar into a week of assets: a recap post, quote cards, an email, three short clips written as scripts, and a blog draft, all from one transcript with the speaker’s voice preserved.',
    stack: ['n8n', 'Claude API', 'Gmail'],
    trigger: 'A webinar ends and the recording (or transcript) is uploaded.',
    tools: ['Transcription service or existing transcript', 'Claude API for rewriting', 'Gmail or your ESP for the email draft'],
    timeToValue: 'About 2 days',
    difficulty: 'weekend',
    steps: [
      { agent: 'Transcriber', action: 'Produce a clean transcript with speaker labels and timestamps.', handoff: 'Hands the segmented transcript to the Extractor.' },
      { agent: 'Extractor', action: 'Pull the strongest claims, stories, objections and exact quotes with timestamps.', handoff: 'Hands a sourced highlights sheet to the Writers.' },
      { agent: 'Writers', action: 'Draft each asset from the highlights: recap, email, clip scripts, blog outline. One call per asset.', handoff: 'Hands the asset pack to the Editor.' },
      { agent: 'Editor', action: 'Check every quote against the transcript timestamps and cut claims not actually said on air.', handoff: 'Delivers a review folder to marketing; nothing publishes automatically.' },
    ],
    skill: `---
name: webinar-content-repurposer
description: Turn one webinar recording into a pack of draft assets with quotes verified against the transcript. Use after any recorded session.
---

# Webinar to Content Engine

## When to use
- A webinar, podcast or demo recording lands in your drive.
- A customer interview has been recorded and needs to become follow-up content.

## Inputs
- Recording link or transcript (required).
- Speaker names and titles (required for correct attribution).
- Brand voice notes: two or three sample posts (recommended).
- Channels you publish to (determines which assets to draft).

## Process
1. Transcribe with speaker labels and timestamps. If a transcript exists, verify it is complete.
2. Extract highlights: the three strongest claims, two stories, one objection handled well, and exact quotes with timestamps.
3. Draft one asset per channel from the highlights only: recap post, email to the list, three short-form clip scripts, blog draft.
4. Verify every quote against the transcript timestamp. Paraphrases must not sit inside quotation marks.
5. Assemble a review folder: one file per asset, plus the highlights sheet as the source of truth.

## Outputs
- Asset pack: recap, email, clip scripts, blog draft.
- Highlights sheet with timestamps for every quote.

## Tools and integrations
- Transcription service or existing transcript file.
- Claude API: extraction and drafting, one call per asset.
- Gmail or your ESP: saves the email as a draft, never sends.

## Guardrails
- Nothing publishes automatically. Drafts only.
- No quote without a transcript timestamp behind it.
- Do not invent statistics, audience reactions or claims the speaker did not make.

## Examples
- "Repurpose the Q4 customer webinar." -> asset pack plus highlights sheet.
- "Only clips and the email." -> subset generated, same verification.`,
    workflow: `{
  "name": "Webinar to content engine",
  "version": 1,
  "trigger": { "type": "file_event", "event": "recording_uploaded" },
  "steps": [
    { "id": "transcribe", "agent": "Transcriber", "uses": ["Transcription API"], "action": "Produce a transcript with speaker labels and timestamps." },
    { "id": "extract", "agent": "Extractor", "uses": ["Claude API"], "needs": ["transcribe"], "action": "Pull claims, stories, objections and exact quotes with timestamps." },
    { "id": "draft", "agent": "Writers", "uses": ["Claude API"], "needs": ["extract"], "action": "One draft per asset: recap, email, clip scripts, blog." },
    { "id": "verify", "agent": "Editor", "uses": ["Claude API"], "needs": ["draft"], "action": "Check every quote against transcript timestamps; cut unsourced claims." },
    { "id": "deliver", "agent": "Publisher", "uses": ["Gmail"], "needs": ["verify"], "action": "Save the email as a draft and drop the pack in the review folder. Never publish." }
  ],
  "guardrails": ["drafts only, never publish", "no quote without a timestamp", "no invented statistics or audience reactions"],
  "failure_modes": ["transcript missing speakers -> flag for manual labels before drafting", "audio quality poor -> deliver transcript-only and skip quote-heavy assets"]
}`,
    blueprint: {
      architecture:
        'An n8n workflow watches the recording folder. When a file lands it calls a transcription API, stores the transcript in Postgres with timestamps, then runs one Claude API call per asset type against a shared highlights sheet. Quotes carry timestamps in the highlights data, and the Editor step is a second model call that diffs quotes against the transcript text before anything reaches the review folder. The email asset is written as a draft in your ESP, never sent.',
      guardrails: [
        'Publishing is out of scope: every output lands in a review folder or as an ESP draft.',
        'Quotation marks are only allowed around text that appears verbatim at the cited timestamp.',
        'The highlights sheet is the single source of truth; assets cannot introduce new facts.',
      ],
      metrics: [
        'Share of drafted assets that survive editorial review unchanged (too low means extraction needs tuning).',
        'Time from recording upload to asset pack ready for review.',
        'Which asset types actually get published (retire the ones nobody uses).',
      ],
      failureModes: [
        'Transcript quality is poor: detect low confidence segments and stop before quote extraction rather than publishing mangled quotes.',
        'Speaker labels missing: ask for a name list once, store it, and default to "Speaker 1" style labels rather than guessing identities.',
        'Long recordings blow the context window: chunk by timestamp segments and extract per chunk, then merge the highlights.',
      ],
    },
  },
  {
    id: 'r-marketing-seo-briefs',
    slug: 'seo-content-briefs-serp-research',
    title: 'SEO content briefs from live SERP research',
    department: 'Marketing',
    industry: 'Agencies',
    bottleneck: 'Brief creation',
    summary:
      'Research the live search results for a target query and produce a content brief a writer can execute: angle, outline, questions to answer, sources to cite, and what every current result misses.',
    stack: ['MCP', 'Claude API', 'n8n'],
    trigger: 'A keyword is approved in the content calendar, or a writer requests a brief.',
    tools: ['MCP server or API for live search results', 'Claude API for synthesis', 'Your doc tool for the output'],
    timeToValue: 'About 1 day',
    difficulty: 'quick-win',
    steps: [
      { agent: 'Researcher', action: 'Fetch the top results for the query and extract each one’s angle, structure and headings.', handoff: 'Hands the SERP breakdown to the Analyst.' },
      { agent: 'Analyst', action: 'Find the gap: questions none of the results answer well, outdated claims, missing audience segments.', handoff: 'Hands the gap analysis to the Brief writer.' },
      { agent: 'Brief writer', action: 'Produce the outline, target questions, sources to cite and a differentiated angle.', handoff: 'Hands the brief to the writer as a doc.' },
      { agent: 'Checker', action: 'Verify every source URL resolves and no claim in the brief is unsourced.', handoff: 'Delivers the final brief; nothing publishes.' },
    ],
    skill: `---
name: seo-content-brief
description: Build a writer-ready content brief from live search results, including the gap analysis. Use when a keyword is approved for production.
---

# SEO Content Brief from Live SERP Research

## When to use
- A keyword has been approved and a writer needs a brief.
- An existing brief is stale and the results page has changed.

## Inputs
- Target query (required).
- Target reader and desired action (required).
- Your produc’ angle on the topic (required, so the brief can position against it).

## Process
1. Fetch the top 10 organic results for the query. Record title, angle, heading structure and approximate depth.
2. Cluster the results by intent: informational, comparison, transactional. Name the dominant intent.
3. Find the gap: questions unanswered, audience segments ignored, claims that look outdated.
4. Write the brief: differentiated angle, H2/H3 outline, questions to answer, sources to cite, internal links to include.
5. Verify each cited source URL resolves before delivering.

## Outputs
- A brief doc: angle, outline, target questions, source list, internal links.
- A one-paragraph summary of what the current results get wrong.

## Tools and integrations
- MCP search server: live result fetch and page reading.
- Claude API: clustering, gap analysis, outline drafting.

## Guardrails
- Cite only sources you actually fetched in this run.
- Do not promise rankings or traffic figures. The brief informs writing; it does not predict outcomes.
- Follow the dominant intent: do not brief a comparison article for an informational query.

## Examples
- "Brief for 'how to choose an agent framework'." -> full brief with gap summary.
- "Refresh the brief for our old post on MCP." -> updated outline plus what changed in the results.`,
    workflow: `{
  "name": "SEO content brief from live SERP research",
  "version": 1,
  "trigger": { "type": "calendar_event", "event": "keyword_approved" },
  "steps": [
    { "id": "fetch", "agent": "Researcher", "uses": ["MCP search"], "action": "Fetch top 10 results: title, angle, heading structure." },
    { "id": "cluster", "agent": "Analyst", "uses": ["Claude API"], "needs": ["fetch"], "action": "Cluster by intent, name the dominant intent, extract unanswered questions." },
    { "id": "brief", "agent": "Brief writer", "uses": ["Claude API"], "needs": ["cluster"], "action": "Write angle, outline, target questions, sources and internal links." },
    { "id": "verify", "agent": "Checker", "uses": ["MCP search"], "needs": ["brief"], "action": "Confirm every cited URL resolves; drop dead sources." }
  ],
  "guardrails": ["cite only sources fetched in this run", "no ranking or traffic promises", "match the dominant intent"],
  "failure_modes": ["search API unavailable -> retry with backoff, then stop; never brief from memory alone", "results split across intents -> brief the majority intent and note the split for the editor"]
}`,
    blueprint: {
      architecture:
        'Triggered from the content calendar (a webhook from your project tool), the workflow fetches live results through an MCP search tool, stores them as JSON, and runs two Claude API calls: one to cluster intent and extract gaps, one to write the brief. A verification pass re-fetches every URL the brief cites. Output lands as a doc in your writer’s queue with the SERP snapshot attached so the writer can see what the agent saw.',
      guardrails: [
        'The brief may only cite sources fetched during the run, stored with their retrieval date.',
        'No traffic, ranking or revenue predictions anywhere in the output.',
        'The dominant intent decides the format; the brief states the intent explicitly at the top.',
      ],
      metrics: [
        'Share of briefs accepted by writers without rework.',
        'Dead-source rate caught by verification (should be near zero after filtering).',
        'Time from keyword approval to brief in the writer’s queue.',
      ],
      failureModes: [
        'Search results are personalized or thin: request non-personalized results and widen to 20 fetches if the top 10 collapse into one domain.',
        'Query ambiguity: if intent clustering splits roughly evenly, stop and ask the editor which intent to target rather than guessing.',
        'Source disappears between fetch and verify: drop it and note the gap, never substitute a similar-sounding source.',
      ],
    },
  },
  {
    id: 'r-support-ticket-triage',
    slug: 'tier-1-ticket-triage-draft-replies',
    title: 'Tier 1 ticket triage with draft replies',
    department: 'Support',
    industry: 'B2B SaaS',
    bottleneck: 'Ticket backlog',
    summary:
      'Classify every incoming ticket, answer the known ones from your docs with a cited draft reply, and escalate the rest to the right human with a summary. Nothing is sent without an agent or rep approving it.',
    stack: ['Helpdesk API', 'Slack', 'Claude API'],
    trigger: 'A ticket is created in the helpdesk.',
    tools: ['Helpdesk API (tickets, macros, docs)', 'Slack for escalation pings', 'Claude API for classification and drafting'],
    timeToValue: 'About 2 days',
    difficulty: 'weekend',
    steps: [
      { agent: 'Classifier', action: 'Tag intent, sentiment, urgency and product area, and deduplicate against open tickets.', handoff: 'Hands the tagged ticket to the Responder or Escalator.' },
      { agent: 'Responder', action: 'Search the help docs for an exact answer and draft a reply that cites the doc it came from.', handoff: 'Hands the draft with its source doc to the Approver queue.' },
      { agent: 'Escalator', action: 'When no doc match exists or the customer is angry, write a triage summary and ping the right queue in Slack.', handoff: 'Pings the human owner with context instead of a raw ticket.' },
      { agent: 'Scribe', action: 'Record the decision, source doc and outcome on the ticket.', handoff: 'Rep approves, edits or sends from the helpdesk.' },
    ],
    skill: `---
name: tier1-ticket-triage
description: Classify inbound tickets, draft doc-sourced replies for known issues, and escalate the rest with a summary. Use on helpdesk ticket creation.
---

# Tier 1 Ticket Triage with Draft Replies

## When to use
- Ticket volume makes first-look triage slow.
- Known issues are answered repeatedly with slight variations.
- Escalations arrive without context and bounce between queues.

## Inputs
- Ticket payload: subject, body, customer tier, history (required).
- Help docs or knowledge base access (required for drafting).
- Escalation rules: which topics go to which queue (required).

## Process
1. Classify: intent, urgency, sentiment, product area. Check for duplicates among open tickets.
2. If a doc answers it: draft a reply using only that doc, and cite the doc title in the internal note.
3. If no doc matches, or sentiment is strongly negative: write a three-line triage summary and escalate to the mapped queue in Slack.
4. Record the classification, source doc and chosen path on the ticket.
5. Leave the ticket awaiting human approval. Never send.

## Outputs
- Draft reply on the ticket with an internal note naming the source doc.
- Slack escalation with summary, customer tier and suggested owner.

## Tools and integrations
- Helpdesk API: read tickets and docs, write drafts and internal notes.
- Slack: escalation pings by queue.
- Claude API: classification, drafting, summaries.

## Guardrails
- Never send a reply automatically. Approval is mandatory.
- Never draft from model memory: every factual answer must come from a fetched doc, cited by title.
- Never promise refunds, fixes or timelines that are not in the doc or policy.

## Examples
- "How do I reset SSO?" with a matching doc -> cited draft reply, awaiting approval.
- "This has broken three times, cancel everything" -> escalation summary to the retention queue.`,
    workflow: `{
  "name": "Tier 1 ticket triage with draft replies",
  "version": 1,
  "trigger": { "type": "webhook", "event": "ticket_created" },
  "steps": [
    { "id": "classify", "agent": "Classifier", "uses": ["Helpdesk API", "Claude API"], "action": "Tag intent, sentiment, urgency, product area; check open duplicates." },
    { "id": "respond", "agent": "Responder", "uses": ["Helpdesk API", "Claude API"], "needs": ["classify"], "action": "Draft a reply from the matching doc only, citing it in the internal note." },
    { "id": "escalate", "agent": "Escalator", "uses": ["Slack API"], "needs": ["classify"], "action": "No doc match or negative sentiment: triage summary and ping the mapped queue." },
    { "id": "record", "agent": "Scribe", "uses": ["Helpdesk API"], "needs": ["respond", "escalate"], "action": "Write classification, source doc and path onto the ticket." }
  ],
  "guardrails": ["approval required before any send", "every factual answer cites a fetched doc", "no invented refunds, fixes or timelines"],
  "failure_modes": ["doc search returns nothing useful -> escalate, never answer from memory", "duplicate of an open ticket -> link them and draft once, not twice", "helpdesk API down -> hold drafts in queue and retry; do not lose tickets"]
}`,
    blueprint: {
      architecture:
        'A helpdesk webhook starts the workflow. Classification is one Claude API call returning structured tags. Doc matching uses the helpdesk’s own search (or an embedded index of your docs if it lacks one), and the drafting call receives only the retrieved doc text as context, which is what keeps answers grounded. Drafts are written back as helpdesk drafts with an internal note; escalations post Slack blocks with a three-line summary. Approval stays in the helpdesk UI where reps already work.',
      guardrails: [
        'The drafting call never sees unscoped model memory: only retrieved doc text becomes context.',
        'No automatic sends, ever; the pipeline produces drafts and escalations only.',
        'Refund, pricing and timeline statements must appear verbatim in the source doc or the draft omits them.',
      ],
      metrics: [
        'Share of tickets answered from a cited doc (the grounding rate).',
        'Median time from ticket creation to draft ready for approval.',
        'Escalation bounce rate (tickets that change queues twice or more).',
      ],
      failureModes: [
        'Docs are stale: stamp every citation with the doc’s last-updated date and escalate anything older than your freshness threshold.',
        'Angry customers getting slow replies: sentiment detection routes to a human first, skipping the draft queue entirely.',
        'Duplicate storms: dedupe by normalized subject plus customer ID before drafting, so one reply covers the pile.',
      ],
    },
  },
  {
    id: 'r-support-voice-of-customer',
    slug: 'weekly-voice-of-customer-digest',
    title: 'Weekly voice-of-customer digest',
    department: 'Support',
    industry: 'B2B SaaS',
    bottleneck: 'Feedback buried in tickets',
    summary:
      'Cluster a week of tickets, chats and cancellation notes into themes with verbatim quotes, and send one digest your product team actually reads. Trends come with the evidence attached.',
    stack: ['Postgres', 'Slack', 'n8n', 'Claude API'],
    trigger: 'A Monday morning schedule, or a set number of new feedback items.',
    tools: ['Postgres (feedback store)', 'Helpdesk or chat export', 'Claude API for clustering', 'Slack for delivery'],
    timeToValue: 'About 1 day',
    difficulty: 'quick-win',
    steps: [
      { agent: 'Collector', action: 'Pull the week’s tickets, chat transcripts and cancellation reasons into one table.', handoff: 'Hands the raw feedback batch to the Clusterer.' },
      { agent: 'Clusterer', action: 'Group items into themes, count them, and keep two verbatim quotes per theme.', handoff: 'Hands themed clusters with counts and quotes to the Writer.' },
      { agent: 'Writer', action: 'Draft the digest: top three themes, what changed vs last week, notable verbatims.', handoff: 'Hands the digest to the Reviewer.' },
      { agent: 'Reviewer', action: 'Check every count against the source table and every quote against the original text.', handoff: 'Posts the verified digest to the product Slack channel.' },
    ],
    skill: `---
name: voice-of-customer-digest
description: Cluster a week of customer feedback into themes with verified quotes and counts, and draft the digest. Use on a weekly schedule.
---

# Weekly Voice-of-Customer Digest

## When to use
- Feedback lives in tickets, chats and cancellation forms that nobody reads end to end.
- Product wants evidence for what to build next.

## Inputs
- Feedback export or query for the period (required).
- Last wee’ digest, for trend comparison (recommended).
- The Slack channel or doc the digest lands in (required).

## Process
1. Pull all feedback items for the period with source and date.
2. Cluster into themes. A theme needs at least three items to count as a trend.
3. For each theme: count, change vs last week, two verbatim quotes with source links.
4. Draft the digest: top three themes, what is new or growing, one surprising verbatim.
5. Verify every count against the source table and every quote against the original text before delivery.

## Outputs
- Digest posted to Slack (or saved as a doc) with source links on every quote.
- Theme table with counts and week-over-week deltas.

## Tools and integrations
- Postgres: feedback store and count verification.
- Claude API: clustering and drafting.
- Slack: delivery channel.

## Guardrails
- Quotes must be verbatim and linked to their source item.
- Themes under three items are listed as "watch items", not trends.
- No percentages without the underlying counts shown.

## Examples
- "This wee’ digest." -> themed digest with counts and quotes.
- "What changed since last week?" -> delta section pulled from the stored theme table.`,
    workflow: `{
  "name": "Weekly voice-of-customer digest",
  "version": 1,
  "trigger": { "type": "schedule", "cron": "0 8 * * 1" },
  "steps": [
    { "id": "collect", "agent": "Collector", "uses": ["Postgres", "Helpdesk API"], "action": "Pull the perio’ tickets, chats and cancellation reasons." },
    { "id": "cluster", "agent": "Clusterer", "uses": ["Claude API"], "needs": ["collect"], "action": "Group into themes with counts; keep two verbatim quotes per theme." },
    { "id": "draft", "agent": "Writer", "uses": ["Claude API"], "needs": ["cluster"], "action": "Write top themes, week-over-week change, notable verbatims." },
    { "id": "verify", "agent": "Reviewer", "uses": ["Postgres"], "needs": ["draft"], "action": "Recount every number and recheck every quote against source text." },
    { "id": "deliver", "agent": "Publisher", "uses": ["Slack API"], "needs": ["verify"], "action": "Post the verified digest with source links." }
  ],
  "guardrails": ["verbatim quotes with source links", "themes under three items are watch items only", "no percentages without counts"],
  "failure_modes": ["export incomplete for the period -> mark the digest partial with the missing range", "quote mismatch on verification -> drop the quote, keep the count, note the gap"]
}`,
    blueprint: {
      architecture:
        'A weekly schedule triggers an n8n workflow that exports feedback from your helpdesk and chat tools into Postgres. Clustering happens in one Claude API call with item IDs, and the verification step is code, not a model: counts are recomputed in SQL and quotes are substring-checked against the originals. The digest is posted to Slack as blocks with permalinks back to each source item, and the theme table is stored so next week’s run can compute deltas.',
      guardrails: [
        'Verification is deterministic: SQL recounts and substring quote checks, never a second model opinion.',
        'Every quote carries a permalink to the original ticket or chat.',
        'Small samples stay labeled as watch items so nobody builds a roadmap on two tickets.',
      ],
      metrics: [
        'Digest open rate and thread replies in the channel.',
        'Verification catch rate (quotes or counts fixed before delivery).',
        'Themes that later map to shipped work (close the loop in the digest).',
      ],
      failureModes: [
        'Source export fails partway: publish a partial digest clearly marked with the missing range rather than silently skipping a week.',
        'Theme sprawl: cap at seven themes per digest; the rest roll into a watch list with counts.',
        'Model clusters drift week to week: keep a stored theme vocabulary and map new items onto it before inventing new names.',
      ],
    },
  },
  {
    id: 'r-ops-client-onboarding',
    slug: 'client-onboarding-kickoff',
    title: 'Client onboarding kickoff',
    department: 'Operations',
    industry: 'Professional services',
    bottleneck: 'Client onboarding',
    summary:
      'From signed contract to first working session: collect the intake answers, provision the shared spaces, draft the kickoff agenda from the scope, and chase the missing pieces. One owner, one checklist, no dropped balls.',
    stack: ['n8n', 'Gmail', 'Slack', 'Postgres'],
    trigger: 'A deal is marked closed-won, or a contract is signed.',
    tools: ['CRM API (deal record)', 'Gmail for client emails', 'Slack for internal channels', 'Postgres for the checklist state'],
    timeToValue: 'About 3 days',
    difficulty: 'weekend',
    steps: [
      { agent: 'Provisioner', action: 'Create the client folder, shared channel and project space from a template.', handoff: 'Hands the new spaces to the Coordinator.' },
      { agent: 'Coordinator', action: 'Send the intake request with the exact list of inputs needed, tied to the signed scope.', handoff: 'Tracks responses; nudges on day 2 and day 4 if pieces are missing.' },
      { agent: 'Agenda writer', action: 'Draft the kickoff agenda from the scope: goals, milestones, who must attend.', handoff: 'Hands the agenda to the account lead for approval.' },
      { agent: 'Scribe', action: 'Keep the checklist current and post a status line in the internal channel each morning.', handoff: 'Account lead approves the agenda; kickoff gets scheduled.' },
    ],
    skill: `---
name: client-onboarding-kickoff
description: Run onboarding from closed-won to scheduled kickoff: provision spaces, collect intake, draft the agenda, chase gaps. Use when a deal closes.
---

# Client Onboarding Kickoff

## When to use
- A deal is marked closed-won.
- A new signed contract lands without an owner assigned.

## Inputs
- Deal record: client name, contacts, signed scope (required).
- Intake questionnaire template (required, stored once).
- Kickoff template agenda (recommended).

## Process
1. Provision from template: client folder, internal Slack channel, project space.
2. Send the intake request to the client contacts, listing exactly what the signed scope needs (access, assets, stakeholders).
3. Track responses in the checklist. Nudge at day 2 and day 4, then hand to the account lead instead of nudging forever.
4. Draft the kickoff agenda from the signed scope: goals, milestones, decisions needed, required attendees.
5. Post a one-line status in the internal channel each morning until kickoff is scheduled.

## Outputs
- Provisioned spaces, intake thread with the client, draft agenda, living checklist.
- Morning status lines in the internal channel.

## Tools and integrations
- CRM API: read the deal and write back onboarding status.
- Gmail: intake requests and nudges, all as drafts for the account lead to send or auto-sent per your policy.
- Slack: internal channel and status lines.
- Postgres: checklist state and nudge history.

## Guardrails
- The agenda only cites goals and milestones that appear in the signed scope.
- Never ask the client for anything outside the signed scope list.
- Nudges stop after two; escalation to the account lead is automatic.

## Examples
- "Acme signed the $2.5k foundation build." -> spaces provisioned, intake sent, agenda drafted.
- "Client has not answered intake for 5 days." -> handoff to account lead with a gap list, no further nudges.`,
    workflow: `{
  "name": "Client onboarding kickoff",
  "version": 1,
  "trigger": { "type": "crm_event", "event": "deal_closed_won" },
  "steps": [
    { "id": "provision", "agent": "Provisioner", "uses": ["Slack API", "Postgres"], "action": "Create client folder, internal channel and project space from template." },
    { "id": "intake", "agent": "Coordinator", "uses": ["Gmail"], "needs": ["provision"], "action": "Send intake request listing exactly the inputs the signed scope needs." },
    { "id": "nudge", "agent": "Tracker", "uses": ["Gmail", "Postgres"], "needs": ["intake"], "action": "Nudge on day 2 and day 4, then hand to the account lead with a gap list." },
    { "id": "agenda", "agent": "Agenda writer", "uses": ["Claude API"], "needs": ["provision"], "action": "Draft kickoff agenda from the signed scope: goals, milestones, attendees." },
    { "id": "status", "agent": "Scribe", "uses": ["Slack API"], "needs": ["intake", "agenda"], "action": "Post a one-line morning status until kickoff is scheduled." }
  ],
  "guardrails": ["agenda cites only signed scope items", "no out-of-scope client requests", "nudges stop after two, then escalate"],
  "failure_modes": ["missing client contacts -> ask the account lead once, never guess addresses", "scope document unavailable -> hold the agenda, still provision and send intake"]
}`,
    blueprint: {
      architecture:
        'A CRM webhook on closed-won starts an n8n workflow. Provisioning is template-driven code: folders, channel and project space created from a stored template keyed by service tier. Checklist state lives in Postgres with a nudge schedule, so a serverless restart never loses track. The agenda draft is one Claude API call that receives only the signed scope text. Status lines post to the internal Slack channel from the same checklist table, which means the agent’s public state and its private state can never disagree.',
      guardrails: [
        'The signed scope document is the only source for agenda content and intake requests.',
        'Client-facing sends are drafts by default; switch to auto-send only after two weeks of clean runs.',
        'The nudge schedule is bounded: after two nudges the workflow hands off to a human and stops.',
      ],
      metrics: [
        'Days from closed-won to kickoff scheduled.',
        'Intake completion rate before the first nudge.',
        'Share of kickoff agendas approved without edits.',
      ],
      failureModes: [
        'Deal fires the webhook twice: idempotency key on the deal ID makes provisioning a no-op on the second run.',
        'Client never completes intake: the gap list goes to the account lead with the specific missing items, never a generic "client is slow" note.',
        'Scope document missing or unreadable: hold the agenda, provision anyway, and flag the record for the account lead the same day.',
      ],
    },
  },
  {
    id: 'r-ops-meeting-actions',
    slug: 'meetings-to-decisions-and-actions',
    title: 'Meetings to decisions and action items',
    department: 'Operations',
    industry: 'General',
    bottleneck: 'Meetings without follow-through',
    summary:
      'Turn each meeting recording into three things people actually use: the decisions made, the action items with owners and dates, and the open questions. Posted where the work happens, not buried in a transcript.',
    stack: ['Google Calendar', 'Slack', 'Linear', 'Claude API'],
    trigger: 'A calendar event with a recording ends, or a transcript is uploaded.',
    tools: ['Google Calendar (attendees, title)', 'Transcription service', 'Slack for delivery', 'Linear for action items'],
    timeToValue: 'About 1 day',
    difficulty: 'quick-win',
    steps: [
      { agent: 'Transcriber', action: 'Produce a timestamped transcript with attendee labels from the calendar invite.', handoff: 'Hands the transcript to the Extractor.' },
      { agent: 'Extractor', action: 'Pull decisions (explicit yes or no), action items (owner + date), and open questions.', handoff: 'Hands the structured trio to the Scribe.' },
      { agent: 'Scribe', action: 'Post decisions and actions to the Slack channel; create Linear issues for actions with owners.', handoff: 'Team sees follow-up where they already work.' },
      { agent: 'Checker', action: 'Flag any action without an owner or date and any decision without a stated decider.', handoff: 'Posts the gaps as a short list for the meeting owner to fill.' },
    ],
    skill: `---
name: meeting-follow-through
description: Convert a meeting transcript into decisions, owned action items and open questions, then deliver them where the team works. Use after any recorded meeting.
---

# Meetings to Decisions and Action Items

## When to use
- A recurring meeting ends and follow-through depends on memory.
- A decision-heavy session needs a written record.

## Inputs
- Transcript or recording (required).
- Attendee list, ideally from the calendar invite (required for owner attribution).
- Where actions should land: Slack channel, Linear project, or both (required).

## Process
1. Transcribe with attendee labels.
2. Extract three lists: decisions (with the decider), action items (with owner and due date), open questions (with who owes the answer).
3. Cross-check owners against attendees. An owner who was not in the meeting needs a flag, not a silent assignment.
4. Post decisions and open questions to the channel. Create Linear issues for action items that have both an owner and a date.
5. List anything missing an owner or date for the meeting owner to fill.

## Outputs
- Slack post: decisions, actions, open questions.
- Linear issues for complete action items.
- Gap list for incomplete items.

## Tools and integrations
- Google Calendar: attendee list and meeting context.
- Claude API: extraction with structure.
- Slack and Linear: delivery.

## Guardrails
- Never assign an action to someone who was not in the meeting without flagging it.
- Never invent a due date. Missing date means it goes to the gap list.
- Decisions require a named decider; "the team decided" is not a decision record.

## Examples
- "Sync with the platform team." -> decisions, actions with owners, open questions posted.
- "Workshop with external attendees." -> internal actions assigned, external names flagged for confirmation.`,
    workflow: `{
  "name": "Meetings to decisions and action items",
  "version": 1,
  "trigger": { "type": "calendar_event", "event": "meeting_ended_with_recording" },
  "steps": [
    { "id": "transcribe", "agent": "Transcriber", "uses": ["Transcription API"], "action": "Timestamped transcript with attendee labels from the invite." },
    { "id": "extract", "agent": "Extractor", "uses": ["Claude API"], "needs": ["transcribe"], "action": "Pull decisions with deciders, actions with owner and date, open questions." },
    { "id": "check", "agent": "Checker", "uses": ["Claude API"], "needs": ["extract"], "action": "Flag actions without owner or date, decisions without a decider, non-attendee owners." },
    { "id": "deliver", "agent": "Scribe", "uses": ["Slack API", "Linear API"], "needs": ["check"], "action": "Post the trio to Slack; open Linear issues for complete actions only." }
  ],
  "guardrails": ["no invented due dates", "non-attendee owners get flagged, not silently assigned", "every decision names a decider"],
  "failure_modes": ["transcript lacks speaker labels -> use the attendee list and mark attribution low confidence", "owner missing in Linear -> post as a question in Slack rather than assigning to nobody"]
}`,
    blueprint: {
      architecture:
        'The calendar event ends, the recording is transcribed, and one Claude API call returns a strict structure: decisions, actions, questions. A second validation pass is mostly code: owners are checked against the attendee list, dates against ISO format, deciders against a non-empty name. Delivery splits by destination: Slack post for everything, Linear issues only for actions that pass validation. The gap list goes to the meeting owner so incomplete items get a human decision instead of silently vanishing.',
      guardrails: [
        'Validation before delivery: incomplete actions are surfaced as gaps, never half-created.',
        'Owner attribution comes from the attendee list, not from the model guessing names.',
        'The workflow writes nothing back into the transcript; the original record stays untouched.',
      ],
      metrics: [
        'Share of action items closed in Linear within their stated date.',
        'Gap list size per meeting (shrinking means teams are deciding better in the room).',
        'Meetings where follow-up posts within five minutes of ending.',
      ],
      failureModes: [
        'Recording missing: if the calendar event has no recording, post a prompt to the channel asking for notes rather than fabricating a summary.',
        'Overlapping meetings: key runs by event ID so a rescheduled meeting cannot double-post.',
        'Action item spam: cap at ten actions per meeting; beyond that the list is noise and the overflow goes to the gap list.',
      ],
    },
  },
]
