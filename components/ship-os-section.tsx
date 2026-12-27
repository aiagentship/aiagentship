import { SITE_CTA_URL } from '@/lib/site-content'
import { Brain, MessagesSquare, Workflow, TrendingUp } from "lucide-react"

const MODULES = [
  {
    icon: Brain,
    name: "Company Brain",
    os: "Permissioned Firm Memory",
    tagline: "Markdown and graph memory over your Drive, Notion, Slack, and transcripts",
    points: ["Zero migration", "Permissioned, version-controlled", "Shared by every Agent Job"],
  },
  {
    icon: MessagesSquare,
    name: "Company Harness",
    os: "Governed Runtime",
    tagline: "8-layer harness where Agent Jobs run with approval gates",
    points: ["Sandboxed compute", "Deterministic verification", "Slack & Telegram gates"],
  },
  {
    icon: Workflow,
    name: "Agent Factory",
    os: "Role Minting Engine",
    tagline: "Mints, evaluates, and retrains domain-trained Agent Jobs",
    points: ["SKILL.md playbooks", "Golden eval sets", "HITL feedback loops"],
  },
  {
    icon: TrendingUp,
    name: "Agent Jobs",
    os: "Governed Digital Roles",
    tagline: "Deployed at your throughput bottleneck",
    points: ["Input Recovery Analyst", "Scope-Guard Associate", "Billing Readiness Officer"],
  },
]

const STEPS = [
  {
    step: "01",
    title: "Diagnose the Bottleneck",
    description: "Run the free AI-Native Ops Diagnostics. It scores your internal systems and client-facing operation, names the weaker half, and points to the first Agent Job to deploy.",
  },
  {
    step: "02",
    title: "Map the Constraint",
    description: "We agree on the baseline: where work stalls, what repeats, what it costs, and which Agent Job fixes it first.",
  },
  {
    step: "03",
    title: "Install & Mint",
    description: "We deploy the Company Brain and Agent Factory in your environment and mint the first Agent Job at your bottleneck, with approval gates on every high-stakes action.",
  },
  {
    step: "04",
    title: "Operate & Scale",
    description: "You run it yourself, or we run your delivery as your Forward-Deployed Systems Design Firm—with an SLA and monthly capacity commitment.",
  },
]

const WORKFLOW_TIERS = [
  {
    name: "Company Brain",
    description: "Permissioned firm memory every Agent Job reads from",
    details: "Structured Markdown and graph memory synced from Drive, Notion, Slack, and transcripts—zero forced migration.",
    outcome: "Every Agent Job operates from verified firm truth.",
  },
  {
    name: "Company Harness",
    description: "Governed runtime where Agent Jobs execute",
    details: "8-layer harness with sandboxed compute, Model Router, Precision RAG, deterministic verification, and FinOps guardrails.",
    outcome: "Controlled, auditable Agent Job execution.",
  },
  {
    name: "Agent Factory",
    description: "Role minting engine for governed digital roles",
    details: "Mints, benchmarks, versions, and deploys Agent Jobs from shared Company Brain context and SKILL.md blueprints.",
    outcome: "Domain-trained Agent Jobs at your bottleneck.",
  },
]

