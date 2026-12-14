import { useEffect, useRef } from 'react'

export default function TopographicBg() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let width = 0
    let height = 0
    let rafId: number | null = null
    let lastDraw = 0
    let phase = 0

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const drawContours = (t: number) => {
      ctx.clearRect(0, 0, width, height)

      // Smooth flowing topographic elevation ridges across viewport
      const lines = width < 640 ? 11 : 15
      const stepX = width < 640 ? 28 : 22

      for (let i = 0; i < lines; i++) {
        const progress = i / (lines - 1)
        const baseY = height * (0.06 + progress * 0.9)
        const isAccent = i % 3 === 0

        ctx.beginPath()
        ctx.lineWidth = isAccent ? 1.1 : 0.8
        ctx.strokeStyle = isAccent
          ? 'rgba(125, 211, 252, 0.06)'
          : 'rgba(201, 169, 138, 0.08)'

        for (let x = -20; x <= width + 20; x += stepX) {
          const nx = x * 0.0028
          const yOffset =
            Math.sin(nx * 2.1 + t * 0.35 + i * 0.65) * 34 +
            Math.cos(nx * 4.3 - t * 0.24 + i * 1.1) * 18 +
            Math.sin(nx * 1.1 + progress * Math.PI * 2 + t * 0.14) * 24
          const y = baseY + yOffset

          if (x === -20) {
            ctx.moveTo(x, y)
          } else {
            ctx.lineTo(x, y)
          }
        }
        ctx.stroke()
      }

      // Subtle closed elevation rings inspired by contour maps
      const rings = [
        { cx: width * 0.18, cy: height * 0.28, rx: 160, ry: 95, speed: 0.22 },
        { cx: width * 0.84, cy: height * 0.68, rx: 210, ry: 120, speed: -0.18 },
      ]

      rings.forEach((ring, rIdx) => {
        for (let layer = 0; layer < 4; layer++) {
          const scale = 0.45 + layer * 0.24
          ctx.beginPath()
          ctx.lineWidth = 0.8
          ctx.strokeStyle =
            layer === 1
              ? 'rgba(125, 211, 252, 0.055)'
              : 'rgba(201, 169, 138, 0.065)'

          const steps = 48
          for (let s = 0; s <= steps; s++) {
            const angle = (s / steps) * Math.PI * 2
            const wobble =
              Math.sin(angle * 3 + t * ring.speed + layer + rIdx) * 12 +
              Math.cos(angle * 2 - t * 0.15) * 8
            const x = ring.cx + Math.cos(angle) * (ring.rx * scale + wobble)
            const y = ring.cy + Math.sin(angle) * (ring.ry * scale + wobble * 0.6)
            if (s === 0) ctx.moveTo(x, y)
            else ctx.lineTo(x, y)
          }
          ctx.closePath()
          ctx.stroke()
        }
      })
    }

    resize()
    drawContours(phase)

    const onResize = () => {
      resize()
      drawContours(phase)
    }
    window.addEventListener('resize', onResize, { passive: true })

    if (!prefersReduced) {
      const render = (now: number) => {
        if (!document.hidden && now - lastDraw >= 33) {
          lastDraw = now
          phase += 0.018
          drawContours(phase)
        }
        rafId = window.requestAnimationFrame(render)
      }
      rafId = window.requestAnimationFrame(render)
    }

    return () => {
      window.removeEventListener('resize', onResize)
      if (rafId !== null) window.cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none opacity-65"
    />
  )
}
