'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Menu, X } from 'lucide-react'
import { Logo } from './logo'
import { nav, sectionHref } from '@/lib/content'

export function SiteHeader({ onHome = true }: { onHome?: boolean }) {
  const to = (href: string) => sectionHref(href, onHome)
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const solid = scrolled || open

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500 ${
        solid ? 'border-b border-line/80 bg-ink/75 backdrop-blur-xl' : 'border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
        <a href={to('#top')} aria-label="Threatory Technologies, back to top">
          <Logo />
        </a>

        <nav aria-label="Main" className="hidden items-center gap-9 md:flex">
          {nav.map((item) => (
            <a key={item.href} href={to(item.href)} className="text-[0.95rem] text-mist transition-colors hover:text-paper">
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href={to('#contact')}
          className="hidden rounded-full bg-paper px-5 py-2 text-[0.95rem] font-medium text-ink transition-colors hover:bg-signal md:inline-block"
        >
          Talk to us
        </a>

        <button
          type="button"
          className="-mr-2 rounded-md p-2 text-paper md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <motion.nav
            id="mobile-nav"
            aria-label="Main"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden md:hidden"
          >
            <div className="flex flex-col gap-1 px-5 pb-6 pt-2">
              {nav.map((item) => (
                <a
                  key={item.href}
                  href={to(item.href)}
                  onClick={() => setOpen(false)}
                  className="border-b border-line py-3 font-display text-2xl text-paper"
                >
                  {item.label}
                </a>
              ))}
              <a
                href={to('#contact')}
                onClick={() => setOpen(false)}
                className="mt-5 rounded-full bg-paper px-5 py-3 text-center font-medium text-ink"
              >
                Talk to us
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
