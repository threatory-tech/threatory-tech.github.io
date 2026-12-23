'use client'

import { useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import { Reveal } from './reveal'
import { scrollToY } from './smooth-scroll'
import { cqsafeSteps, type CqsafeStep, type Tone, type Verdict } from '@/lib/content'

const verdictLabel: Record<Verdict, string> = {
  approved: 'Approved',
  deprecated: 'Deprecated',
  vulnerable: 'Quantum-vulnerable',
}

const verdictStyle: Record<Verdict, string> = {
  approved: 'border-signal/40 bg-signal/10 text-signal',
  deprecated: 'border-alert/40 text-alert',
  vulnerable: 'border-alert/50 bg-alert/15 text-alert',
}

const toneStyle: Record<Tone, string> = {
  signal: 'border-signal/40 bg-signal/10 text-signal',
  alert: 'border-alert/50 bg-alert/15 text-alert',
  mist: 'border-line text-mist',
}

function Panel({ step }: { step: CqsafeStep }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-deep shadow-[0_40px_120px_-40px_color-mix(in_srgb,var(--color-signal)_18%,transparent)]">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <span className="font-display text-sm font-medium text-paper">CQSafe</span>
        <span className="text-sm text-mist">{step.title}</span>
      </div>
      <ul className="divide-y divide-line/70">
        {step.rows.map((row, i) => (
          <li
            key={row.asset + i}
            style={{ '--d': `${80 * i}ms` } as React.CSSProperties}
            className="row-in flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 px-5 py-4"
          >
            <span className="min-w-0">
              <span className="block truncate text-[0.95rem] text-paper">{row.asset}</span>
              <span className="block text-sm text-mist">{row.detail}</span>
            </span>
            {row.verdict && (
              <span className={`rounded-full border px-2.5 py-0.5 text-[0.8rem] ${verdictStyle[row.verdict]}`}>
                {verdictLabel[row.verdict]}
              </span>
            )}
            {row.target && (
              <span className="flex items-center gap-2 text-[0.9rem] text-signal">
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
                <span className="sr-only">migrate to</span>
                {row.target}
              </span>
            )}
            {row.tag && (
              <span className={`shrink-0 rounded-full border px-2.5 py-0.5 text-[0.8rem] ${toneStyle[row.tag.tone]}`}>
                {row.tag.label}
              </span>
            )}
            {row.progress !== undefined && (
              <span className="flex w-full items-center gap-3">
                <span
                  role="progressbar"
                  aria-valuenow={row.progress}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label={`${row.asset} progress`}
                  className="h-1.5 flex-1 overflow-hidden rounded-full bg-line"
                >
                  <span className="block h-full rounded-full bg-signal" style={{ width: `${row.progress}%` }} />
                </span>
                <span className="text-sm tabular-nums text-paper">{row.progress}%</span>
              </span>
            )}
          </li>
        ))}
      </ul>
      {step.code && (
        <div className="overflow-x-auto border-t border-line bg-ink/60 px-5 py-4 font-mono text-[0.8rem] leading-relaxed">
          <p className="mb-2 text-mist">{step.code.file}</p>
          {step.code.removed.map((l) => (
            <p key={l} className="whitespace-pre text-alert">
              <span aria-hidden="true">- </span>
              <span className="sr-only">Removed: </span>
              {l}
            </p>
          ))}
          {step.code.added.map((l) => (
            <p key={l} className="whitespace-pre text-signal">
              <span aria-hidden="true">+ </span>
              <span className="sr-only">Added: </span>
              {l}
            </p>
          ))}
        </div>
      )}
      {step.footer && (
        <p className="border-t border-line px-5 py-3 text-sm text-signal">{step.footer}</p>
      )}
    </div>
  )
}

