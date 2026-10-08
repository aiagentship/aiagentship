"use client"

const JOTFORM_URL =
  "https://whop.com/ai-agentship-com/intelligent-systems-pro"

export function JotformAgentSection() {
  function openAgent() {
    const parentURL = encodeURIComponent(window.top?.location.href ?? window.location.href)
    window.open(
      `${JOTFORM_URL}&parentURL=${parentURL}`,
      "jotform-agent",
      "scrollbars=yes,toolbar=no,width=700,height=500,top=" +
        (window.outerHeight / 2 - 250) +
        ",left=" +
        (window.outerWidth / 2 - 350),
    )
  }

  return (
    <section id="start" className="border-t border-hairline bg-card/30 px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-3xl text-center">
        <p className="mb-4 text-xs font-mono uppercase tracking-[0.2em] text-accent">Start the conversation</p>
        <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          Get your free Intelligent Systems OS
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground">
          Bring us the workflow you want handled. We&apos;ll help identify the right first AI worker and the harness required to make it useful.
        </p>
        <button
          type="button"
          onClick={openAgent}
          className="mt-8 inline-flex items-center justify-center rounded-sm bg-primary px-5 py-2.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          Get your free Intelligent Systems OS
        </button>
      </div>
    </section>
  )
}
