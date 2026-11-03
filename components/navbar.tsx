'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import { SITE_CONSULTATION_URL } from '@/lib/site-content'

const navLinks = [
  { label: 'Research Intelligence', href: '/#research-intelligence' },
  { label: 'How It Works', href: '/#how-it-works' },
  { label: 'Use Cases', href: '/#use-cases' },
  { label: 'Trust & Governance', href: '/#trust-governance' },
  { label: 'Pricing', href: '/#pricing' },
  { label: 'Guides', href: '/guides' },
  { label: 'About', href: '/about' },
]

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1024px)')
    const resize = () => { if (desktop.matches) setMobileOpen(false) }
    desktop.addEventListener('change', resize)
    return () => desktop.removeEventListener('change', resize)
  }, [])

  useEffect(() => {
    if (!mobileOpen) return
    const close = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setMobileOpen(false)
      toggleRef.current?.focus()
    }
    window.addEventListener('keydown', close)
    return () => window.removeEventListener('keydown', close)
  }, [mobileOpen])

  return (
    <header className="fixed top-0 inset-x-0 z-50">
      <div className="glass-panel glass-strong glass-nav">
        <div className="flex items-center justify-between gap-3 h-[72px] px-5 sm:px-6">
          <Link href="/" aria-label="AI Agentship home" className="flex items-center gap-3 shrink-0">
            <img src="/logo.png" alt="" width={30} height={30} className="rounded-full" />
            <span className="text-sm sm:text-base font-semibold tracking-tight">AI Agentship</span>
          </Link>
          <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
            {navLinks.map(link => <Link key={link.href} href={link.href} className="nav-link">{link.label}</Link>)}
          </nav>
          <div className="flex items-center gap-2">
            <a href={SITE_CONSULTATION_URL} data-cta="primary" target="_blank" rel="noopener noreferrer" className="glass-button glass-button--primary hidden sm:inline-flex max-w-[22rem]" aria-label="Discuss a Managed Research Intelligence System">
              Discuss a Managed Research Intelligence System<ArrowUpRight size={15} aria-hidden="true" />
            </a>
            <button ref={toggleRef} type="button" className="glass-button lg:hidden !p-2 !min-h-11 w-11" onClick={() => setMobileOpen(open => !open)} aria-label="Open navigation" aria-expanded={mobileOpen} aria-controls="mobile-navigation">
              {mobileOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
            </button>
          </div>
        </div>
        {mobileOpen && <nav id="mobile-navigation" aria-label="Mobile navigation" className="glass-mobile-menu lg:hidden flex flex-col gap-1">
          {navLinks.map(link => <Link key={link.href} href={link.href} onClick={() => setMobileOpen(false)} className="nav-link">{link.label}</Link>)}
          <a href={SITE_CONSULTATION_URL} data-cta="primary" target="_blank" rel="noopener noreferrer" className="glass-button glass-button--primary" onClick={() => setMobileOpen(false)}>Discuss a Managed Research Intelligence System</a>
        </nav>}
      </div>
    </header>
  )
}
