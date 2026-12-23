'use client'

import { Reveal } from './reveal'
import { services, type Service } from '@/lib/content'

function ServicePanel({ service }: { service: Service }) {
  const Icon = service.icon
  const onMove = (e: React.PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--x', `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty('--y', `${e.clientY - r.top}px`)
  }

  return (
    <article
      data-service={service.id}
      onPointerMove={onMove}
      className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-deep p-7 transition-colors duration-500 hover:border-signal/30 sm:p-9"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: 'radial-gradient(420px circle at var(--x) var(--y), color-mix(in srgb, var(--color-signal) 8%, transparent), transparent 65%)' }}
      />
      <div className="relative flex flex-1 flex-col gap-8">
        <div>
          <Icon className="h-7 w-7 text-signal" strokeWidth={1.6} aria-hidden="true" />
          <h3 className="mt-6 text-[clamp(1.6rem,2.4vw,2.1rem)] font-semibold leading-tight tracking-[-0.025em]">
            {service.title}
          </h3>
          <p className="mt-3 max-w-[48ch] leading-relaxed text-mist">{service.summary}</p>
        </div>
        <ul className="mt-auto border-t border-line">
          {service.points.map((p) => (
            <li key={p} className="flex items-center gap-4 border-b border-line py-3 text-[0.95rem] text-paper">
              <span className="h-px w-5 shrink-0 bg-signal transition-[width] duration-500 group-hover:w-8" aria-hidden="true" />
              {p}
            </li>
          ))}
        </ul>
      </div>
    </article>
  )
}

export function Services() {
  return (
    <section id="services" className="border-t border-line">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 md:py-32">
        <Reveal className="grid gap-6 lg:grid-cols-[1.15fr_1fr] lg:items-end">
          <h2 className="max-w-[16ch] text-[clamp(2.2rem,4.6vw,3.9rem)] font-semibold leading-[1.02] tracking-[-0.03em]">
            Services from people who do the work.
          </h2>
          <p className="max-w-[48ch] text-lg leading-relaxed text-mist">
            Our team works directly with yours: testing what you have built, getting you ready for audit, and
            training your people.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-6 lg:grid-cols-2">
          {services.map((s, i) => (
            <Reveal key={s.id} delay={(i % 2) * 80} className="h-full">
              <ServicePanel service={s} />
            </Reveal>
          ))}
          <Reveal className="h-full lg:col-span-2">
            <div className="flex h-full flex-col justify-center gap-5 rounded-3xl border border-dashed border-line px-7 py-8 sm:px-9">
              <p className="max-w-[52ch] text-mist">
                More services are on the way. If you need something you do not see here, ask us.
              </p>
              <a href="#contact" className="shrink-0 font-medium text-signal underline-offset-4 hover:underline">
                Tell us what you need
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
