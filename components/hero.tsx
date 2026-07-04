"use client"

import { useEffect, useRef, useState } from "react"

const CHAT_MESSAGES = [
  {
    role: "agent" as const,
    text: "Hey. I'm the AI Agent Operator. We build AI-native systems for your business. What department or operation needs to go agentic?",
    delay: 0,
  },
  {
    role: "user" as const,
    text: "Our sales and revenue team is manual chaos. Lots of back-and-forth, spreadsheets, Slack updates, no real-time visibility.",
    delay: 1200,
  },
  {
    role: "agent" as const,
    text: "Perfect entry point. We'd build you an agentic revenue operation — agentic landing pages, workflows, and agents that handle lead routing, qualification, and follow-ups automatically. Your team focuses on closing.",
    delay: 2600,
  },
  {
    role: "user" as const,
    text: "How does pricing work?",
    delay: 4400,
  },
  {
    role: "agent" as const,
    text: "We're productized services. You pick a department (revenue, ops, people) and tier (Starter, Growth, Scale). $1000–$3000/month depending on scope. Want to see packages?",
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
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,oklch(0.25_0_0/0.3),transparent)] pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-7xl w-full px-6 py-20 grid lg:grid-cols-2 gap-16 items-center">
        {/* Left */}
        <div className="flex flex-col gap-8">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 border border-hairline rounded-sm px-2.5 py-1 text-xs text-muted-foreground font-mono tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-foreground/50 inline-block" />
AI-NATIVE ERA — 2026
            </span>
          </div>

          <div className="flex flex-col gap-4">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-semibold tracking-tight leading-[1.05] text-balance text-foreground">
              Build Agentic Operations
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-xl text-pretty">
              We build agents, workflows, and integrations that turn your departments into agentic operations. Your team becomes agent operators. We start with people operations—then apply the same pattern everywhere.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href="https://chat.aiagentship.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2.5 bg-foreground text-background font-semibold text-sm px-6 py-3 rounded-sm hover:bg-foreground/90 transition-colors"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-background/50 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-background/80" />
              </span>
              Chat with AI Agent
            </a>
            <a
              href="#systems"
              className="flex items-center justify-center gap-2 border border-hairline text-foreground/80 hover:text-foreground hover:border-foreground/40 font-medium text-sm px-6 py-3 rounded-sm transition-colors"
            >
              Explore Systems
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>

          {/* Stats row */}
          <div className="flex flex-wrap gap-6 pt-2 border-t border-hairline">
            {[
              { value: "$1000", label: "Starting at / month" },
              { value: "2–3 wk", label: "Go-live timeline" },
              { value: "3", label: "Service tiers" },
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col gap-0.5">
                <span className="text-xl font-semibold text-foreground tracking-tight">{stat.value}</span>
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
                <span className="text-xs text-muted-foreground font-mono">chat.aiagentship.com</span>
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
              <button className="w-8 h-8 bg-foreground rounded-sm flex items-center justify-center hover:bg-foreground/90 transition-colors flex-shrink-0">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <path d="M2 7h10M8 3l4 4-4 4" stroke="oklch(0.08 0 0)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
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
