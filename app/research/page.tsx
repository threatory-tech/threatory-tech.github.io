import type { Metadata } from 'next'
import { ArrowUpRight } from 'lucide-react'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { Reveal } from '@/components/reveal'
import { reading, threats } from '@/lib/content'

export const metadata: Metadata = {
  title: 'Research',
  description:
    'Why quantum computing and AI put today’s cryptography at risk, with links to the standards, research and guidance behind it.',
  alternates: { canonical: '/research/' },
}

function External({ href, className, children }: { href: string; className?: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  )
}

export default function Research() {
  return (
    <>
      <SiteHeader onHome={false} />
      <main id="top">
        <section className="mx-auto max-w-7xl px-5 pb-20 pt-36 sm:px-8 md:pb-28 md:pt-44">
          <Reveal>
            <h1 className="max-w-[16ch] text-[clamp(2.6rem,6vw,5.2rem)] font-semibold leading-[0.98] tracking-[-0.035em]">
              Why cryptography is running out of time.
            </h1>
            <p className="mt-8 max-w-[58ch] text-lg leading-relaxed text-mist">
              Two forces are wearing down the cryptography that protects your data: quantum computing and AI. This page
              explains what is happening and links to the standards, research and guidance behind it, so you can judge
              the risk for yourself.
            </p>
          </Reveal>
        </section>

        <section className="border-t border-line">
          <div className="mx-auto grid max-w-7xl gap-6 px-5 py-20 sm:px-8 md:py-28 lg:grid-cols-2">
            {threats.map((t, i) => (
              <Reveal key={t.title} delay={i * 80} className="h-full">
                <article className="flex h-full flex-col rounded-3xl border border-line bg-deep p-7 sm:p-9">
                  <h2 className="text-[clamp(1.7rem,2.6vw,2.3rem)] font-semibold leading-tight tracking-[-0.025em]">
                    {t.title}
                  </h2>
                  <p className="mt-4 max-w-[52ch] text-lg leading-relaxed text-mist">{t.summary}</p>
                  <ul className="mt-8 border-t border-line">
                    {t.facts.map((f) => (
                      <li key={f.url} className="border-b border-line py-5">
                        <p className="leading-relaxed text-paper">{f.text}</p>
                        <External
                          href={f.url}
                          className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-signal underline-offset-4 hover:underline"
                        >
                          Read the source
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </External>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="border-t border-line">
          <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28">
            <Reveal>
              <h2 className="max-w-[18ch] text-[clamp(2.2rem,4.6vw,3.9rem)] font-semibold leading-[1.02] tracking-[-0.03em]">
                Further reading
              </h2>
              <p className="mt-5 max-w-[52ch] text-lg leading-relaxed text-mist">
                Primary sources from standards bodies, government agencies and researchers. Every link opens in a new
                tab.
              </p>
            </Reveal>

            <div className="mt-16 space-y-16">
              {reading.map((group) => (
                <Reveal key={group.title} className="grid gap-8 border-t border-line pt-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
                  <div>
                    <h3 className="text-2xl font-semibold tracking-[-0.02em]">{group.title}</h3>
                    <p className="mt-3 max-w-[36ch] text-mist">{group.intro}</p>
                  </div>
                  <ul className="divide-y divide-line">
                    {group.sources.map((s) => (
                      <li key={s.url}>
                        <External href={s.url} className="group block py-5">
                          <span className="flex items-start justify-between gap-6">
                            <span className="text-lg font-medium leading-snug text-paper transition-colors group-hover:text-signal">
                              {s.title}
                            </span>
                            <ArrowUpRight
                              className="mt-1 h-5 w-5 shrink-0 text-mist transition-[color,transform] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-signal"
                              aria-hidden="true"
                            />
                          </span>
                          <span className="mt-1 block text-sm text-mist/80">
                            {s.publisher}, {s.year}
                          </span>
                          <span className="mt-2 block max-w-[62ch] leading-relaxed text-mist">{s.note}</span>
                        </External>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-line">
          <Reveal className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-20 sm:px-8 md:flex-row md:items-end md:justify-between md:py-24">
            <div>
              <h2 className="max-w-[20ch] text-[clamp(1.9rem,3.6vw,3rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
                Find out where your cryptography stands.
              </h2>
              <p className="mt-4 max-w-[48ch] text-lg leading-relaxed text-mist">
                CQSafe maps the cryptography across your systems and shows what to replace first.
              </p>
            </div>
            <a
              href="/#contact"
              className="shrink-0 self-start rounded-full bg-paper px-6 py-3 font-medium text-ink transition-colors hover:bg-signal md:self-auto"
            >
              Request early access
            </a>
          </Reveal>
        </section>
      </main>
      <SiteFooter onHome={false} />
    </>
  )
}
