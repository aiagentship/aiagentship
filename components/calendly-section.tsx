import Script from "next/script"

export function CalendlySection() {
  return (
    <section id="calendly" className="border-t border-hairline bg-card/30 px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="mb-4 text-xs font-mono uppercase tracking-[0.2em] text-accent">Start the conversation</p>
          <h2 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            What AI worker would you hire first?
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground">
            Bring us the workflow you want handled. We&apos;ll help identify the right first AI worker and the harness required to make it useful.
          </p>
        </div>

        <div
          className="mx-auto max-w-5xl overflow-hidden rounded-sm border border-hairline bg-background shadow-sm"
          data-webmcp-action="open-organization-booking"
          data-webmcp-name="What AI worker would you hire first?"
          data-webmcp-description="Open the embedded Calendly booking experience for an AI-Native Organization Design conversation."
          data-webmcp-url="https://calendly.com/chat-aiagentship/30min"
        >
          <div
            className="calendly-inline-widget min-w-[320px]"
            data-url="https://calendly.com/chat-aiagentship/30min"
            style={{ minWidth: "320px", height: "700px" }}
          />
        </div>
      </div>
      <Script src="https://assets.calendly.com/assets/external/widget.js" strategy="lazyOnload" />
    </section>
  )
}
