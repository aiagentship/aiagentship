"use client"

import { useState, useEffect } from "react"
import Link from "next/link"

const navLinks = [
  { label: "Systems", href: "#systems" },
  { label: "Workspaces", href: "#workspaces" },
  { label: "Infrastructure", href: "#infrastructure" },
  { label: "Services", href: "#services" },
  { label: "AI Ecosystem", href: "#ecosystem" },
  { label: "Case Studies", href: "#case-studies" },
  { label: "Insights", href: "#insights" },
  { label: "About", href: "#about" },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 16)
    window.addEventListener("scroll", handler)
    return () => window.removeEventListener("scroll", handler)
  }, [])

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-hairline bg-background/90 backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 flex items-center justify-between h-14">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-6 h-6 border border-foreground/20 rounded-sm flex items-center justify-center group-hover:border-foreground/60 transition-colors">
            <div className="w-2.5 h-2.5 bg-foreground rounded-[2px]" />
          </div>
          <span className="text-sm font-semibold tracking-tight text-foreground">
            AI Agentship
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-6" aria-label="Main navigation">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-xs font-medium text-muted-foreground hover:text-foreground transition-colors tracking-wide uppercase"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <div className="flex items-center gap-3">
          <a
            href="https://chat.aiagentship.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:flex items-center gap-2 bg-foreground text-background text-xs font-semibold px-4 py-2 rounded-sm hover:bg-foreground/90 transition-colors"
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-background/60 opacity-75" />
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-background/80" />
            </span>
            Chat with AI Agent
          </a>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden text-muted-foreground hover:text-foreground transition-colors p-1"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation"
          >
            <div className="flex flex-col gap-1.5 w-5">
              <span
                className={`block h-px bg-current transition-transform origin-center ${mobileOpen ? "rotate-45 translate-y-[7px]" : ""}`}
              />
              <span
                className={`block h-px bg-current transition-opacity ${mobileOpen ? "opacity-0" : ""}`}
              />
              <span
                className={`block h-px bg-current transition-transform origin-center ${mobileOpen ? "-rotate-45 -translate-y-[7px]" : ""}`}
              />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-hairline bg-background/95 backdrop-blur-md">
          <nav className="max-w-7xl mx-auto px-6 py-4 flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors py-1"
              >
                {link.label}
              </a>
            ))}
            <a
              href="https://chat.aiagentship.com"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 flex items-center justify-center gap-2 bg-foreground text-background text-sm font-semibold px-4 py-2.5 rounded-sm hover:bg-foreground/90 transition-colors"
            >
              Chat with AI Agent
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}
