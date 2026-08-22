"use client"

import { useState } from "react"

const AI_SUMMARY = `# AI Agentship

AI Agentship trains AI agents on how organizations actually work. Its governed Knowledge Systems encode agent rules, business rules, workflows, and decision trees so Operator Agents can execute real operational work reliably.

Core insight: models keep upgrading and changing, but Knowledge Systems make execution stable, consistent, and auditable.

Services:
- Organizational Knowledge Systems
- AgentOps governance and integration
- Workflow and decision-tree mapping
- MCP, API, CRM, database, email, and Slack integrations
- Custom agent training for multiple teams

Learn more: https://aiagentship.com/agents.txt
Developer resources: https://aiagentship.com/developers
Contact: https://aiagentship.com/#contact`

export function CopyForAI() {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle")

  async function copySummary() {
    try {
      await navigator.clipboard.writeText(AI_SUMMARY)
      setStatus("copied")
      window.setTimeout(() => setStatus("idle"), 2400)
    } catch {
      setStatus("failed")
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <button
        type="button"
        onClick={copySummary}
        className="inline-flex items-center gap-2 border border-hairline bg-card px-4 py-2 text-xs font-semibold text-foreground rounded-sm hover:border-foreground/40 transition-colors"
        aria-describedby="copy-for-ai-status"
      >
        <span aria-hidden="true">&lt;/&gt;</span>
        Copy for AI
      </button>
      <a href="/index.md" className="text-xs text-muted-foreground underline underline-offset-4 hover:text-foreground">
        View Markdown
      </a>
      <span id="copy-for-ai-status" role="status" aria-live="polite" className="text-xs text-muted-foreground">
        {status === "copied" ? "Copied clean Markdown" : status === "failed" ? "Copy unavailable — use View Markdown" : ""}
      </span>
    </div>
  )
}
