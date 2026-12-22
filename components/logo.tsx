/** Placeholder mark: a sighting ring with one point found. Replace when a real logo exists. */
export function LogoMark({ className = 'h-7 w-7' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <circle cx="16" cy="16" r="11.5" stroke="currentColor" strokeWidth="2" strokeDasharray="54 8.3" transform="rotate(-62 16 16)" />
      <path d="M16 1.5v6M16 24.5v6M1.5 16h6M24.5 16h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <circle cx="19.5" cy="12.5" r="3" fill="var(--color-signal)" />
    </svg>
  )
}

export function Logo() {
  return (
    <span className="flex items-center gap-2.5 text-paper">
      <LogoMark />
      <span className="font-display text-[1.3rem] font-semibold tracking-[-0.02em]">Threatory</span>
    </span>
  )
}
