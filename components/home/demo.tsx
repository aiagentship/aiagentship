import Link from 'next/link'
import { DEMO, GUARDRAILS } from '@/lib/offer'
import { JotformAgent } from '@/components/jotform-agent'

export function DemoSection() {
  return (
    <section id="demo" aria-labelledby="demo-h">
      <div className="mx-auto max-w-7xl px-6">
        <div className="section-head">
          <span className="section-eyebrow">Live proof</span>
          <h2 id="demo-h">{DEMO.h2}</h2>
          <p>{DEMO.body}</p>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          {DEMO.features.map((feature) => (
            <div key={feature.n} className="glass-panel glass-interactive p-7">
              <span className="process-num mb-4" aria-hidden="true">
                {String(feature.n).padStart(2, '0')}
              </span>
              <h3 className="text-lg font-semibold">{feature.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{feature.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1.1fr_.9fr]">
          <JotformAgent />

          <div className="grid gap-6">
            {/* MCP tool layer */}
            <div className="glass-panel p-7">
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-lg font-semibold">MCP tool layer</h3>
                <span className="status-pill status-pill--pass">Read-only</span>
              </div>
              <p className="mt-3 text-[14.5px] leading-relaxed text-muted-foreground">
                Safe tools compatible agents can call to retrieve approved information.
              </p>
              <div className="agent-terminal mt-5 rounded-2xl p-4" style={{ background: 'rgba(31,29,26,.92)' }}>
                {DEMO.mcpTools.map((tool) => (
                  <div key={tool} className="agent-line">
                    <span className="t-cmd">→</span>
                    <span className="t-val">{tool}</span>
                  </div>
                ))}
              </div>
              <Link href="/agents" className="glass-button mt-5 w-full">
                Explore the agent layer
              </Link>
            </div>

            {/* WebMCP + HITL */}
            <div className="glass-panel p-7">
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-lg font-semibold">WebMCP</h3>
                <span className="status-pill status-pill--pass">Agentic Web Standard</span>
              </div>
              <p className="mt-3 text-[14.5px] leading-relaxed text-muted-foreground">
                A standard deliverable that turns the site into an executable interface for compatible browser
                agents, with human approval on every sensitive action. Core site functionality never depends on it.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {DEMO.webmcpTools.map((tool) => (
                  <span key={tool} className="glass-chip" style={{ fontFamily: 'var(--font-geist-mono)' }}>
                    {tool}
                  </span>
                ))}
              </div>
              <div className="mt-5 rounded-2xl p-4" style={{ background: 'rgba(120,80,32,.08)', border: '1px solid rgba(120,80,32,.16)' }}>
                <p className="text-[13px] leading-relaxed" style={{ color: '#6b4a1a' }}>
                  <strong>Human-in-the-loop:</strong> {GUARDRAILS.hitlNote}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Markdown layer strip */}
        <div className="glass-panel mt-6 p-7">
          <h3 className="text-lg font-semibold">AI-readable company context</h3>
          <p className="mt-2 text-[15px] text-muted-foreground">
            Published machine-readable files, live on this site right now.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {DEMO.markdownFiles.map((file) => (
              <Link key={file} href={file} className="glass-chip hover:bg-white/50" style={{ fontFamily: 'var(--font-geist-mono)' }}>
                {file}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
