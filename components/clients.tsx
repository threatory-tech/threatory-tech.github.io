import { Reveal } from './reveal'
import { clients } from '@/lib/content'

/**
 * A scan line sweeps across the row and each logo comes into focus as it passes,
 * echoing the hero's sweep. The animation is pure CSS keyed off Reveal's data-in,
 * so the logos are fully visible without JavaScript or under reduced motion.
 */
export function Clients() {
  return (
    <section id="clients" className="border-t border-line">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 sm:px-8 md:py-20 lg:grid-cols-[1fr_2.4fr] lg:gap-16">
        <h2 className="text-[clamp(1.6rem,2.4vw,2.1rem)] font-semibold leading-tight tracking-[-0.025em]">Our clients</h2>

        <Reveal className="clients relative">
          <span aria-hidden="true" className="clients-sweep pointer-events-none absolute -bottom-3 -top-3 w-px bg-signal opacity-0" />
          <ul className="grid grid-cols-2 gap-y-10 sm:grid-cols-4 sm:gap-y-0 sm:divide-x sm:divide-line">
            {clients.map((c, i) => (
              <li
                key={c.name}
                data-client=""
                style={{ '--i': i } as React.CSSProperties}
                className="group flex flex-col items-center justify-end gap-4 px-3 text-center"
              >
                <img
                  src={c.logo}
                  alt={c.name}
                  width={c.width}
                  height={c.height}
                  loading="lazy"
                  style={{ height: `clamp(${Math.round(c.displayHeight * 0.65)}px, 5vw, ${c.displayHeight}px)` }}
                  className="w-auto max-w-full opacity-75 transition-opacity duration-500 group-hover:opacity-100"
                />
                <span className="text-xs text-mist sm:text-sm">{c.name}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
