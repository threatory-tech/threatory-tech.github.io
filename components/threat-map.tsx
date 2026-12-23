'use client'

import { useEffect, useRef } from 'react'

type Node = {
  x: number
  y: number
  r: number
  weak: boolean
  flaggedAt: number // ms timestamp when the sweep found it; 0 if not found this pass
}

// Colours come from the theme tokens in globals.css, so the map follows the palette.
function themeRgb(name: string, fallback: number[]) {
  const hex = getComputedStyle(document.documentElement).getPropertyValue(name).trim()
  const m = /^#([0-9a-f]{6})$/i.exec(hex)
  if (!m) return fallback
  const n = parseInt(m[1], 16)
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
}
const SWEEP_MS = 7000
const SECURE_AFTER_MS = 1400

function rng(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647
    return (seed - 1) / 2147483646
  }
}

/**
 * The hero's signature visual: a network of systems that a scan sweeps across.
 * Weak points flare in the alert colour when found, then settle to the signal colour once secured.
 * Static frame under reduced motion; paused when off screen or the tab is hidden.
 */
export function ThreatMap({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current!
    const ctx = canvas.getContext('2d')!
    const SIGNAL = themeRgb('--color-signal', [61, 224, 200])
    const ALERT = themeRgb('--color-alert', [255, 107, 74])
    const LINE = themeRgb('--color-mist', [120, 140, 180])
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let nodes: Node[] = []
    let edges: [number, number][] = []
    let w = 0
    let h = 0
    let raf = 0
    let visible = true
    let onScreen = true
    let start = performance.now()
    let lastPass = -1
    const pointer = { x: -9999, y: -9999 }

    const build = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const rand = rng(7)
      const count = Math.round(Math.min(110, Math.max(38, (w * h) / 11000)))
      nodes = Array.from({ length: count }, () => ({
        x: rand() * w,
        y: rand() * h,
        r: 1.2 + rand() * 1.8,
        weak: rand() < 0.22,
        flaggedAt: 0,
      }))
      edges = []
      nodes.forEach((a, i) => {
        const near = nodes
          .map((b, j) => ({ j, d: (a.x - b.x) ** 2 + (a.y - b.y) ** 2 }))
          .filter((n) => n.j !== i)
          .sort((p, q) => p.d - q.d)
          .slice(0, 3)
        near.forEach((n) => i < n.j && edges.push([i, n.j]))
      })
    }

    const draw = (now: number) => {
      const t = reduce ? SWEEP_MS * 0.62 : (now - start) % SWEEP_MS
      const pass = Math.floor((now - start) / SWEEP_MS)
      if (pass !== lastPass) {
        lastPass = pass
        const rand = rng(pass + 11)
        nodes.forEach((n) => {
          n.weak = rand() < 0.22
          n.flaggedAt = 0
        })
      }
      const sweepX = (t / SWEEP_MS) * (w + 240) - 120

      ctx.clearRect(0, 0, w, h)

      ctx.lineWidth = 1
      for (const [i, j] of edges) {
        const a = nodes[i]
        const b = nodes[j]
        const near = Math.max(0, 1 - Math.hypot((a.x + b.x) / 2 - pointer.x, (a.y + b.y) / 2 - pointer.y) / 220)
        ctx.strokeStyle = `rgba(${LINE.join(',')},${0.09 + near * 0.25})`
        ctx.beginPath()
        ctx.moveTo(a.x, a.y)
        ctx.lineTo(b.x, b.y)
        ctx.stroke()
      }

      // Sweep beam
      const grad = ctx.createLinearGradient(sweepX - 160, 0, sweepX, 0)
      grad.addColorStop(0, `rgba(${SIGNAL.join(',')},0)`)
      grad.addColorStop(1, `rgba(${SIGNAL.join(',')},0.07)`)
      ctx.fillStyle = grad
      ctx.fillRect(sweepX - 160, 0, 160, h)
      ctx.fillStyle = `rgba(${SIGNAL.join(',')},0.35)`
      ctx.fillRect(sweepX, 0, 1, h)

      for (const n of nodes) {
        const scanned = n.x < sweepX
        if (scanned && n.weak && !n.flaggedAt) n.flaggedAt = reduce ? now - SECURE_AFTER_MS * 0.5 : now
        const since = n.flaggedAt ? (reduce ? SECURE_AFTER_MS * 0.5 : now - n.flaggedAt) : -1
        const near = Math.max(0, 1 - Math.hypot(n.x - pointer.x, n.y - pointer.y) / 180)

        let color = LINE
        let alpha = 0.35 + near * 0.5
        let r = n.r + near * 1.2
        if (since >= 0 && since < SECURE_AFTER_MS) {
          color = ALERT
          alpha = 1
          const p = since / SECURE_AFTER_MS
          ctx.strokeStyle = `rgba(${ALERT.join(',')},${0.6 * (1 - p)})`
          ctx.beginPath()
          ctx.arc(n.x, n.y, 4 + p * 18, 0, Math.PI * 2)
          ctx.stroke()
          r += 1
        } else if (since >= SECURE_AFTER_MS) {
          color = SIGNAL
          alpha = 0.9
        } else if (scanned) {
          alpha += 0.15
        }
        ctx.fillStyle = `rgba(${color.join(',')},${alpha})`
        ctx.beginPath()
        ctx.arc(n.x, n.y, r, 0, Math.PI * 2)
        ctx.fill()
      }

      if (!reduce && visible) raf = requestAnimationFrame(draw)
    }

    build()
    raf = requestAnimationFrame(draw)

    const ro = new ResizeObserver(() => {
      build()
      if (reduce) draw(performance.now())
    })
    ro.observe(canvas)

    const io = new IntersectionObserver(([e]) => {
      const was = visible
      onScreen = e.isIntersecting
      visible = onScreen && !document.hidden
      if (visible && !was && !reduce) {
        cancelAnimationFrame(raf)
        raf = requestAnimationFrame(draw)
      }
    })
    io.observe(canvas)

    const onVis = () => {
      const was = visible
      visible = onScreen && !document.hidden
      if (visible && !was && !reduce) {
        cancelAnimationFrame(raf)
        raf = requestAnimationFrame(draw)
      }
    }
    document.addEventListener('visibilitychange', onVis)

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      pointer.x = e.clientX - rect.left
      pointer.y = e.clientY - rect.top
    }
    const onLeave = () => {
      pointer.x = pointer.y = -9999
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerleave', onLeave)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      document.removeEventListener('visibilitychange', onVis)
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return <canvas ref={ref} className={className} aria-hidden="true" />
}
