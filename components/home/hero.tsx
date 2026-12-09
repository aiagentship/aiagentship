import Link from 'next/link'
import { BRAND, CTAS, AUDIT_SECTION, THREE_AUDIENCES } from '@/lib/offer'

export function Hero() {
  return (
    <section className="hero-section">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_.95fr]">
          <div>
            <span className="layer-tag">
              <span className="layer-dot" />
              {BRAND.heroEyebrow}
            </span>
            <h1 className="hero-title mt-6">{BRAND.headline}</h1>
            <p className="mt-7 max-w-xl text-lg text-muted-foreground">{BRAND.subheadline}</p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link href={CTAS.primary.url} className="glass-button glass-button--primary">
                {CTAS.primary.label}
              </Link>
              <Link href={CTAS.secondary.url} className="glass-button">
                {CTAS.secondary.label}
              </Link>
            </div>

            <div className="glass-panel glass-inset mt-8 max-w-xl p-5">
              <form action="/audits/revenue/billable-hour-leak" method="get" className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <label htmlFor="hero-audit-url" className="sr-only">
                  {AUDIT_SECTION.inputLabel}
                </label>
                <input
                  id="hero-audit-url"
                  name="url"
                  type="text"
                  inputMode="url"
                  required
                  placeholder={AUDIT_SECTION.placeholder}
                  className="glass-input min-w-0 flex-1 px-4 py-3 text-[15px] w-full"
                />
                <button type="submit" className="glass-button glass-button--primary whitespace-nowrap w-full sm:w-auto">
                  Audit my website
                </button>
              </form>
              <p className="mt-3 text-[13px] text-text-dim">{AUDIT_SECTION.heroMicrocopy}</p>
            </div>

            <p className="mt-7 max-w-xl text-[13.5px] leading-relaxed text-text-dim">{BRAND.proofLine}</p>
          </div>

          {/* Three-layer interface: human web / AI context / agent tools */}
          <div className="layer-stack hidden lg:block" aria-hidden="true">
            {THREE_AUDIENCES.map((layer, index) => (
              <div
                key={layer.id}
                className={`layer-card glass-interactive ${
                  layer.id === 'humans'
                    ? 'layer-card--human'
                    : layer.id === 'assistants'
                      ? 'layer-card--ai'
                      : 'layer-card--agent'
                }`}
                style={{ marginLeft: index * 14 }}
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="layer-tag">
                    <span className="layer-dot" />
                    {layer.layer}
                  </span>
                  <span className="text-[11px] font-semibold tracking-wide opacity-60">{layer.label}</span>
                </div>
                {layer.id === 'humans' && <HumanLayerPreview />}
                {layer.id === 'assistants' && <AssistantLayerPreview />}
                {layer.id === 'agents' && <AgentLayerPreview />}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function HumanLayerPreview() {
  return (
    <div className="mt-4">
      <div className="glass-inset p-4">
        <div className="h-2.5 w-2/3 rounded-full" style={{ background: 'rgba(232,163,23,.45)' }} />
        <div className="mt-2.5 h-2 w-full rounded-full" style={{ background: 'rgba(138,154,148,.3)' }} />
        <div className="mt-1.5 h-2 w-5/6 rounded-full" style={{ background: 'rgba(138,154,148,.3)' }} />
        <div className="mt-4 flex gap-2">
          <span className="glass-chip" style={{ color: '#0F3D3E', background: 'rgba(232,163,23,.25)' }}>
            Get an Agent-Ready Audit
          </span>
          <span className="glass-chip">See the Demo</span>
        </div>
      </div>
      <p className="mt-3 text-[12.5px] leading-relaxed text-text-dim">{THREE_AUDIENCES[0].summary}</p>
    </div>
  )
}

function AssistantLayerPreview() {
  return (
    <div className="mt-4">
      <div className="agent-terminal rounded-2xl p-4" style={{ background: 'rgba(255,253,248,.55)', border: '1px solid var(--hairline)' }}>
        <div className="agent-line">
          <span className="t-key" style={{ color: '#5F706A' }}>assistant</span>
          <span className="t-val" style={{ color: '#16211F' }}>
            &quot;AI Agentship builds Agentic Funnels, premium sites for humans with structured context for AI.&quot;
          </span>
        </div>
        <div className="agent-line mt-2">
          <span className="t-dim" style={{ color: '#64756E' }}>source</span>
          <span style={{ color: '#2A8C82' }}>/company.md · /services.md</span>
        </div>
      </div>
      <p className="mt-3 text-[12.5px] leading-relaxed text-text-dim">{THREE_AUDIENCES[1].summary}</p>
    </div>
  )
}

function AgentLayerPreview() {
  return (
    <div className="mt-4">
      <div className="agent-terminal rounded-2xl p-4" style={{ background: 'rgba(13,32,30,.62)', border: '1px solid rgba(42,140,130,.4)' }}>
        <div className="agent-line">
          <span className="t-cmd">$</span>
          <span className="t-val">get_pricing &#123; &quot;plan&quot;: &quot;build&quot; &#125;</span>
        </div>
        <div className="agent-line">
          <span className="t-dim">→</span>
          <span className="t-val">&#123; &quot;price&quot;: &quot;From $2,500&quot;, &quot;type&quot;: &quot;project fee&quot; &#125;</span>
        </div>
        <div className="agent-line mt-1.5">
          <span className="t-dim">status</span>
          <span className="t-cmd">read-only · human approval required for actions</span>
        </div>
      </div>
      <p className="mt-3 text-[12.5px] leading-relaxed" style={{ color: 'rgba(160,205,195,.85)' }}>
        {THREE_AUDIENCES[2].summary}
      </p>
    </div>
  )
}
