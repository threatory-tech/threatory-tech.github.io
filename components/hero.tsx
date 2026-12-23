'use client'

import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { ThreatMap } from './threat-map'
import { highlights } from '@/lib/content'

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const mapScale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 1.12])
  const mapOpacity = useTransform(scrollYProgress, [0, 0.8], [1, reduce ? 1 : 0.15])
  const textY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -90])

  return (
    <section ref={ref} id="top" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden">
      <motion.div style={{ scale: mapScale, opacity: mapOpacity }} className="absolute inset-0 -z-10">
        <ThreatMap className="h-full w-full [mask-image:radial-gradient(ellipse_80%_75%_at_70%_45%,black_35%,transparent_80%)]" />
      </motion.div>
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_15%_30%,color-mix(in_srgb,var(--color-signal)_7%,transparent),transparent_70%)]" />

      <motion.div style={{ y: textY }} className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-5 pb-16 pt-32 sm:px-8">
        <h1 className="max-w-[20ch] text-[clamp(2.75rem,7vw,6.25rem)] font-semibold leading-[0.98] tracking-[-0.035em] text-paper">
          <span className="line-rise" style={{ '--d': '80ms' } as React.CSSProperties}>
            See your systems
          </span>
          <span className="line-rise" style={{ '--d': '220ms' } as React.CSSProperties}>
            the way attackers do.
          </span>
        </h1>
        <p
          className="line-rise mt-7 max-w-[46ch] text-lg leading-relaxed text-mist sm:text-xl"
          style={{ '--d': '420ms' } as React.CSSProperties}
        >
          Threatory Technologies builds security products and runs offensive security engagements, so you find and close
          the gaps before anyone else does.
        </p>
        <div className="line-rise mt-10 flex flex-wrap gap-3" style={{ '--d': '560ms' } as React.CSSProperties}>
          <a
            href="#contact"
            className="rounded-full bg-signal px-7 py-3.5 font-medium text-ink transition-[background-color,transform] duration-300 hover:-translate-y-0.5 hover:bg-paper"
          >
            Talk to us
          </a>
          <a
            href="#products"
            className="rounded-full border border-line bg-ink/40 px-7 py-3.5 font-medium text-paper backdrop-blur transition-colors duration-300 hover:border-mist"
          >
            Explore CQSafe
          </a>
        </div>
      </motion.div>

      <div className="relative border-t border-line/70 bg-ink/50 backdrop-blur-md">
        <ul className="mx-auto grid max-w-7xl grid-cols-1 md:grid-cols-3">
          {highlights.map((h, i) => (
            <li
              key={h.title}
              className="line-rise border-line/70 md:border-l md:first:border-l-0"
              style={{ '--d': `${700 + i * 120}ms` } as React.CSSProperties}
            >
              <a href={h.href} className="group block h-full px-5 py-6 transition-colors hover:bg-raised/60 sm:px-8 md:py-8">
                <h2 className="flex items-center gap-2.5 font-display text-lg font-medium text-paper">
                  <span className="h-1.5 w-1.5 rounded-full bg-signal transition-transform duration-300 group-hover:scale-150" />
                  {h.title}
                </h2>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-mist">{h.body}</p>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