export function ShipOsSection() {
  return (
    <section id="ship-os" className="relative py-24 px-6 border-t border-hairline">
      <div className="mx-auto max-w-7xl flex flex-col gap-16">
        {/* Header */}
        <div className="flex flex-col gap-6 max-w-2xl">
          <p className="text-sm font-mono tracking-widest uppercase text-accent font-semibold">
            Throughput Engineering · Agent Jobs
          </p>
          <h2 className="text-4xl sm:text-6xl font-semibold tracking-tight leading-[1.05] text-balance text-foreground">
            We Install the Company Brain, Company Harness, and Agent Factory Inside Your Firm
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed text-pretty">
            A Forward-Deployed Architect embeds with your firm, identifies the single operational bottleneck capping your capacity, and installs an owned Company Brain, Company Harness, and Agent Factory—minting domain-trained Agent Jobs to clear that constraint.
          </p>
        </div>

        {/* 4 Module cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {MODULES.map((mod) => {
            const Icon = mod.icon
            return (
              <div key={mod.name} className="glass-panel glass-interactive hover:bg-surface transition-colors p-6 flex flex-col gap-4 group">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 border border-hairline rounded-2xl flex items-center justify-center group-hover:border-foreground/40 transition-colors">
                    <Icon className="w-5 h-5 text-foreground" strokeWidth={1.5} />
                  </div>
                  <span className="glass-chip text-xs font-mono text-muted-foreground border border-hairline rounded-full px-1.5 py-0.5">
                    {mod.os}
                  </span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground">{mod.name}</h3>
                  <p className="text-sm text-muted-foreground mt-1 leading-relaxed">{mod.tagline}</p>
                </div>
                <div className="mt-auto flex flex-col gap-1.5 pt-3 border-t border-hairline">
                  {mod.points.map((p) => (
                    <div key={p} className="flex items-center gap-2">
                      <div className="w-1 h-1 rounded-full bg-foreground/30 flex-shrink-0" />
                      <span className="text-xs text-muted-foreground">{p}</span>
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>

        {/* How it works */}
        <div className="flex flex-col gap-8">
          <div className="max-w-2xl">
            <p className="text-sm font-mono tracking-widest uppercase text-muted-foreground mb-3">How it works</p>
            <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground text-balance">
              From capacity ceiling to owned throughput system
            </h3>
          </div>
          <div className="grid md:grid-cols-4 gap-4">
            {STEPS.map((s) => (
              <div key={s.step} className="glass-panel glass-interactive p-6 flex flex-col gap-3">
                <span className="text-3xl font-mono font-semibold text-foreground/20 tabular-nums">{s.step}</span>
                <h4 className="text-base font-semibold text-foreground">{s.title}</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">{s.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Service access tiers - Workflow */}
        <div className="flex flex-col gap-8">
          <div className="max-w-2xl">
            <p className="text-sm font-mono tracking-widest uppercase text-muted-foreground mb-3">The stack we install</p>
            <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground text-balance">
              Three-Layer Agent Infrastructure
            </h3>
          </div>
          
          {/* Workflow diagram */}
          <div className="grid md:grid-cols-3 gap-4">
            {WORKFLOW_TIERS.map((tier) => (
              <div key={tier.name} className="glass-panel glass-interactive border border-hairline  hover:bg-surface transition-colors p-6 flex flex-col gap-4">
                <div className="flex flex-col gap-2">
                  <h4 className="text-lg font-semibold text-accent">{tier.name}</h4>
                  <p className="text-sm font-mono text-muted-foreground">{tier.description}</p>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">{tier.details}</p>
                <div className="pt-3 border-t border-hairline mt-auto">
                  <p className="text-sm text-accent font-medium">{tier.outcome}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Footer description */}
          <div className="border-t border-hairline pt-6">
            <p className="text-sm text-muted-foreground leading-relaxed">
              The Agent Factory mints Agent Jobs from human edits (Approve · Edit · Reject in Slack/Telegram → SKILL.md + golden eval sets). Every correction trains the next run. Accuracy compounds.
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="glass-panel glass-interactive flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 border border-hairline   p-8">
          <div className="max-w-xl">
                <h3 className="text-xl font-semibold text-foreground">Ready to clear your throughput bottleneck?</h3>
            <p className="text-sm text-muted-foreground mt-1 leading-relaxed">
              Book a Throughput Engineering scoping call. We diagnose, map, and install your first Agent Job in two weeks.
            </p>
          </div>
          <a
            href={SITE_CTA_URL} data-cta="primary"
            target="_blank"
            rel="noopener noreferrer"
            className="glass-button glass-button--primary"
          >
Book a Scoping Call
          </a>
        </div>
      </div>
    </section>
  )
}
