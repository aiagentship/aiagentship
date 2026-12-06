import Link from 'next/link'

export function CompanyHarnessDeployment({ niche, harnessName }: { niche: string; harnessName: string }) {
  return (
    <section className="!py-8" aria-labelledby="company-harness-deployment-h">
      <div className="glass-panel glass-strong p-8">
        <span className="section-eyebrow">Company Harness Deployment</span>
        <h2 id="company-harness-deployment-h" className="mt-3">Start with one high-value Domain-Trained Expert Agent workflow inside your Company Harness.</h2>
        <p className="mt-4 max-w-3xl leading-relaxed text-muted-foreground">
          Start with one high-value workflow. Scale to a company-wide knowledge workforce. We install a company operating system inside your existing stack: Company Brain, Role-Specific Skills Pack, Governed MCP Tool Mesh, Sandboxed Agent Computer, and Slack & Telegram approval gates. A role-specific Domain-Trained Expert Agent handles repeatable daily work 24/7 with cited evidence, numeric checks, evaluation, and cost tracking while your team keeps control.
        </p>
        <p className="mt-4 max-w-3xl leading-relaxed text-muted-foreground">
          The harness researches {niche.toLowerCase()} pain, evidence, and workflows inside {niche}, then prepares cited Domain-Trained Expert Agent output for approval. Its specialized document-reconciliation module can be added as the ADP Document Harness inside Company Harness for high-volume documents, evidence, and reconciliation. AI Departments, not AI Employees.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/harness-audit" className="glass-button glass-button--primary">Take the 60s Company Harness Audit</Link>
          <Link href="/document-audit" className="glass-button">Run 60s Document Workflow Audit</Link>
        </div>
      </div>
    </section>
  )
}
