"use client"

const JOTFORM_URL =
  "https://agent.jotform.com/019e120506a47a1491cf35b365634d500074/voice?embedMode=popup"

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
        <h2 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
          What AI worker would you like to ship first?
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground">
          Bring us the workflow you want handled. We&apos;ll help identify the right first AI worker and the harness required to make it useful.
        </p>
        <button
          type="button"
          onClick={openAgent}
          className="mt-8 inline-flex items-center justify-center rounded-sm bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          What AI worker would you like to ship first?
          <span aria-hidden="true" className="ml-2">→</span>
        </button>
      </div>
    </section>
  )
}
