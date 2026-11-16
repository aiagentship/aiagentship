// Agent recipes: Finance, Engineering, People, Legal (plus healthcare workflows,
// filed under Operations with Healthcare as the industry).
// Same content rules as recipes-1.ts: no em dashes, typographic apostrophes
// in prose, no invented statistics, time-to-value is an estimate.

import type { CookbookRecipe } from './types.ts'

export const RECIPES_2: CookbookRecipe[] = [
  {
    id: 'r-finops-invoice-coding',
    slug: 'invoice-capture-and-gl-coding',
    title: 'Invoice capture and GL coding',
    department: 'Finance',
    industry: 'General',
    bottleneck: 'Manual invoice entry',
    summary:
      'Read invoices from a shared inbox, extract vendor, amount, tax and line items, suggest the GL code from your own coding history, and queue them for approval. Nothing hits the ledger without a human click.',
    stack: ['Gmail', 'Postgres', 'n8n', 'Claude API'],
    trigger: 'An invoice lands in the AP inbox or is uploaded to the shared folder.',
    tools: ['Gmail or IMAP for the AP inbox', 'Postgres for coding history', 'Claude API for extraction', 'Your accounting tool for draft entries'],
    timeToValue: 'About 3 days',
    difficulty: 'weekend',
    steps: [
      { agent: 'Reader', action: 'Parse the invoice: vendor, invoice number, dates, line items, tax, currency.', handoff: 'Hands structured fields to the Coder.' },
      { agent: 'Coder', action: 'Suggest GL codes by matching the vendor and line description against your last 12 months of coding.', handoff: 'Hands fields plus suggested codes with confidence to the Approver queue.' },
      { agent: 'Duplicate guard', action: 'Check vendor plus invoice number plus amount against everything already recorded.', handoff: 'Flags likely duplicates before they reach a human.' },
      { agent: 'Approver', action: 'Queue the draft entry with the evidence attached; a human approves or edits in the accounting tool.', handoff: 'Approved entries post to the ledger; exceptions go to the AP owner.' },
    ],
    skill: `---
name: invoice-capture-gl-coding
description: Extract invoice fields, suggest GL codes from your own history, dedupe, and queue draft entries for approval. Use when an invoice reaches AP.
---

# Invoice Capture and GL Coding

## When to use
- Invoices arrive by email or upload and get typed in by hand.
- Coding decisions repeat for the same vendors every month.

## Inputs
- Invoice file or email (required).
- Coding history: past vendor-to-GL mappings (required, this is what the suggestions come from).
- Approval threshold: amount above which two approvals are needed (required).

## Process
1. Extract fields: vendor, invoice number, issue and due dates, line items, tax, currency, total.
2. Validate the arithmetic: line items plus tax should reconcile to the stated total. Flag mismatches.
3. Suggest GL codes per line by matching vendor and description against coding history. Show the history match that drove the suggestion.
4. Check duplicates on vendor plus invoice number plus amount across all recorded entries.
5. Queue as a draft entry with the invoice image, extraction and suggestions attached. Never post without approval.

## Outputs
- Draft entry in the accounting tool with fields and suggested codes.
- Exception list: arithmetic mismatches, duplicates, unknown vendors.

## Tools and integrations
- Gmail or IMAP: invoice intake.
- Postgres: coding history and duplicate checks.
- Claude API: field extraction from messy invoice layouts.
- Accounting tool API: draft entries only.

## Guardrails
- Never post to the ledger automatically. Draft entries only.
- Never suggest a GL code without showing the history match behind it.
- Unknown vendor or missing tax ID goes to exceptions, not to a guessed code.

## Examples
- "AWS invoice in the AP inbox." -> extracted, coded from history, queued for approval.
- "Same invoice number twice." -> duplicate flagged, second copy held.`,
    workflow: `{
  "name": "Invoice capture and GL coding",
  "version": 1,
  "trigger": { "type": "email_event", "event": "message_to_ap_inbox" },
  "steps": [
    { "id": "read", "agent": "Reader", "uses": ["Gmail", "Claude API"], "action": "Extract vendor, invoice number, dates, line items, tax, currency, total." },
    { "id": "validate", "agent": "Checker", "uses": ["Postgres"], "needs": ["read"], "action": "Reconcile line items plus tax to the stated total; flag mismatches." },
    { "id": "code", "agent": "Coder", "uses": ["Claude API", "Postgres"], "needs": ["validate"], "action": "Suggest GL codes from vendor and description history, showing the match." },
    { "id": "dedupe", "agent": "Duplicate guard", "uses": ["Postgres"], "needs": ["code"], "action": "Check vendor plus invoice number plus amount against recorded entries." },
    { "id": "queue", "agent": "Approver", "uses": ["Accounting API"], "needs": ["dedupe"], "action": "Queue draft entry with evidence. Never post without approval." }
  ],
  "guardrails": ["draft entries only, never auto-post", "every code suggestion shows its history match", "unknown vendors go to exceptions"],
  "failure_modes": ["unreadable scan -> exception queue with the image attached, never a blind guess", "tax mismatch -> hold for human review even if everything else extracted cleanly", "accounting API down -> keep the queue in Postgres and retry; do not lose invoices"]
}`,
    blueprint: {
      architecture:
        'The AP inbox feeds an n8n workflow. Extraction is one Claude API call per invoice returning strict JSON, validated in code: arithmetic reconciliation, date formats, required fields. GL suggestions come from a Postgres lookup of the last twelve months of vendor-to-line mappings, handed to the model as examples rather than as rules the model can override. Draft entries go to your accounting tool through its API with the invoice image attached. The exception queue lives in Postgres with a morning digest to the AP owner.',
      guardrails: [
        'The accounting API call is restricted to draft endpoints; posting rights stay with humans.',
        'Suggested codes must cite a history match; no match means an exception, not a guess.',
        'Every draft entry carries the original invoice image as evidence.',
      ],
      metrics: [
        'Share of invoices cleared with zero manual field edits.',
        'Exception queue age (how long items wait for a human).',
        'Duplicate catches per month (should be small but nonzero).',
      ],
      failureModes: [
        'Multi-currency invoices: extract currency explicitly and route anything non-functional to exceptions rather than converting silently.',
        'Vendor name variants: normalize on the tax ID when present, fuzzy name matching only as a fallback, and surface uncertain matches for review.',
        'Model hallucinated a line item: the arithmetic reconciliation catches most; the image attachment lets the approver spot the rest.',
      ],
    },
  },
  {
    id: 'r-finops-spend-audit',
    slug: 'saas-spend-anomaly-audit',
    title: 'SaaS spend anomaly audit',
    department: 'Finance',
    industry: 'B2B SaaS',
    bottleneck: 'FinOps and auditing',
    summary:
      'Watch subscription spend against your baseline, catch renewals before they hit, flag seat bloat and duplicate tools, and deliver one monthly audit memo with the evidence attached. Numbers first, opinions second.',
    stack: ['Postgres', 'Stripe', 'Claude API', 'Slack'],
    trigger: 'A monthly schedule, or a charge above your anomaly threshold.',
    tools: ['Stripe or billing export for charges', 'Postgres for the baseline', 'Claude API for the memo', 'Slack for delivery'],
    timeToValue: 'About 2 days',
    difficulty: 'quick-win',
    steps: [
      { agent: 'Collector', action: 'Pull the month’s charges, renewals in the next 60 days, and seat counts per tool.', handoff: 'Hands the spend snapshot to the Analyst.' },
      { agent: 'Analyst', action: 'Diff against the baseline: new charges, price jumps, unused seats, overlapping tools, upcoming auto-renewals.', handoff: 'Hands the findings with source rows to the Writer.' },
      { agent: 'Writer', action: 'Draft the memo: what changed, what renews soon, what to cancel or renegotiate, each with its number.', handoff: 'Hands the memo to the Reviewer.' },
      { agent: 'Reviewer', action: 'Recheck every figure against the charge rows before it appears in the memo.', handoff: 'Posts the verified memo to the finance Slack channel.' },
    ],
    skill: `---
name: saas-spend-audit
description: Audit monthly SaaS spend against a baseline: anomalies, renewals, seat bloat and overlap, with every figure traced to a charge row. Use monthly or on a large charge.
---

# SaaS Spend Anomaly Audit

## When to use
- Monthly finance review needs a spend picture with evidence.
- A renewal window is approaching and nobody owns the decision.
- Charges appear that nobody recognizes.

## Inputs
- Charge export or billing API access (required).
- Baseline: last quarter’s normalized monthly spend per vendor (required).
- Renewal calendar or contract dates (recommended).

## Process
1. Pull charges for the period and normalize by vendor.
2. Diff against baseline: new vendors, price jumps over 10 percent, quiet renewals inside 60 days.
3. Check seats: licensed versus active where your tool reports usage.
4. Flag overlap: two tools covering the same job, with both price tags.
5. Draft the memo: finding, evidence row, suggested action. Recheck every figure against the source rows.

## Outputs
- Memo posted to Slack: anomalies, upcoming renewals, seat bloat, overlaps, each with its number.
- CSV appendix of the underlying charge rows.

## Tools and integrations
- Stripe or billing export: charges and renewal dates.
- Postgres: baseline and normalization.
- Claude API: memo drafting from verified figures only.
- Slack: delivery.

## Guardrails
- Every figure in the memo must trace to a charge row; the reviewer rechecks before posting.
- No cancellation is executed. Recommendations only.
- State the measurement window on every number.

## Examples
- "Monthly spend audit." -> memo with anomalies and renewals, CSV attached.
- "We got charged $4,800 by an unknown vendor." -> traced to the source charge and the account that owns it.`,
    workflow: `{
  "name": "SaaS spend anomaly audit",
  "version": 1,
  "trigger": { "type": "schedule", "cron": "0 9 1 * *" },
  "steps": [
    { "id": "collect", "agent": "Collector", "uses": ["Stripe", "Postgres"], "action": "Pull charges, renewals in the next 60 days, seat counts per tool." },
    { "id": "analyze", "agent": "Analyst", "uses": ["Postgres", "Claude API"], "needs": ["collect"], "action": "Diff against baseline: new charges, jumps over 10 percent, seat bloat, overlap." },
    { "id": "draft", "agent": "Writer", "uses": ["Claude API"], "needs": ["analyze"], "action": "Memo: finding, evidence row, suggested action, measurement window." },
    { "id": "verify", "agent": "Reviewer", "uses": ["Postgres"], "needs": ["draft"], "action": "Recheck every figure against charge rows before posting." },
    { "id": "deliver", "agent": "Publisher", "uses": ["Slack API"], "needs": ["verify"], "action": "Post the verified memo with the CSV appendix." }
  ],
  "guardrails": ["every figure traces to a charge row", "recommendations only, never cancel anything", "state the measurement window on each number"],
  "failure_modes": ["billing export incomplete -> mark the memo partial with the missing range", "vendor name variants -> normalize by tax ID or billing account before diffing", "charge dispute in progress -> annotate, do not double-count it as new spend"]
}`,
    blueprint: {
      architecture:
        'A monthly schedule (or an anomaly webhook from your billing tool) triggers the run. Charges land in Postgres and are normalized by billing account, which is what makes vendor name variants survivable. Analysis is SQL for the deterministic parts (diffs, seat counts, renewal windows) plus one Claude API call that writes the memo strictly from a rows-in, memo-out prompt. Verification recounts every figure in SQL and the memo cannot ship with an unreproducible number. Delivery is a Slack post with a CSV appendix for the finance owner.',
      guardrails: [
        'SQL computes the numbers; the model only writes prose around them.',
        'The workflow has no write access to billing tools: it reports, humans cancel.',
        'Every memo line carries its measurement window and source query.',
      ],
      metrics: [
        'Anomalies found that a human confirms as real (precision of the detector).',
        'Renewals caught more than 30 days out (the point of the exercise).',
        'Memo figures corrected in verification (should trend to zero).',
      ],
      failureModes: [
        'Billing data arrives late: run against the last complete period and state the cutoff date in the memo title.',
        'Quiet renewal lands inside the window: escalate to a Slack DM to the budget owner, not just the channel post.',
        'Baseline distorted by annual charges: normalize annual contracts to a monthly figure before diffing, or every annual renewal looks like an anomaly.',
      ],
    },
  },
  {
    id: 'r-eng-bug-triage',
    slug: 'crash-and-bug-triage-to-linear',
    title: 'Crash and bug triage to Linear',
    department: 'Engineering',
    industry: 'B2B SaaS',
    bottleneck: 'Issue backlog rot',
    summary:
      'Turn raw error reports and support reports into triaged Linear issues: deduplicated, severity-rated, with the stack trace, the likely component and a first hypothesis attached. Engineers start at the fix, not the parsing.',
    stack: ['Sentry', 'Linear', 'Claude API', 'GitHub'],
    trigger: 'A new error group appears in Sentry, or support escalates a bug report.',
    tools: ['Sentry API for error groups', 'Linear for issues', 'GitHub for code references', 'Claude API for hypothesis drafting'],
    timeToValue: 'About 1 day',
    difficulty: 'quick-win',
    steps: [
      { agent: 'Deduper', action: 'Match the new error against open issues and recent fixes to catch duplicates and regressions.', handoff: 'Hands either a duplicate link or a fresh group to the Triager.' },
      { agent: 'Triager', action: 'Assign severity from impact and frequency, and tag the likely component from the stack trace.', handoff: 'Hands the grouped error to the Hypothesis writer.' },
      { agent: 'Hypothesis writer', action: 'Draft a first hypothesis with the relevant files from the stack trace and recent commits.', handoff: 'Hands the issue draft to the Engineer queue in Linear.' },
      { agent: 'Scribe', action: 'Create or update the Linear issue with trace, severity, hypothesis and links.', handoff: 'Engineer picks up an issue with context already attached.' },
    ],
    skill: `---
name: bug-triage-to-linear
description: Deduplicate, severity-rate and contextualize raw errors into Linear issues with a first hypothesis. Use on new Sentry groups or escalated bug reports.
---

# Crash and Bug Triage to Linear

## When to use
- Error groups pile up untriaged in Sentry.
- Support escalations arrive as screenshots without engineering context.

## Inputs
- Error group payload: stack trace, frequency, affected users (required).
- Repo access for file and commit references (required).
- Severity rubric: your definition of sev1 through sev4 (required, stored as config).

## Process
1. Dedupe: search open Linear issues and the last 30 days of fixes for the same signature.
2. Assign severity from the rubric using frequency and affected-user counts, and say which rubric line applied.
3. Tag the likely component from the top frames of the stack trace.
4. Draft a first hypothesis: the frames involved, recent commits touching those files, one sentence of reasoning.
5. Create or update the Linear issue with trace, severity, hypothesis and links. Link duplicates rather than creating siblings.

## Outputs
- Linear issue (or comment on an existing one) with trace, severity, hypothesis, links.
- Duplicate and regression flags where applicable.

## Tools and integrations
- Sentry API: error groups and metadata.
- GitHub: file paths and recent commits for the hypothesis.
- Linear: issue creation and linking.
- Claude API: hypothesis drafting from provided context only.

## Guardrails
- Never guess a fix. The hypothesis is labeled a hypothesis.
- Severity must cite the rubric line it applied.
- Never close or downgrade an existing issue automatically.

## Examples
- "New NullPointer group, 400 events, 120 users." -> sev by rubric, component tagged, issue created with hypothesis.
- "Error matches the issue fixed last Tuesday." -> flagged as a regression, commented on the existing issue.`,
    workflow: `{
  "name": "Crash and bug triage to Linear",
  "version": 1,
  "trigger": { "type": "webhook", "event": "new_error_group" },
  "steps": [
    { "id": "dedupe", "agent": "Deduper", "uses": ["Linear API", "GitHub"], "action": "Match against open issues and the last 30 days of fixes." },
    { "id": "triage", "agent": "Triager", "uses": ["Claude API"], "needs": ["dedupe"], "action": "Severity from the rubric with the applied line; tag likely component from stack frames." },
    { "id": "hypothesize", "agent": "Hypothesis writer", "uses": ["Claude API", "GitHub"], "needs": ["triage"], "action": "Draft a first hypothesis from frames and recent commits, labeled as a hypothesis." },
    { "id": "file", "agent": "Scribe", "uses": ["Linear API"], "needs": ["hypothesize"], "action": "Create or update the issue; link duplicates and regressions." }
  ],
  "guardrails": ["hypotheses are never presented as fixes", "severity cites the rubric line", "no automatic closes or downgrades"],
  "failure_modes": ["trace lacks source maps -> file with raw trace and mark symbolication pending", "signature unstable across releases -> group by release-agnostic frames before deduping", "repo access missing -> still file the issue, omit the hypothesis section"]
}`,
    blueprint: {
      architecture:
        'A Sentry webhook feeds a short n8n workflow. Deduping is code: normalized error signatures are hashed and checked against Linear issue titles, labels and the last thirty days of merged commit messages. Severity assignment uses your rubric as a stored config that the model must quote, which keeps the number auditable. The hypothesis call receives only the stack frames and recent commit list for those files, never the whole repo. Issue creation is a Linear API call with a stable key so re-delivered webhooks update rather than duplicate.',
      guardrails: [
        'Webhook idempotency: the error group ID is the issue key, so redelivery is a no-op.',
        'The model never invents file paths: only paths from the provided trace and commit list appear.',
        'Humans keep sole rights to close, downgrade or delete issues.',
      ],
      metrics: [
        'Time from error group to triaged issue.',
        'Duplicate rate caught before an engineer sees the issue.',
        'Hypotheses confirmed or rejected at fix time (calibrates the drafting prompt).',
      ],
      failureModes: [
        'Stack traces without source maps: file the issue with the raw trace and a symbolication-pending label rather than guessing frames.',
        'Flapping errors across releases: group on release-agnostic frames so one bug does not spawn five issues.',
        'Volume spike during an incident: batch and prioritize by affected users, and hold low-severity items until the spike passes.',
      ],
    },
  },
  {
    id: 'r-eng-pr-review',
    slug: 'first-pass-pr-review',
    title: 'First-pass PR review',
    department: 'Engineering',
    industry: 'B2B SaaS',
    bottleneck: 'Review latency',
    summary:
      'Give every pull request an instant first pass: style and test-coverage checks, a list of concrete questions for the author, and a risk flag when the diff touches sensitive paths. A reviewer opens the PR with a head start.',
    stack: ['Claude Code', 'GitHub', 'Linear'],
    trigger: 'A pull request is opened or updated.',
    tools: ['GitHub API for diffs and checks', 'Claude Code for the review pass', 'Repo conventions file for the rules'],
    timeToValue: 'About 1 day',
    difficulty: 'quick-win',
    steps: [
      { agent: 'Collector', action: 'Gather the diff, the linked issue, and the repo conventions file.', handoff: 'Hands the review packet to the Reviewer.' },
      { agent: 'Reviewer', action: 'Check the diff against conventions, flag missing tests for changed behavior, and write concrete questions.', handoff: 'Hands findings to the Commenter.' },
      { agent: 'Risk flagger', action: 'Mark diffs touching auth, payments, migrations or data deletion for a required human review.', handoff: 'Sets the required-reviewer flag on the PR.' },
      { agent: 'Commenter', action: 'Post one structured review comment with findings, questions and the risk flag.', handoff: 'Author and reviewer work from the posted first pass.' },
    ],
    skill: `---
name: first-pass-pr-review
description: Run an instant first pass on a pull request: convention checks, missing-test questions, and risk flags on sensitive paths. Use on PR open or update.
---

# First-Pass PR Review

## When to use
- PRs wait hours for a first human look.
- Review quality varies with who picks the PR up.

## Inputs
- Pull request diff and linked issue (required).
- Repo conventions file: naming, structure, testing expectations (required).
- Sensitive path rules: auth, payments, migrations, destructive operations (required, stored per repo).

## Process
1. Collect the diff, the linked issue and the conventions file.
2. Check the diff against the conventions. Quote the violated line, not a vague impression.
3. For every behavior change, ask what test covers it. Missing coverage becomes a question for the author.
4. Flag sensitive paths for mandatory human review.
5. Post one structured comment: findings, questions, risk flag, and an explicit note that this is a first pass, not an approval.

## Outputs
- One GitHub review comment: findings, questions, risk flag.
- Required-reviewer flag when sensitive paths are touched.

## Tools and integrations
- GitHub API: diff, comments, review requests.
- Claude Code: the review pass itself.
- Linear: link back to the issue being implemented.

## Guardrails
- Never approve or request changes programmatically. Comment only.
- Every finding quotes the exact line or file it refers to.
- Never suggest deleting security checks or tests to make a build pass.

## Examples
- "PR #412 touches the billing migration." -> first pass posted, mandatory human reviewer flagged.
- "Small UI PR." -> conventions check plus test questions, no ceremony.`,
    workflow: `{
  "name": "First-pass PR review",
  "version": 1,
  "trigger": { "type": "github_event", "event": "pull_request_opened_or_updated" },
  "steps": [
    { "id": "collect", "agent": "Collector", "uses": ["GitHub API"], "action": "Gather diff, linked issue and the repo conventions file." },
    { "id": "review", "agent": "Reviewer", "uses": ["Claude Code"], "needs": ["collect"], "action": "Convention checks with quoted lines; questions for behavior changes without tests." },
    { "id": "risk", "agent": "Risk flagger", "uses": ["GitHub API"], "needs": ["review"], "action": "Flag auth, payment, migration and destructive paths for mandatory human review." },
    { "id": "post", "agent": "Commenter", "uses": ["GitHub API"], "needs": ["risk"], "action": "Post one structured comment. Comment only, never approve." }
  ],
  "guardrails": ["comment only, never approve or request changes", "findings quote exact lines", "never suggest removing checks or tests to pass CI"],
  "failure_modes": ["diff too large to review coherently -> review by file group and say what was skipped", "conventions file missing -> review against defaults and recommend adding one", "CI still running -> post the first pass anyway, note that checks were pending"]
}`,
    blueprint: {
      architecture:
        'A GitHub webhook starts the run. The review packet (diff, linked issue, conventions file) is assembled in code and passed to Claude Code with the repo’s conventions as context. Findings must reference file and line, enforced by a validation step that drops unanchored comments before posting. Sensitive-path detection is a path-prefix check, not a model judgment, so the risk flag cannot be talked out of. Posting uses the GitHub review API with event COMMENT, which structurally cannot approve.',
      guardrails: [
        'The GitHub token used by the workflow has comment-only permissions on reviews.',
        'Sensitive-path rules are code (path prefixes), applied regardless of what the model thinks.',
        'Findings without a file-and-line anchor are dropped before posting.',
      ],
      metrics: [
        'Median time from PR open to first comment.',
        'Share of author replies that answer a posted question (signal the questions are useful).',
        'Human review time on flagged versus unflagged PRs.',
      ],
      failureModes: [
        'Generated or lockfile-heavy diff: skip vendored and generated paths and say so in the comment header.',
        'Webhook redelivery: key on PR head SHA so one revision gets exactly one first pass.',
        'Conflicting with a human reviewer who posts first: the bot comment is clearly labeled a first pass and defers to human review in its footer.',
      ],
    },
  },
  {
    id: 'r-people-candidate-scheduling',
    slug: 'interview-scheduling-without-ping-pong',
    title: 'Interview scheduling without the ping-pong',
    department: 'People',
    industry: 'General',
    bottleneck: 'Scheduling churn',
    summary:
      'Take a candidate from "interested" to a confirmed interview loop with rooms, interviewers and time zones settled, then handle reschedules without the thread of reply-all chaos. Everyone gets one clear confirmation.',
    stack: ['Google Calendar', 'Gmail', 'Claude API'],
    trigger: 'A candidate advances to interview stage in the ATS.',
    tools: ['Google Calendar for interviewer availability', 'Gmail for candidate email', 'ATS or email for stage changes'],
    timeToValue: 'About 1 day',
    difficulty: 'quick-win',
    steps: [
      { agent: 'Planner', action: 'Read interviewer availability, interview lengths and time zones, and find three valid slots.', handoff: 'Hands the option set to the Communicator.' },
      { agent: 'Communicator', action: 'Send the candidate a single email with three concrete slots and what each interview involves.', handoff: 'Candidate replies once with a choice.' },
      { agent: 'Booker', action: 'On the reply, create the events with the right interviewers, rooms and video links.', handoff: 'Confirmation goes to candidate and interviewers in one thread.' },
      { agent: 'Reschedule handler', action: 'On a cancel or decline, reopen availability and propose new slots without restarting the thread.', handoff: 'Same thread, updated events, no reply-all storm.' },
    ],
    skill: `---
name: interview-scheduling
description: Schedule and reschedule interview loops from stage changes: propose concrete slots, book on reply, keep one confirmation thread. Use when a candidate reaches interview stage.
---

# Interview Scheduling Without the Ping-Pong

## When to use
- A candidate advances to interview stage.
- A booked interview needs to move.

## Inputs
- Candidate name, role, email and time zone (required).
- Interview loop definition: stages, durations, interviewers (required, stored per role).
- Interviewer working hours and buffers (required from calendars).

## Process
1. Read interviewer calendars and find three slots that satisfy the whole loop with buffers.
2. Email the candidate one message: three concrete slots with time zone, who they will meet, and what each conversation covers.
3. On their reply, book everything: events, rooms, video links, and one confirmation thread for everyone.
4. On a cancel or decline, reopen availability and propose new slots inside the same thread.
5. Keep the ATS stage in sync with what is actually booked.

## Outputs
- One candidate email with three options.
- Booked events with interviewers, rooms and links.
- One confirmation thread per change.

## Tools and integrations
- Google Calendar: availability, events, rooms.
- Gmail: candidate communication, always one thread.
- Claude API: drafting the option email from real availability only.

## Guardrails
- Never propose a slot that is not free on every required interviewe’ calendar.
- Never email interviewers separately; one thread covers everyone.
- Never move a booked interview without the candidate replying.

## Examples
- "Candidate advanced to panel." -> three slots offered, booked on reply.
- "Interviewer out sick." -> new slots proposed in the same thread, all calendars rechecked.`,
    workflow: `{
  "name": "Interview scheduling without ping-pong",
  "version": 1,
  "trigger": { "type": "ats_event", "event": "candidate_advanced_to_interview" },
  "steps": [
    { "id": "plan", "agent": "Planner", "uses": ["Google Calendar"], "action": "Find three slots satisfying the loop definition, durations, time zones and buffers." },
    { "id": "propose", "agent": "Communicator", "uses": ["Gmail", "Claude API"], "needs": ["plan"], "action": "One email: three concrete slots, who they meet, what each covers." },
    { "id": "book", "agent": "Booker", "uses": ["Google Calendar"], "needs": ["propose"], "action": "On reply: events, rooms, video links, one confirmation thread." },
    { "id": "rebook", "agent": "Reschedule handler", "uses": ["Google Calendar", "Gmail"], "needs": ["book"], "action": "On cancel: reopen availability, recheck calendars, propose in the same thread." }
  ],
  "guardrails": ["only slots free on every required calendar", "one thread covers everyone", "never move a booked interview without candidate reply"],
  "failure_modes": ["calendar API down -> hold the proposal, never guess availability", "time zone ambiguous -> include the candidat’ zone explicitly in every slot", "interviewer double-booked after booking -> detect on sync and rebook automatically with a clear notice"]
}`,
    blueprint: {
      architecture:
        'An ATS stage-change webhook starts the workflow. Slot finding is code, not a model: calendars are queried for freebusy, the loop definition supplies durations and buffers, and three slots are computed deterministically across time zones. Claude’s only job is writing the option email from the computed slots, which means it cannot propose a time that is not free. Replies are parsed for a slot choice, events are created idempotently, and every change stays in the original email thread.',
      guardrails: [
        'Availability is computed from calendar APIs; the model writes prose around computed slots only.',
        'One thread per candidate, so the history is complete for anyone who joins later.',
        'The candidate must reply before any booked event moves.',
      ],
      metrics: [
        'Median hours from stage change to confirmed interview.',
        'Reschedule count per loop (a rising count means loop definitions need buffers).',
        'No-show rate before and after confirmation reminders.',
      ],
      failureModes: [
        'Freebusy returns partial data: treat unknown as busy and offer fewer slots rather than overbooking.',
        'Candidate replies out of band by phone: the handler supports a manual slot entry that books through the same path.',
        'Interviewer calendar changes after booking: a pre-interview sync check detects the conflict and reopens the thread with new slots.',
      ],
    },
  },
  {
    id: 'r-people-onboarding-checklist',
    slug: 'new-hire-onboarding-orchestration',
    title: 'New hire onboarding orchestration',
    department: 'People',
    industry: 'General',
    bottleneck: 'Onboarding consistency',
    summary:
      'Run the same solid first week for every new hire: accounts requested on time, checklist tracked per person, day-one agenda ready, and a daily status for the manager. Nothing depends on one coordinator remembering.',
    stack: ['n8n', 'Gmail', 'Slack', 'Postgres'],
    trigger: 'A hire is marked as signed with a start date.',
    tools: ['HRIS or spreadsheet for hire records', 'Gmail for new-hire email', 'Slack for channels and status', 'Postgres for checklist state'],
    timeToValue: 'About 3 days',
    difficulty: 'weekend',
    steps: [
      { agent: 'Provisioner', action: 'Trigger account and equipment requests on the schedule each item needs before day one.', handoff: 'Tracks each request to completion in the checklist.' },
      { agent: 'Checklist keeper', action: 'Track every onboarding item per hire: owner, due date, done or not.', handoff: 'Flags anything due in 48 hours that is still open.' },
      { agent: 'Day-one writer', action: 'Draft the first-week agenda from the role template: meetings, reading, first task.', handoff: 'Manager approves the agenda before the hire starts.' },
      { agent: 'Status poster', action: 'Post the manager a one-line daily status: done, due soon, blocked.', handoff: 'Manager clears blockers without opening a tracker.' },
    ],
    skill: `---
name: new-hire-onboarding
description: Orchestrate a new hir’ first week: timed account requests, per-person checklist, day-one agenda, daily manager status. Use when a hire signs with a start date.
---

# New Hire Onboarding Orchestration

## When to use
- A new hire signs with a start date.
- Onboarding quality depends too much on who is running it that week.

## Inputs
- Hire record: name, role, start date, manager, location (required).
- Onboarding checklist template with owners and offsets from day one (required, stored once).
- Account request procedures per system (required).

## Process
1. Create the per-hire checklist from the template, with dates offset from the start date.
2. Trigger each item at the right offset: equipment ahead of start, accounts before day one, payroll by the legal deadline.
3. Track owner and status per item. Flag anything open inside 48 hours of its due date.
4. Draft the day-one agenda from the role template with the manager named for the welcome meeting.
5. Post the manager a daily one-liner: done, due soon, blocked with the blocker named.

## Outputs
- Per-hire checklist with owners and dates.
- Timed account and equipment requests.
- Draft day-one agenda for manager approval.
- Daily manager status line.

## Tools and integrations
- HRIS or spreadsheet: hire records.
- Gmail: requests and new-hire communication, drafts by default.
- Slack: manager status and team channel welcome.
- Postgres: checklist state and offsets.

## Guardrails
- Never send the new hire a welcome email before the manager approves the agenda.
- Never mark an item done without the owner confirming it.
- Keep personal data (salary, medical, references) out of Slack entirely.

## Examples
- "Priya starts Monday as a platform engineer." -> checklist created, requests triggered, agenda drafted.
- "Laptop shipment delayed." -> blocker in the manage’ status with the carrier reference attached.`,
    workflow: `{
  "name": "New hire onboarding orchestration",
  "version": 1,
  "trigger": { "type": "hris_event", "event": "hire_signed_with_start_date" },
  "steps": [
    { "id": "plan", "agent": "Checklist keeper", "uses": ["Postgres"], "action": "Create the per-hire checklist from the template, dates offset from day one." },
    { "id": "provision", "agent": "Provisioner", "uses": ["Gmail"], "needs": ["plan"], "action": "Trigger equipment and account requests at their offsets; track to completion." },
    { "id": "agenda", "agent": "Day-one writer", "uses": ["Claude API"], "needs": ["plan"], "action": "Draft the first-week agenda from the role template for manager approval." },
    { "id": "status", "agent": "Status poster", "uses": ["Slack API"], "needs": ["plan", "provision"], "action": "Daily manager one-liner: done, due soon, blocked with the blocker named." }
  ],
  "guardrails": ["welcome email waits for manager approval", "no item marked done without owner confirmation", "personal data never appears in Slack"],
  "failure_modes": ["account request procedure missing -> flag to IT owner instead of improvising", "start date moves -> recompute every offset in one pass, never item by item", "hiring manager changes -> re-point status lines, keep the checklist intact"]
}`,
    blueprint: {
      architecture:
        'An HRIS webhook (or a spreadsheet row watch) creates the per-hire checklist in Postgres from a stored template: each item carries an offset from day one, an owner and a system. Triggers fire from the offsets through n8n. Status lines are generated from the checklist table, so the manager’s daily message and the tracker can never disagree. The day-one agenda is one Claude API call against the role template, and the welcome email is gated on a manager approval flag in the checklist itself.',
      guardrails: [
        'Slack messages carry status only; salary, medical and reference data stay in the HRIS.',
        'Every state change requires the named owner’s confirmation, not the agent’s assumption.',
        'Date changes recompute all offsets atomically from one new start date.',
      ],
      metrics: [
        'Items complete before day one (the real readiness measure).',
        'Manager blockers cleared within one business day.',
        'First-week agenda approval rate without edits.',
      ],
      failureModes: [
        'HRIS webhook missed: a daily reconciliation job diffs hire records against checklists and catches stragglers.',
        'Owner leaves the company: ownership rules fall back to the manager rather than stalling the item.',
        'Template drift: version the template per hire so a mid-flight template edit does not reshape existing checklists.',
      ],
    },
  },
  {
    id: 'r-legal-contract-intake',
    slug: 'contract-intake-and-clause-extraction',
    title: 'Contract intake and clause extraction',
    department: 'Legal',
    industry: 'General',
    bottleneck: 'Contract review queue',
    summary:
      'Read incoming contracts, extract the clauses that matter into a comparison table, flag deviations from your standard positions, and route by risk. Counsel reviews a diff of what changed, not the whole document cold.',
    stack: ['Gmail', 'Postgres', 'Claude API'],
    trigger: 'A contract arrives by email or is uploaded to the intake folder.',
    tools: ['Gmail or shared folder for intake', 'Postgres for standard positions and history', 'Claude API for extraction'],
    timeToValue: 'About 4 days',
    difficulty: 'project',
    steps: [
      { agent: 'Intake', action: 'Log the contract: counterparty, type, governing law, value, who sent it.', handoff: 'Hands the document to the Extractor.' },
      { agent: 'Extractor', action: 'Pull the key clauses: term, termination, liability cap, indemnity, payment, IP, data protection.', handoff: 'Hands clause text with locations to the Comparator.' },
      { agent: 'Comparator', action: 'Diff each clause against your standard positions and mark each as standard, acceptable deviation or material.', handoff: 'Hands the deviation table to the Router.' },
      { agent: 'Router', action: 'Material deviations go to counsel with the specific language highlighted; standard deals go to the fast lane.', handoff: 'Counsel reviews a targeted diff, not the full document.' },
    ],
    skill: `---
name: contract-intake-clause-extraction
description: Extract key clauses from an incoming contract, diff them against your standard positions, and route by risk. Use when a contract reaches legal intake.
---

# Contract Intake and Clause Extraction

## When to use
- Contracts queue up for review without triage.
- The same clauses get re-read on every deal of the same type.

## Inputs
- The contract document (required).
- Standard positions per contract type: your fallback language for each key clause (required, stored once).
- Routing rules: who reviews material deviations (required).

## Process
1. Log intake: counterparty, contract type, governing law, stated value, sender.
2. Extract each key clause with its exact location: term, termination, liability cap, indemnity, payment, IP, data protection.
3. Diff against the standard position for that clause. Classify: standard, acceptable deviation, material.
4. Route: material to counsel with the exact language highlighted; acceptable deviations to the deal owner with a note; standard to the fast lane.
5. Store the extraction so the next contract of this type starts from this history.

## Outputs
- Deviation table: clause, your standard, their language, classification, location.
- Routing decision with the specific language counsel must look at.

## Tools and integrations
- Gmail or shared folder: intake.
- Postgres: standard positions and extraction history.
- Claude API: clause extraction and classification with locations.

## Guardrails
- Never present a summary as legal advice. The output is a triage aid for counsel.
- Every extracted clause must quote the source text and its location.
- Never mark a material deviation as standard when the text differs from your fallback.

## Examples
- "MSA from a new vendor." -> deviation table, liability cap flagged as material, routed to counsel.
- "Renewal of last quarte’ standard SaaS terms." -> standard classification, fast lane.`,
    workflow: `{
  "name": "Contract intake and clause extraction",
  "version": 1,
  "trigger": { "type": "email_event", "event": "contract_received" },
  "steps": [
    { "id": "log", "agent": "Intake", "uses": ["Gmail", "Postgres"], "action": "Record counterparty, type, governing law, value, sender." },
    { "id": "extract", "agent": "Extractor", "uses": ["Claude API"], "needs": ["log"], "action": "Pull key clauses with exact source text and locations." },
    { "id": "compare", "agent": "Comparator", "uses": ["Claude API", "Postgres"], "needs": ["extract"], "action": "Diff against standard positions; classify standard, acceptable, material." },
    { "id": "route", "agent": "Router", "uses": ["Postgres"], "needs": ["compare"], "action": "Material to counsel with highlighted language; standard to the fast lane." }
  ],
  "guardrails": ["triage aid, never legal advice", "every clause quotes source text and location", "no silent downgrade of material deviations"],
  "failure_modes": ["scanned PDF without text -> route to OCR queue, never summarize from a bad parse", "non-standard contract type -> extract anyway and mark classification unverified", "standard positions missing for a clause -> mark unknown, never assume the fallback"]
}`,
    blueprint: {
      architecture:
        'Contracts arrive at a shared intake address and are stored immutably; the workflow records metadata, then runs extraction as one Claude API call per contract with strict locations for every clause. Comparison happens against standard positions stored in Postgres per contract type: each position is text, so the diff classification is auditable. Routing is code driven by the classification, and material deviations produce a counsel brief containing the exact source language, not a paraphrase. Every extraction is stored, so the history table doubles as a corpus for improving the standard positions.',
      guardrails: [
        'Output is framed as triage for counsel; no field claims to be legal advice.',
        'Source text is stored beside every classification so any call can be checked.',
        'Classification of material deviations cannot be overridden automatically, only by a named reviewer.',
      ],
      metrics: [
        'Time from intake to counsel first look.',
        'Share of contracts that clear the fast lane without counsel edits.',
        'Classification overturned by counsel (feeds the standard-position tuning).',
      ],
      failureModes: [
        'Document is a scan: detect low text confidence and route to OCR rather than extracting from garbage.',
        'Contract has no matching standard position: mark the clause unknown and force counsel review rather than defaulting to standard.',
        'Counterparty redlines arrive as a second file: diff against the first version and only surface what changed.',
      ],
    },
  },
  {
    id: 'r-legal-nda-review',
    slug: 'nda-first-pass-review',
    title: 'NDA first-pass review',
    department: 'Legal',
    industry: 'General',
    bottleneck: 'Routine NDA volume',
    summary:
      'Handle the routine NDA queue: classify the template, check it against your fallback positions clause by clause, and hand counsel a short list of what differs. Standard NDAs clear fast; the odd ones get attention early.',
    stack: ['Gmail', 'Claude API', 'Postgres'],
    trigger: 'An NDA arrives at the legal inbox, or a counterparty sends their paper.',
    tools: ['Gmail for intake', 'Postgres for fallback positions', 'Claude API for clause comparison'],
    timeToValue: 'About 2 days',
    difficulty: 'quick-win',
    steps: [
      { agent: 'Classifier', action: 'Identify the NDA type: mutual or one-way, which template family, whose paper.', handoff: 'Hands the classification to the Comparator.' },
      { agent: 'Comparator', action: 'Check each clause against your fallback: term, scope, residuals, return-or-destroy, governing law.', handoff: 'Hands the differences list to the Drafter.' },
      { agent: 'Drafter', action: 'Draft the redline for deviations from fallback, using your standard fallback language.', handoff: 'Hands the redline to counsel for a fast approval.' },
      { agent: 'Scribe', action: 'Log the outcome and store the agreed language for the next NDA of this family.', handoff: 'Next NDA of this type starts from this precedent.' },
    ],
    skill: `---
name: nda-first-pass-review
description: Classify an incoming NDA, diff it against your fallback positions, and draft redlines for deviations. Use on the routine NDA queue.
---

# NDA First-Pass Review

## When to use
- NDAs arrive faster than counsel can read them line by line.
- Counterparty paper keeps introducing small variations.

## Inputs
- The NDA document (required).
- Your fallback positions: term, scope, residuals, return-or-destroy, governing law (required, stored per template family).
- Approval authority: which NDA variants a contract manager may clear alone (required).

## Process
1. Classify: mutual or one-way, template family, whose paper, stated term.
2. Compare each key clause against your fallback. Quote the differing language with its location.
3. Classify each difference: within authority, needs counsel, or unacceptable as written.
4. Draft redlines using your fallback language for anything outside authority.
5. Log the outcome and store the agreed language as precedent for the next NDA of this family.

## Outputs
- Differences list with quoted language and classification.
- Draft redlines in fallback language.
- Precedent record for the template family.

## Tools and integrations
- Gmail: intake.
- Postgres: fallback positions and precedent history.
- Claude API: comparison and redline drafting from provided fallback text only.

## Guardrails
- This is triage and drafting support, not legal advice or approval.
- Redlines may only use fallback language you provided, never novel clauses.
- Anything marked unacceptable goes to counsel without an automated reply to the counterparty.

## Examples
- "Mutual NDA on their paper, 3-year term." -> differences listed, term redline drafted, routed by authority.
- "Our standard template, countersigned." -> classified standard, logged as precedent.`,
    workflow: `{
  "name": "NDA first-pass review",
  "version": 1,
  "trigger": { "type": "email_event", "event": "nda_received" },
  "steps": [
    { "id": "classify", "agent": "Classifier", "uses": ["Claude API"], "action": "Mutual or one-way, template family, whose paper, stated term." },
    { "id": "compare", "agent": "Comparator", "uses": ["Claude API", "Postgres"], "needs": ["classify"], "action": "Diff term, scope, residuals, return-or-destroy, governing law against fallback." },
    { "id": "redline", "agent": "Drafter", "uses": ["Claude API"], "needs": ["compare"], "action": "Draft redlines using only provided fallback language." },
    { "id": "log", "agent": "Scribe", "uses": ["Postgres"], "needs": ["redline"], "action": "Log outcome; store agreed language as precedent for the family." }
  ],
  "guardrails": ["triage support, not legal advice", "redlines use only provided fallback text", "no automated replies to counterparties"],
  "failure_modes": ["unfamiliar template family -> extract and compare anyway, mark classification unverified, route to counsel", "fallback positions missing for a clause -> flag as needs-counsel rather than drafting from memory", "tracked changes present -> review the latest revision only and say which revision was read"]
}`,
    blueprint: {
      architecture:
        'Intake captures the NDA and its revision history. Classification and comparison are one Claude API call each, grounded in fallback positions stored in Postgres as text per template family. Redline drafting receives only those fallback texts, which is what stops the model from inventing clause language. Authority routing is code: anything within the contract manager’s configured authority is prepared for fast clearance, everything else goes to counsel with quoted differences. The outcome table becomes the precedent store for the next NDA in the family.',
      guardrails: [
        'The drafting call’s context contains only your fallback language; novel clauses are structurally impossible.',
        'No outbound reply to counterparties at any stage.',
        'Classification confidence below threshold forces counsel review rather than fast-lane clearance.',
      ],
      metrics: [
        'NDAs cleared per counsel hour (the throughput measure).',
        'Redlines accepted without counsel edits.',
        'New deviations by clause type (what keeps appearing in counterparty paper).',
      ],
      failureModes: [
        'Multiple revisions in one email: read the highest revision number only and record which revision was reviewed.',
        'Governing law unfamiliar to the fallback set: mark needs-counsel automatically, never assume your standard applies.',
        'Precedent drift: store the precedent with its date and reviewer so old agreed language is not applied to new facts unexamined.',
      ],
    },
  },
  {
    id: 'r-health-trial-intake',
    slug: 'clinical-trial-intake-automation',
    title: 'Clinical trial intake automation',
    department: 'Operations',
    industry: 'Healthcare',
    bottleneck: 'Healthtech ops',
    summary:
      'Screen inbound trial inquiries against your eligibility criteria, assemble the candidate packet from the referral, and route qualified inquiries to the right coordinator with the criteria that matched. The determination stays with your staff.',
    stack: ['FHIR API', 'Postgres', 'n8n', 'Claude API'],
    trigger: 'A referral or patient inquiry arrives for a recruiting study.',
    tools: ['FHIR API or EHR export for patient data', 'Postgres for protocols and criteria', 'Claude API for packet assembly', 'Slack or email for coordinator routing'],
    timeToValue: 'About 1 to 2 weeks',
    difficulty: 'project',
    steps: [
      { agent: 'Intake', action: 'Log the inquiry: study, referral source, received time, consent status on file.', handoff: 'Hands the record to the Screener.' },
      { agent: 'Screener', action: 'Check the referral against the protocol’s inclusion and exclusion criteria, citing which criteria matched or failed.', handoff: 'Hands the criteria trace to the Packet builder.' },
      { agent: 'Packet builder', action: 'Assemble the candidate packet: referral, relevant history, criteria trace, missing items list.', handoff: 'Hands the packet to the Coordinator queue.' },
      { agent: 'Router', action: 'Route to the study coordinator with the criteria trace visible; qualified, unclear and excluded each take their own path.', handoff: 'Coordinator makes the enrollment determination; the agent never decides.' },
    ],
    skill: `---
name: trial-intake-screening
description: Screen trial inquiries against protocol criteria and assemble coordinator packets, citing which criteria matched or failed. Determinations stay with staff.
---

# Clinical Trial Intake Automation

## When to use
- Inquiries arrive faster than coordinators can screen them.
- Packets get assembled inconsistently depending on who picks up the referral.

## Inputs
- Protocol with inclusion and exclusion criteria, structured (required, from the study record).
- Referral document or structured inquiry (required).
- Consent status on file (required; inquiries without consent stop at intake).

## Process
1. Log the inquiry with study, source, timestamp and consent status. No consent means stop here.
2. Check each criterion against the referral, citing the source text for every match and every fail.
3. Classify: qualifies for coordinator review, unclear on one or more criteria, or excluded with the failing criterion named.
4. Assemble the packet: referral, relevant history, criteria trace, and the list of items still missing.
5. Route to the study coordinator with the trace visible. The agent never makes the enrollment determination.

## Outputs
- Coordinator packet with criteria trace and missing-items list.
- Routing: qualified queue, unclear queue, or excluded with reason.

## Tools and integrations
- FHIR API or EHR export: patient data, read-only.
- Postgres: protocol criteria and inquiry log.
- Claude API: criteria comparison with quoted source text.
- Slack or email: coordinator routing.

## Guardrails
- The agent never makes an enrollment or eligibility determination. It prepares; staff decide.
- No inquiry without documented consent proceeds past intake.
- Criteria traces must cite the protocol text for every conclusion; no conclusion without a citation.
- Patient data stays in the packet store; it never appears in Slack message bodies.

## Examples
- "Referral for study X, criteria all met on paper." -> packet in the qualified queue with the trace attached.
- "Referral missing lab values for criterion 4." -> unclear queue with the missing item named.`,
    workflow: `{
  "name": "Clinical trial intake automation",
  "version": 1,
  "trigger": { "type": "intake_event", "event": "referral_received" },
  "steps": [
    { "id": "log", "agent": "Intake", "uses": ["Postgres"], "action": "Record study, source, timestamp, consent status. No consent stops here." },
    { "id": "screen", "agent": "Screener", "uses": ["Claude API", "FHIR API"], "needs": ["log"], "action": "Check each criterion against the referral, citing source text for every match and fail." },
    { "id": "packet", "agent": "Packet builder", "uses": ["Postgres"], "needs": ["screen"], "action": "Assemble referral, history, criteria trace and missing-items list." },
    { "id": "route", "agent": "Router", "uses": ["Slack API"], "needs": ["packet"], "action": "Route to the coordinator queue with the trace visible; never determine eligibility." }
  ],
  "guardrails": ["staff make every determination", "no consent means no progress past intake", "every conclusion cites protocol text", "patient data never appears in Slack bodies"],
  "failure_modes": ["referral unreadable -> hold in intake queue with the image attached, never guess fields", "criteria ambiguous for this protocol version -> route to unclear queue and name the ambiguous criterion", "FHIR endpoint down -> work from the attached referral and mark the packet partial"]
}`,
    blueprint: {
      architecture:
        'Inquiries arrive through your referral channel and are stored in a packet store with consent status as the first gate: no consent, no processing. Screening is one Claude API call per inquiry that must return, for every criterion, the referral text used and the protocol text cited. Missing citations fail validation and force a retry or an unclear classification. Routing is code against the coordinator queues, and Slack messages carry only the packet reference and study name, never patient content. Determination fields in the packet stay writable by staff only, which is enforced at the API layer rather than by prompt wording.',
      guardrails: [
        'Consent gate runs in code before any model call is made.',
        'Validation rejects any criteria conclusion that lacks a citation to protocol and referral text.',
        'Staff-only write access to determination fields is enforced by API permissions, not by asking nicely.',
      ],
      metrics: [
        'Time from referral to coordinator first look.',
        'Share of packets accepted by coordinators without rework.',
        'Criteria most often marked unclear (points at protocol wording worth clarifying).',
      ],
      failureModes: [
        'Consent document missing or expired: stop at intake and notify the coordinator, no exceptions.',
        'Protocol version changes mid-flight: criteria are read per version, and in-flight packets are re-screened against the version recorded at intake.',
        'Partial referrals: the missing-items list is explicit and the packet routes to the unclear queue, never to a guessed conclusion.',
      ],
    },
  },
  {
    id: 'r-health-prior-auth',
    slug: 'prior-authorization-packet-assembly',
    title: 'Prior authorization packet assembly',
    department: 'Operations',
    industry: 'Healthcare',
    bottleneck: 'Payer paperwork',
    summary:
      'Assemble prior authorization packets from the chart: required forms per payer, the documentation checklist, and what is still missing before submission. Staff submit; the agent makes sure nothing is missing when they do.',
    stack: ['Postgres', 'Gmail', 'Claude API', 'FHIR API'],
    trigger: 'A clinician orders a service that requires prior authorization.',
    tools: ['FHIR API or EHR export for chart data', 'Postgres for payer requirements', 'Gmail or payer portal for submission prep'],
    timeToValue: 'About 1 to 2 weeks',
    difficulty: 'project',
    steps: [
      { agent: 'Requirements reader', action: 'Look up the payer’s requirements for this service: forms, clinical criteria, documentation.', handoff: 'Hands the requirements checklist to the Gatherer.' },
      { agent: 'Gatherer', action: 'Pull the chart items that satisfy each requirement, citing where each came from.', handoff: 'Hands the sourced gather sheet to the Completeness checker.' },
      { agent: 'Completeness checker', action: 'Mark each requirement satisfied or missing with the specific gap named.', handoff: 'Hands the gap list to the Assembler.' },
      { agent: 'Assembler', action: 'Assemble the packet in submission order with a cover checklist; missing items block submission, not the assembly.', handoff: 'Staff review and submit through the payer portal.' },
    ],
    skill: `---
name: prior-auth-packet-assembly
description: Assemble prior authorization packets from the chart with a per-payer requirements checklist and explicit gaps. Staff submit; the agent prepares.
---

# Prior Authorization Packet Assembly

## When to use
- A service requires prior authorization and the packet is assembled by hand each time.
- Payer requirements differ enough that checklists get missed.

## Inputs
- Payer, service code and patient context (required).
- Payer requirement set for this service (required, stored and dated per payer).
- Chart access (required, read-only).

## Process
1. Look up the current requirement set for this payer and service, with its stored date.
2. Gather chart items per requirement, citing where each item came from.
3. Mark each requirement satisfied or missing, naming the specific gap.
4. Assemble the packet in submission order with a cover checklist on top.
5. Hand to staff for submission. If anything required is missing, the packet says so on page one.

## Outputs
- Packet in submission order with a cover checklist.
- Gap list naming every missing item and where it would come from.

## Tools and integrations
- FHIR API or EHR export: chart data, read-only.
- Postgres: payer requirement sets with stored dates.
- Gmail or portal prep: submission materials as drafts.

## Guardrails
- The agent never submits to a payer. Staff submit.
- Requirement sets are used as stored and dated; if the stored set is stale, the packet says so.
- Missing items are named precisely, never papered over with a summary that sounds complete.

## Examples
- "MRI authorization for payer Y." -> packet assembled, one imaging note missing, gap named on the cover.
- "Requirement set for payer Y is 90 days old." -> packet flagged for refresh before use.`,
    workflow: `{
  "name": "Prior authorization packet assembly",
  "version": 1,
  "trigger": { "type": "ehr_event", "event": "order_requires_prior_auth" },
  "steps": [
    { "id": "requirements", "agent": "Requirements reader", "uses": ["Postgres"], "action": "Load the dated requirement set for this payer and service." },
    { "id": "gather", "agent": "Gatherer", "uses": ["FHIR API", "Claude API"], "needs": ["requirements"], "action": "Pull chart items per requirement, citing where each came from." },
    { "id": "check", "agent": "Completeness checker", "uses": ["Postgres"], "needs": ["gather"], "action": "Satisfied or missing per requirement, naming the specific gap." },
    { "id": "assemble", "agent": "Assembler", "uses": ["Claude API"], "needs": ["check"], "action": "Packet in submission order with a cover checklist; gaps visible on page one." }
  ],
  "guardrails": ["staff submit, the agent never does", "requirement sets used as stored and dated", "gaps named precisely, never hidden in summaries"],
  "failure_modes": ["requirement set stale -> flag for refresh and hold submission, do not proceed on old requirements", "chart item missing -> gap on the cover, packet still assembled for review", "payer portal changes forms -> detect version mismatch and hold rather than submitting the wrong form"]
}`,
    blueprint: {
      architecture:
        'The order event starts the workflow. Requirements come from a Postgres table keyed by payer and service with a stored date and a freshness threshold: past the threshold, the packet is flagged for refresh instead of proceeding. Gathering reads the chart through a read-only FHIR connection and each item keeps its resource reference, so the completeness check is a set comparison in code. Assembly arranges items in submission order and puts the gap list on the cover. Submission itself remains a staff action in the payer portal.',
      guardrails: [
        'Freshness thresholds on requirement sets are enforced in code; stale sets block rather than degrade.',
        'Chart access is read-only and scoped to the minimum resources each requirement names.',
        'No submission path exists in the workflow at all: staff act in the portal.',
      ],
      metrics: [
        'Packets assembled with zero gaps at first pass.',
        'Time from order to packet ready for staff submission.',
        'Requirement sets flagged stale before use (should be rare once the refresh cadence is set).',
      ],
      failureModes: [
        'Payer requirement lookup fails: hold the packet in a pending queue with the payer named, never assemble from an empty requirement set.',
        'Two patients with similar identifiers: match on the full identifier from the order, never on name alone.',
        'Chart item exists but is unsigned: treat as missing with the gap naming the signature, not the document.',
      ],
    },
  },
]
