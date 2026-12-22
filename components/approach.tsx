'use client'

import { useRef, useState } from 'react'
import { motion, useMotionValueEvent, useScroll, useTransform } from 'motion/react'
import { Reveal } from './reveal'
import { approachSteps } from '@/lib/content'

export function Approach() {
  const ref = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 55%'] })
  const fill = useTransform(scrollYProgress, [0, 1], [0, 1])
  const [reached, setReached] = useState(-1)
  const n = approachSteps.length

  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    setReached(p <= 0 ? -1 : Math.min(n - 1, Math.floor(p * n + 0.15)))
  })

  return (
    <section id="approach" className="border-t border-line bg-deep/40">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 md:py-32">
        <Reveal className="grid gap-6 lg:grid-cols-[1.15fr_1fr] lg:items-end">
          <h2 className="max-w-[16ch] text-[clamp(2.2rem,4.6vw,3.9rem)] font-semibold leading-[1.02] tracking-[-0.03em]">
            How an engagement runs.
          </h2>
          <p className="max-w-[48ch] text-lg leading-relaxed text-mist">
            Every penetration test follows the same four steps, so you always know what happens next.
          </p>
        </Reveal>

        <ol ref={ref} className="relative mt-16 grid gap-12 pl-10 lg:grid-cols-4 lg:gap-10 lg:pl-0 lg:pt-14">
          {/* Track: vertical on small screens, horizontal on large */}
          <span aria-hidden="true" className="absolute bottom-0 left-[11px] top-0 w-px bg-line lg:hidden" />
          <motion.span
            aria-hidden="true"
            style={{ scaleY: fill }}
            className="absolute bottom-0 left-[11px] top-0 w-px origin-top bg-signal lg:hidden"
          />
          <span aria-hidden="true" className="absolute left-0 right-0 top-[11px] hidden h-px bg-line lg:block" />
          <motion.span
            aria-hidden="true"
            style={{ scaleX: fill }}
            className="absolute left-0 right-0 top-[11px] hidden h-px origin-left bg-signal lg:block"
          />

          {approachSteps.map((step, i) => {
            const on = i <= reached
            return (
              <li key={step.title} className="relative">
                <span
                  aria-hidden="true"
                  className={`absolute -left-10 top-0.5 flex h-[23px] w-[23px] items-center justify-center rounded-full border text-[0.75rem] transition-colors duration-500 lg:-top-14 lg:left-0 ${
                    on ? 'border-signal bg-signal text-ink' : 'border-line bg-ink text-mist'
                  }`}
                >
                  {i + 1}
                </span>
                <h3 className="text-2xl font-medium tracking-[-0.02em]">{step.title}</h3>
                <p className="mt-3 max-w-[34ch] leading-relaxed text-mist">{step.body}</p>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
