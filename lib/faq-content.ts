export const HOME_FAQS = [
  {
    q: 'Can’t we just use ChatGPT or Claude directly?',
    a: 'You can, but raw models lack memory and guardrails. If you use ChatGPT, your team still has to manually upload every file, re-paste your company rules every time, and verify the math. The Company Harness automates the ingestion, enforces your rules deterministically, and provides an audit trail. You are paying for the governed workflow, not just the text generation. You still use ChatGPT or Claude or Grok Build, but they run the business instead of you running them.',
  },
  {
    q: 'Do we need to migrate our data to a new platform?',
    a: 'No. The Company Harness lives on top of the tools your team already trusts: Google Drive, Notion, Slack, CRM. Your data stays in your infrastructure. Zero forced migration.',
  },
  {
    q: 'What happens if the AI makes a mistake?',
    a: 'Every high-stakes action pauses at a Human-in-the-Loop Approval Gate in Slack or Telegram. Because we use bounding-box citations, your team can verify the AI’s reasoning in seconds before clicking Approve.',
  },
  {
    q: 'How do the agents get better over time?',
    a: 'Every human approval, edit, rejection, exception flag, and edge-case override is captured into SKILL.md and the golden evaluation set. The next run is calibrated against those examples, so accuracy compounds instead of resetting.',
  },
] as const
