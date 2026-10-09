"use client"

import { useEffect, useRef } from "react"

const PARTICLE_COUNT = 28

export function CursorParticles() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container || window.matchMedia("(pointer: coarse)").matches) return

    const particles = Array.from({ length: PARTICLE_COUNT }, (_, index) => {
      const particle = document.createElement("span")
      particle.className = "cursor-particle"
      particle.style.setProperty("--particle-size", `${Math.max(1.5, 4.5 - index * 0.11)}px`)
      container.appendChild(particle)
      return particle
    })

    const trail = particles.map(() => ({ x: -100, y: -100 }))
    let pointerX = -100
    let pointerY = -100
    let animationFrame = 0
    let active = false

    const handlePointerMove = (event: PointerEvent) => {
      pointerX = event.clientX
      pointerY = event.clientY
      active = true
    }

    const render = () => {
      if (active) {
        trail[0].x += (pointerX - trail[0].x) * 0.34
        trail[0].y += (pointerY - trail[0].y) * 0.34

        for (let index = 1; index < trail.length; index += 1) {
          const previous = trail[index - 1]
          const current = trail[index]
          current.x += (previous.x - current.x) * 0.28
          current.y += (previous.y - current.y) * 0.28
        }

        particles.forEach((particle, index) => {
          const point = trail[index]
          const progress = index / (particles.length - 1)
          particle.style.transform = `translate3d(${point.x}px, ${point.y}px, 0) scale(${1 - progress * 0.6})`
          particle.style.opacity = `${Math.max(0, 0.8 - progress * 0.8)}`
        })
      }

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

