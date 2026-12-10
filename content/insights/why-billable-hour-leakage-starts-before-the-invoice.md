---
title: "Why billable hour leakage starts before the invoice"
description: "Most revenue leakage is created between doing the work and recording it. Here are the three points to instrument first."
date: "2026-12-10"
category: "Billable Hours"
tags: [time capture, invoicing, collections]
author: "AI Agentship"
---

## Quick answer

Billable hour leakage usually starts long before an invoice is sent. It starts when work is performed outside the system of record, when a scope change is absorbed without a change record, and when an approval sits in a chat thread instead of a queue. By the time billing runs, the missing revenue is already invisible.

## The invoice is the last place you can see it

A late invoice is a symptom. The cause is upstream.

A partner takes a call. A manager answers a quick question in Slack. A junior reworks a deliverable for the third time. The client is happy, the work is real, and none of it lands in a record that billing can read. At month end, someone reconstructs the story from memory and rounds down.

That is not a discipline problem. It is an instrumentation problem. The firm never gave the work a place to land.

## Three places to instrument first

**1. The request.** Every client ask should become a record with an owner, a source, and a timestamp. If requests arrive by email, Slack, phone, and portal, the first agent job is intake: capture it once, classify it, and route it. You cannot bill what you never recorded.

**2. The scope boundary.** When a request crosses the approved scope, the decision should be visible while the work is happening, not after the client complains. A change record with the SOW clause, the effort estimate, and the approver turns a quiet favor into a priced decision.

**3. The handoff.** Work stalls between sales and delivery, delivery and client approval, and delivery and billing. Each handoff needs a named owner, a due date, and a status that leadership can see without asking a person.

## What the numbers look like when you fix it

You do not need perfect time entry. You need enough evidence to reconcile three things:

- Hours delivered, from the project record.
- Hours approved, from the scope and change record.
- Hours invoiced, from the billing system.

When those three disagree, you have found the leak. The gap is the conversation. It might be a write down, a missing change order, a late timesheet, or an uncollected receivable. Each has a different fix.

## A practical first week

- Pick one client and one active engagement.
- Pull the last 30 days of requests, threads, and deliverables.
- Mark every item that is not in the SOW.
- Price those items at your real rate.
- Decide, with the client, which ones become a change order.

That exercise usually produces a number that is uncomfortable enough to justify a system. It also produces the training examples the first agent needs.

## Where agents fit

An Expert Agent does not replace the partner's judgment. It keeps the record complete: it reads the threads, compares them to the signed scope, drafts the change note, and sends an approval card to Slack or Telegram. A human decides. The decision is logged. The next run is calibrated on that decision.

Start with the [Billable Hour Leak Diagnostic](/diagnostics/billable-hour-leak) to size the gap, then read how the [Company Harness](/company-harness) keeps the approval and the evidence together.
