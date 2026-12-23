import { LogoMark } from './logo'
import { nav, sectionHref, site } from '@/lib/content'

export function SiteFooter({ onHome = true }: { onHome?: boolean }) {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="flex items-center gap-2.5 font-display text-lg font-semibold tracking-[-0.015em] text-paper">
            <LogoMark className="h-7 w-7 shrink-0" />
            {site.legalName}
          </p>
          <p className="mt-4 max-w-[36ch] text-mist">{site.tagline}</p>
          <address className="mt-6 space-y-1 text-sm not-italic leading-relaxed text-mist">
            <p>{`CIN: ${site.cin}`}</p>
            <p>{`Registered office: ${site.office}`}</p>
          </address>
        </div>
        <nav aria-label="Footer">
          <h2 className="font-display text-sm font-medium text-paper">Explore</h2>
          <ul className="mt-4 space-y-2.5">
            {nav.map((item) => (
              <li key={item.href}>
                <a href={sectionHref(item.href, onHome)} className="text-mist transition-colors hover:text-paper">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="font-display text-sm font-medium text-paper">Get in touch</h2>
          <ul className="mt-4 space-y-2.5">
            <li>
              <a href={`mailto:${site.email}`} className="text-mist transition-colors hover:text-signal">
                {site.email}
              </a>
            </li>
            <li>
              <a href={site.phone.href} className="text-mist transition-colors hover:text-signal">
                {site.phone.display}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <p className="mx-auto max-w-7xl px-5 py-6 text-sm text-mist sm:px-8">
          {`© ${new Date().getFullYear()} ${site.legalName}. All rights reserved.`}
        </p>
      </div>
    </footer>
  )
}