export function Cqsafe() {
  const storyRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const { scrollYProgress } = useScroll({ target: storyRef, offset: ['start start', 'end end'] })
  const fill = useTransform(scrollYProgress, [0.02, 0.98], [0, 1])

  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    setActive(Math.min(cqsafeSteps.length - 1, Math.max(0, Math.floor(p * cqsafeSteps.length))))
  })

  const goTo = (i: number) => {
    const el = storyRef.current
    if (!el) return
    const top = el.getBoundingClientRect().top + window.scrollY
    const range = el.offsetHeight - window.innerHeight
    scrollToY(top + range * ((i + 0.5) / cqsafeSteps.length))
  }

  return (
    <section id="products" className="relative border-t border-line">
      <div className="mx-auto max-w-7xl px-5 pt-24 sm:px-8 md:pt-32">
        <Reveal className="grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:items-end">
          <div>
            <p className="flex items-center gap-3 font-display text-xl font-medium text-paper">
              CQSafe
              <span className="rounded-full border border-signal/40 px-2.5 py-0.5 font-sans text-[0.8rem] font-normal text-signal">
                In development
              </span>
            </p>
            <h2 className="mt-5 max-w-[18ch] text-[clamp(2.2rem,4.6vw,3.9rem)] font-semibold leading-[1.02] tracking-[-0.03em]">
              Protect your cryptography from quantum computers and AI.
            </h2>
          </div>
          <div className="max-w-[48ch]">
            <p className="text-lg leading-relaxed text-mist">
              Quantum computers will break the public-key encryption most systems rely on, and AI is already making
              attacks on cryptography faster and cheaper. CQSafe shows you where your cryptography lives, how exposed it
              is, and helps you replace it, one system at a time.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4">
              <a
                href="#contact"
                className="inline-block rounded-full border border-line px-6 py-3 font-medium text-paper transition-colors hover:border-signal hover:text-signal"
              >
                Request early access
              </a>
              <a href="/research/" className="font-medium text-signal underline-offset-4 hover:underline">
                Why this matters
              </a>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Small screens: steps stacked */}
      <ol className="mx-auto max-w-7xl space-y-16 px-5 py-20 sm:px-8 lg:hidden">
        {cqsafeSteps.map((step, i) => (
          <Reveal as="li" key={step.title}>
            <h3 className="flex items-baseline gap-3 text-2xl font-medium">
              <span className="text-base text-signal">{i + 1}</span>
              {step.title}
            </h3>
            <p className="mt-3 max-w-[56ch] text-lg leading-snug text-paper">{step.lead}</p>
            <p className="mt-3 max-w-[56ch] leading-relaxed text-mist">{step.body}</p>
            <div className="mt-6">
              <Panel step={step} />
            </div>
          </Reveal>
        ))}
      </ol>

      {/* Large screens: pinned story driven by scroll */}
      <div ref={storyRef} className="relative hidden lg:block" style={{ height: `${cqsafeSteps.length * 85 + 40}vh` }}>
        <div className="sticky top-0 flex h-screen items-center">
          <div className="mx-auto grid w-full max-w-7xl grid-cols-[1fr_1.15fr] items-center gap-20 px-8">
            <div className="relative pl-8">
              <div className="absolute bottom-2 left-0 top-2 w-px bg-line" />
              <motion.div style={{ scaleY: fill }} className="absolute bottom-2 left-0 top-2 w-px origin-top bg-signal" />
              <ol className="space-y-10">
                {cqsafeSteps.map((step, i) => (
                  <li key={step.title}>
                    <h3 className="text-[1.9rem] font-medium tracking-[-0.02em]">
                      <button
                        type="button"
                        onClick={() => goTo(i)}
                        aria-current={active === i ? 'step' : undefined}
                        className={`flex items-baseline gap-3 text-left transition-colors duration-500 ${
                          active === i ? 'text-paper' : 'text-mist/50 hover:text-mist'
                        }`}
                      >
                        <span className={`text-base transition-colors duration-500 ${active === i ? 'text-signal' : ''}`}>
                          {i + 1}
                        </span>
                        {step.title}
                      </button>
                    </h3>
                    <div
                      className={`grid transition-[grid-template-rows,opacity] duration-700 ease-out-expo ${
                        active === i ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="max-w-[46ch] overflow-hidden">
                        <p className="pt-3 text-[1.1rem] leading-snug text-paper">{step.lead}</p>
                        <p className="pt-3 leading-relaxed text-mist">{step.body}</p>
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="relative">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={active}
                  initial={{ opacity: 0, y: 24, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -24, scale: 0.98 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Panel step={cqsafeSteps[active]} />
                </motion.div>
              </AnimatePresence>
              <p className="mt-4 text-sm text-mist/70">Illustrative example.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
