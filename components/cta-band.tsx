'use client'

import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'

export function CtaBand() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const x = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['8%', '-8%'])

  return (
    <section ref={ref} className="relative overflow-hidden border-t border-line bg-signal text-ink">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28">
        <motion.h2
          style={{ x }}
          className="text-[clamp(2.4rem,6.4vw,5.6rem)] font-semibold leading-[0.98] tracking-[-0.035em]"
        >
          Find your weaknesses before attackers do.
        </motion.h2>
        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
          <a
            href="#contact"
            className="rounded-full bg-ink px-7 py-3.5 font-medium text-paper transition-transform duration-300 hover:-translate-y-0.5"
          >
            Talk to us
          </a>
          <p className="max-w-[44ch] text-ink/75">Book a penetration test, ask about compliance or training, or join the CQSafe early access list.</p>
        </div>
      </div>
    </section>
  )
}
