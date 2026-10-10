'use client'

import { useEffect, useRef } from 'react'

export function GlassEffects() {
  const glowRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const glow = glowRef.current
    if (!glow) return
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const eligiblePointer = window.matchMedia('(hover: hover) and (pointer: fine)')
    let pointerCleanup = () => {}
    let observer: IntersectionObserver | undefined
    const configure = () => {
      pointerCleanup()
      observer?.disconnect()
      glow.style.opacity = '0'
      if (!reducedMotion.matches && 'IntersectionObserver' in window) {
        observer = new IntersectionObserver(entries => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue
            entry.target.classList.add('section-reveal')
            observer?.unobserve(entry.target)
          }
        }, { threshold: 0.08 })
        document.querySelectorAll('main > section:not(.hero-section):not(.trust-strip):not(.section-reveal)').forEach(section => observer?.observe(section))
      }
      if (reducedMotion.matches || !eligiblePointer.matches) return
      let x = -600, y = -600, targetX = -600, targetY = -600
      let frame = 0
      let started = false
      let panel: HTMLElement | null = null
      const resetPanel = () => {
        if (!panel) return
        for (const key of ['--rx', '--ry', '--mx', '--my', '--sheen']) panel.style.removeProperty(key)
        panel = null
      }
      const render = () => {
        x += (targetX - x) * 0.15
        y += (targetY - y) * 0.15
        glow.style.transform = `translate3d(${x}px, ${y}px, 0)`
        if (panel) {
          const rect = panel.getBoundingClientRect()
          panel.style.setProperty('--mx', `${targetX - rect.left}px`)
          panel.style.setProperty('--my', `${targetY - rect.top}px`)
          const nx = Math.max(-1, Math.min(1, (targetX - rect.left) / rect.width * 2 - 1))
          const ny = Math.max(-1, Math.min(1, (targetY - rect.top) / rect.height * 2 - 1))
          panel.style.setProperty('--rx', `${-ny * 1.4}deg`)
          panel.style.setProperty('--ry', `${nx * 1.4}deg`)
          panel.style.setProperty('--sheen', `${50 + nx * 20}%`)
        }
        if (Math.abs(targetX - x) + Math.abs(targetY - y) > 0.3) frame = requestAnimationFrame(render)
        else frame = 0
      }
      const move = (event: PointerEvent) => {
        if (event.pointerType === 'touch') return
        targetX = event.clientX
        targetY = event.clientY
        if (!started) { x = targetX; y = targetY; started = true }
        const nextPanel = event.target instanceof Element ? event.target.closest<HTMLElement>('.glass-interactive, .glass-button') : null
        if (nextPanel !== panel) { resetPanel(); panel = nextPanel }
        glow.style.opacity = '1'
        if (!frame) frame = requestAnimationFrame(render)
      }
      const leave = () => { glow.style.opacity = '0'; resetPanel(); cancelAnimationFrame(frame); frame = 0 }
      window.addEventListener('pointermove', move, { passive: true })
      document.addEventListener('pointerleave', leave)
      window.addEventListener('blur', leave)
      pointerCleanup = () => {
        window.removeEventListener('pointermove', move)
        document.removeEventListener('pointerleave', leave)
        window.removeEventListener('blur', leave)
        cancelAnimationFrame(frame)
        resetPanel()
      }
    }
    configure()
    reducedMotion.addEventListener('change', configure)
    eligiblePointer.addEventListener('change', configure)
    return () => {
      pointerCleanup()
      observer?.disconnect()
      reducedMotion.removeEventListener('change', configure)
      eligiblePointer.removeEventListener('change', configure)
    }
  }, [])
  return <div ref={glowRef} className="glass-cursor" aria-hidden="true" />
}
