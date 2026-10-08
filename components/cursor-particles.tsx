"use client"

import { useEffect, useRef } from "react"

const PARTICLE_COUNT = 18

export function CursorParticles() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container || window.matchMedia("(pointer: coarse)").matches) return

    const particles = Array.from({ length: PARTICLE_COUNT }, (_, index) => {
      const particle = document.createElement("span")
      particle.className = "cursor-particle"
      particle.style.setProperty("--particle-size", `${Math.max(2, 5 - index * 0.16)}px`)
      particle.style.setProperty("--particle-delay", `${index * 18}ms`)
      container.appendChild(particle)
      return particle
    })

    let pointerX = -100
    let pointerY = -100
    let animationFrame = 0

    const handlePointerMove = (event: PointerEvent) => {
      pointerX = event.clientX
      pointerY = event.clientY
    }

    const render = () => {
      particles.forEach((particle, index) => {
        const progress = (index + 1) / particles.length
        const x = pointerX - progress * 22
        const y = pointerY - progress * 22
        particle.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${1 - progress * 0.55})`
        particle.style.opacity = `${1 - progress}`
      })
      animationFrame = requestAnimationFrame(render)
    }

    window.addEventListener("pointermove", handlePointerMove, { passive: true })
    animationFrame = requestAnimationFrame(render)

    return () => {
      window.removeEventListener("pointermove", handlePointerMove)
      cancelAnimationFrame(animationFrame)
      particles.forEach((particle) => particle.remove())
    }
  }, [])

  return <div ref={containerRef} aria-hidden="true" className="pointer-events-none fixed inset-0 z-[100] overflow-hidden" />
}
