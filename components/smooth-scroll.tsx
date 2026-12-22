'use client'

import { useEffect } from 'react'
import Lenis from 'lenis'
import { MotionConfig } from 'motion/react'

// Sections carry scroll-margin-top for the fixed header; Lenis honours it, so no extra offset.
export const HEADER_OFFSET = 0

let lenis: Lenis | null = null

/** Scroll to an in-page target, smoothly when Lenis is running. */
export function scrollToHash(hash: string) {
  const el = document.querySelector(hash)
  if (!el) return
  if (lenis) lenis.scrollTo(el as HTMLElement, { offset: HEADER_OFFSET })
  else el.scrollIntoView({ block: 'start' })
  history.replaceState(null, '', hash)
}

/** Scroll to an absolute page position, smoothly when Lenis is running. */
export function scrollToY(y: number) {
  if (lenis) lenis.scrollTo(y)
  else window.scrollTo({ top: y })
}

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // Set only once the bundle runs, so scroll reveals never hide content that JS cannot reveal.
    document.documentElement.classList.add('js')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (reduce.matches) return

    lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 0.9, autoRaf: true })

    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]')
      if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey) return
      const hash = a.getAttribute('href')!
      if (hash === '#' || !document.querySelector(hash)) return
      e.preventDefault()
      scrollToHash(hash)
    }
    document.addEventListener('click', onClick)

    return () => {
      document.removeEventListener('click', onClick)
      lenis?.destroy()
      lenis = null
    }
  }, [])

  return <MotionConfig reducedMotion="user">{children}</MotionConfig>
}
