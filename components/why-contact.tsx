'use client'

import { useState } from 'react'
import { Reveal } from './reveal'
import { principles, site } from '@/lib/content'

const field =
  'w-full rounded-xl border border-line bg-ink px-4 py-3 text-paper placeholder:text-mist/60 transition-colors focus:border-signal focus:outline-none'

export function WhyContact() {
  const [opened, setOpened] = useState(false)

  // Without JS the form still works: the browser posts it to the mailto: action.
  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const get = (k: string) => String(data.get(k) ?? '').trim()
    const subject = `Enquiry from ${get('name')}${get('company') ? `, ${get('company')}` : ''}`
    const body = `${get('message')}\n\n${get('name')}\n${get('email')}${get('company') ? `\n${get('company')}` : ''}`
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setOpened(true)
  }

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
          <form
            action={`mailto:${site.email}`}
            method="post"
            encType="text/plain"
            onSubmit={onSubmit}
            className="rounded-3xl border border-line bg-deep p-7 sm:p-10"
          >
            <h3 className="text-2xl font-semibold tracking-[-0.02em]">Talk to us</h3>
            <p className="mt-2 text-mist">Tell us what you need and we will get back to you.</p>

            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-sm text-mist">Name</span>
                <input name="name" required autoComplete="name" className={field} />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm text-mist">Work email</span>
                <input name="email" type="email" required autoComplete="email" className={field} />
              </label>
              <label className="block sm:col-span-2">
                <span className="mb-2 block text-sm text-mist">
                  Company <span className="text-mist/60">(optional)</span>
                </span>
                <input name="company" autoComplete="organization" className={field} />
              </label>
              <label className="block sm:col-span-2">
                <span className="mb-2 block text-sm text-mist">How can we help?</span>
                <textarea name="message" required rows={5} className={`${field} resize-y`} />
              </label>
            </div>

            <button
              type="submit"
              className="mt-7 w-full rounded-full bg-signal px-6 py-3.5 font-medium text-ink transition-colors hover:bg-paper"
            >
              Send email
            </button>
            <p className="mt-4 text-center text-sm text-mist" aria-live="polite">
              {opened
                ? `Your email app should now be open with your message. If it did not open, write to ${site.email}.`
                : `This opens your email app with your message filled in. Or write to ${site.email}.`}
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
