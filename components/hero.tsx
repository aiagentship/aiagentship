"use client"

import { useEffect, useRef, useState } from "react"

const CHAT_MESSAGES = [
  {
    role: "agent" as const,
    text: "A stronger model is not enough. Performance comes from the harness around it: the context, tools, instructions, skills, and feedback loops that turn capability into business execution.",
    delay: 0,
  },
  {
    role: "user" as const,
    text: "What happens when the next model arrives?",
    delay: 1200,
  },
  {
    role: "agent" as const,
    text: "Models keep upgrading, but capability alone does not redesign an organization. Teams need clear roles, decision rights, workflows, tools, and governance that make human-agent collaboration work.",
    delay: 2600,
  },
  {
    role: "user" as const,
    text: "So we teach them how we work before they execute?",
    delay: 4400,
  },
  {
    role: "agent" as const,
    text: "Your harness stays. Swap in the stronger model, and it inherits the context, tools, skills, and operating logic already built around your business.",
    delay: 5800,
  },
]

function ChatBubble({
  role,
  text,
  visible,
}: {
  role: "agent" | "user"
  text: string
  visible: boolean
}) {
  return (
    <div
      className={`flex gap-2.5 transition-all duration-500 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
      } ${role === "user" ? "flex-row-reverse" : ""}`}
    >
      {role === "agent" && (
        <div className="flex-shrink-0 w-6 h-6 rounded-sm bg-foreground/10 border border-hairline flex items-center justify-center mt-0.5">
          <div className="w-2 h-2 rounded-[2px] bg-foreground/70" />
        </div>
      )}
      <div
        className={`max-w-[78%] px-3 py-2 rounded-sm text-xs leading-relaxed ${
          role === "agent"
            ? "bg-surface border border-hairline text-foreground/90"
            : "bg-foreground/10 border border-hairline text-foreground/80"
        }`}
      >
        {text}
      </div>
    </div>
  )
}

export function Hero() {
  const [visibleMessages, setVisibleMessages] = useState<number[]>([])
  const timeoutsRef = useRef<ReturnType<typeof setTimeout>[]>([])

  useEffect(() => {
    CHAT_MESSAGES.forEach((msg, i) => {
      const t = setTimeout(() => {
        setVisibleMessages((prev) => [...prev, i])
      }, msg.delay + 400)
      timeoutsRef.current.push(t)
    })
    return () => timeoutsRef.current.forEach(clearTimeout)
  }, [])

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-14">
      {/* Grid background */}
      <div className="absolute inset-0 grid-dot-bg opacity-40 pointer-events-none" />
      {/* Subtle vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(222,115,86,0.1),transparent)] pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-7xl w-full px-6 py-20 grid lg:grid-cols-2 gap-16 items-center">
        {/* Left */}
        <div className="flex flex-col gap-8">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 border border-hairline rounded-sm px-2.5 py-1 text-xs text-accent font-mono tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-accent inline-block" />
HARNESSOPS · HARNESS SETUP
            </span>
          </div>

          <div className="flex flex-col gap-4">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-semibold tracking-tight leading-[1.05] text-balance text-foreground">
              Build the <span className="text-accent">Harness</span> your AI deserves.
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-xl text-pretty">
              Models are becoming a fast-moving commodity. Your advantage is the harness around them: the context they receive, the tools they can call, the instructions that shape judgment, and the orchestration that turns capability into performance. We design and build that operating layer so every new model can perform closer to its ceiling inside your business.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href="https://calendly.com/chat-aiagentship/30min"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2.5 bg-accent text-accent-foreground font-semibold text-sm px-6 py-3 rounded-sm hover:bg-accent/90 transition-colors"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-background/50 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-background/80" />
              </span>
Book Your Harness Audit Call
            </a>
            <a
              href="https://calendly.com/chat-aiagentship/30min"
              className="flex items-center justify-center gap-2 border border-hairline text-foreground/80 hover:text-foreground hover:border-foreground/40 font-medium text-sm px-6 py-3 rounded-sm transition-colors"
            >
              Book Your Harness Audit Call
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>

          {/* Stats row */}
          <div className="flex flex-wrap gap-6 pt-2 border-t border-hairline">
            {[
              { value: "01", label: "Harness architecture" },
              { value: "04", label: "Core control layers" },
              { value: "∞", label: "Model upgrades" },
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col gap-0.5">
                <span className="text-xl font-semibold text-accent tracking-tight">{stat.value}</span>
                <span className="text-xs text-muted-foreground">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right — Chat preview */}
        <div className="relative">
          <div className="relative border border-hairline rounded-lg overflow-hidden bg-surface shadow-2xl">
            {/* Chat header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-hairline bg-card">
              <div className="flex items-center gap-2.5">
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-foreground/10" />
                  <div className="w-2.5 h-2.5 rounded-full bg-foreground/10" />
                  <div className="w-2.5 h-2.5 rounded-full bg-foreground/10" />
                </div>
                <span className="text-xs text-muted-foreground font-mono">harnessops.aiagentship.com</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-foreground/30" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-foreground/60" />
                </span>
                <span className="text-xs text-muted-foreground">Live</span>
              </div>
            </div>

            {/* Messages */}
            <div className="p-4 flex flex-col gap-3 min-h-[320px]">
              {CHAT_MESSAGES.map((msg, i) => (
                <ChatBubble
                  key={i}
                  role={msg.role}
                  text={msg.text}
                  visible={visibleMessages.includes(i)}
                />
              ))}
            </div>

            {/* Input bar */}
            <div className="border-t border-hairline px-4 py-3 flex items-center gap-2 bg-card">
              <div className="flex-1 h-8 bg-input rounded-sm border border-hairline flex items-center px-3">
                <span className="text-xs text-text-dim animate-pulse">Describe your operational challenge...</span>
              </div>
              <button className="w-8 h-8 bg-accent rounded-sm flex items-center justify-center hover:bg-accent/90 transition-colors flex-shrink-0">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <path d="M2 7h10M8 3l4 4-4 4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>
          </div>

          {/* Floating badge */}
          <div className="absolute -bottom-4 -left-4 bg-card border border-hairline rounded-sm px-3 py-2 flex items-center gap-2 shadow-lg">
            <div className="w-1.5 h-6 bg-foreground/20 rounded-full overflow-hidden">
              <div className="w-full h-3/4 bg-foreground/60 rounded-full" />
            </div>
            <div>
              <p className="text-xs font-medium text-foreground">Operational Audit</p>
              <p className="text-xs text-muted-foreground">Active session</p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground/50">
        <div className="w-px h-10 bg-gradient-to-b from-transparent via-foreground/20 to-transparent" />
        <span className="text-xs tracking-widest uppercase font-mono">Scroll</span>
      </div>
    </section>
  )
}
