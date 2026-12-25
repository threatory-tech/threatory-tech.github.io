'use client'

import { useEffect, useRef, useState } from 'react'
import { Reveal } from './reveal'
import { principles, site } from '@/lib/content'

const field =
  'w-full rounded-xl border border-line bg-ink px-4 py-3 text-paper placeholder:text-mist/60 transition-colors focus:border-signal focus:outline-none disabled:opacity-60'

type Status = { state: 'idle' | 'sending' } | { state: 'sent'; name: string } | { state: 'error'; message: string }

const errorText: Record<string, string> = {
  email: 'Enter a valid email address and try again.',
  too_long: 'Your message is too long. Shorten it and try again.',
  missing: 'Fill in your name, email and message, then try again.',
  busy: `We are receiving a lot of messages right now. Try again in an hour, or email ${site.email}.`,
}
const fallbackError = `Your message was not sent. Check your connection and try again, or email ${site.email}.`

export function WhyContact() {
  const [status, setStatus] = useState<Status>({ state: 'idle' })
  const thanksRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    if (status.state === 'sent') thanksRef.current?.focus()
  }, [status.state])

  // Without JS the browser posts the form straight to the Apps Script, which shows its own thank-you page.
  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const body = new URLSearchParams()
    for (const [k, v] of data) body.append(k, String(v))
    body.append('_via', 'js')
    setStatus({ state: 'sending' })
    try {
      // A urlencoded body keeps this a simple request, so the browser sends no CORS preflight.
      const res = await fetch(site.formEndpoint, { method: 'POST', body, signal: AbortSignal.timeout(20000) })
      const out = (await res.json()) as { ok?: boolean; error?: string }
      if (out.ok) setStatus({ state: 'sent', name: String(data.get('name') ?? '').trim() })
      else setStatus({ state: 'error', message: errorText[out.error ?? ''] ?? fallbackError })
    } catch {
      setStatus({ state: 'error', message: fallbackError })
    }
  }
  const sending = status.state === 'sending'

  return (
    <section id="contact" className="border-t border-line">
      <div className="mx-auto grid max-w-7xl gap-16 px-5 py-24 sm:px-8 md:py-32 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
        <div>
          <Reveal>
            <h2 className="max-w-[14ch] text-[clamp(2.2rem,4.6vw,3.9rem)] font-semibold leading-[1.02] tracking-[-0.03em]">
              Why teams work with Threatory.
            </h2>
          </Reveal>
          <ul className="mt-12 space-y-9">
            {principles.map((p, i) => (
              <Reveal as="li" key={p.title} delay={i * 90} className="border-l border-signal/50 pl-6">
                <h3 className="text-xl font-medium">{p.title}</h3>
                <p className="mt-2 max-w-[46ch] leading-relaxed text-mist">{p.body}</p>
              </Reveal>
            ))}
          </ul>
        </div>

        <Reveal delay={120}>
          {status.state === 'sent' ? (
            <div data-form-sent className="rounded-3xl border border-line bg-deep p-7 sm:p-10">
              <h3 ref={thanksRef} tabIndex={-1} className="text-2xl font-semibold tracking-[-0.02em] focus:outline-none">
                {status.name ? `Thanks, ${status.name}. We have your message.` : 'Thanks. We have your message.'}
              </h3>
              <p className="mt-3 max-w-[44ch] leading-relaxed text-mist">
                {`Someone from our team will reply from ${site.email}. If it is urgent, call us on ${site.phone.display}.`}
              </p>
              <button
                type="button"
                onClick={() => setStatus({ state: 'idle' })}
                className="mt-7 font-medium text-signal underline-offset-4 hover:underline"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form
              action={site.formEndpoint}
              method="post"
              onSubmit={onSubmit}
              aria-busy={sending}
              className="rounded-3xl border border-line bg-deep p-7 sm:p-10"
            >
              <h3 className="text-2xl font-semibold tracking-[-0.02em]">Talk to us</h3>
              <p className="mt-2 text-mist">Tell us what you need and we will get back to you.</p>

              <fieldset disabled={sending} className="mt-8 grid gap-5 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-2 block text-sm text-mist">Name</span>
                  <input name="name" required maxLength={200} autoComplete="name" className={field} />
                </label>
                <label className="block">
                  <span className="mb-2 block text-sm text-mist">Work email</span>
                  <input name="email" type="email" required maxLength={254} autoComplete="email" className={field} />
                </label>
                <label className="block sm:col-span-2">
                  <span className="mb-2 block text-sm text-mist">
                    Company <span className="text-mist/60">(optional)</span>
                  </span>
                  <input name="company" maxLength={200} autoComplete="organization" className={field} />
                </label>
                <label className="block sm:col-span-2">
                  <span className="mb-2 block text-sm text-mist">How can we help?</span>
                  <textarea name="message" required maxLength={5000} rows={5} className={`${field} resize-y`} />
                </label>
                {/* Spam trap: hidden from people, filled in by bots. */}
                <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
                  <label>
                    Leave this field empty
                    <input name="website" tabIndex={-1} autoComplete="off" />
                  </label>
                </div>
              </fieldset>

              <button
                type="submit"
                disabled={sending}
                className="mt-7 w-full rounded-full bg-signal px-6 py-3.5 font-medium text-ink transition-colors hover:bg-paper disabled:cursor-wait disabled:hover:bg-signal"
              >
                {sending ? 'Sending…' : 'Send message'}
              </button>
              <div aria-live="polite" className="mt-4 text-center text-sm">
                {status.state === 'error' ? (
                  <p data-form-error className="text-alert">
                    {status.message}
                  </p>
                ) : (
                  <p className="text-mist">
                    Or email us at{' '}
                    <a href={`mailto:${site.email}`} className="text-paper underline-offset-4 hover:underline">
                      {site.email}
                    </a>
                    .
                  </p>
                )}
              </div>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  )
}
