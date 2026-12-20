import { useEffect, useState } from 'react'
import poster from '../assets/shree-aarti.jpg'
import { Reveal } from './Reveal'

const DETAILS = [
  ['Client', 'M S Naik & Co'],
  ['Project', 'Shree Aarti, Sahakar Nagar'],
  ['Category', 'Real estate · Graphic design'],
  ['Format', 'Campaign poster / door-hanger concept'],
] as const

const TAGS = ['Poster design', 'Concept & layout', 'Brand-matched palette', 'RERA-compliant details']

export function Work() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <section id="work" className="mx-auto max-w-7xl px-6 pb-24 lg:px-10 lg:pb-36">
      <Reveal>
        <p className="text-[0.68rem] font-semibold uppercase tracking-[0.4em] text-ink-soft">
          Graphic design · Featured work
        </p>
        <h2 className="mt-5 max-w-3xl text-4xl font-extrabold leading-[1.05] tracking-tight md:text-6xl">
          Design that opens doors.
        </h2>
      </Reveal>

      <div className="mt-16 grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-6">
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="View the Shree Aarti poster full size"
            className="group relative mx-auto block w-full max-w-md cursor-zoom-in rounded-[2rem] bg-ink p-3 shadow-[14px_14px_0_0_rgba(17,17,17,0.18)] transition-transform duration-500 hover:-rotate-1 hover:scale-[1.02] lg:max-w-none"
          >
            <img
              src={poster}
              alt="Shree Aarti by M S Naik & Co: a poster showing a door handle with a red door hanger framing a residential tower, headline 'One key to limitless living'."
              width={1100}
              height={1410}
              loading="lazy"
              className="block w-full rounded-[1.4rem]"
            />
            <span className="absolute -right-3 -top-3 rounded-full bg-paper px-4 py-2 text-[0.6rem] font-semibold uppercase tracking-[0.25em] text-ink shadow-[0_0_0_2px_#111] md:-right-5 md:-top-5">
              Tap to zoom
            </span>
          </button>
        </Reveal>

        <Reveal className="lg:col-span-6" delay={120}>
          <p className="text-[0.68rem] font-semibold uppercase tracking-[0.4em] text-ink-soft">
            Case highlight
          </p>
          <h3 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight md:text-5xl">
            Shree Aarti
            <span className="block text-ink-soft">“One key to limitless living.”</span>
          </h3>
          <p className="mt-6 max-w-lg text-base font-medium leading-relaxed text-ink-soft md:text-lg">
            A launch-stage creative for a residential project nearing possession. The door handle
            and hanger turn the building into the idea itself: a single key that opens a lifestyle.
            Deep maroon and brushed gold carry the developer’s identity, while the RERA number, QR
            code and contact details stay clear and easy to find.
          </p>

          <dl className="mt-10 divide-y-2 divide-ink border-y-2 border-ink">
            {DETAILS.map(([k, v]) => (
              <div key={k} className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:gap-8">
                <dt className="w-28 shrink-0 text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-ink-soft">
                  {k}
                </dt>
                <dd className="text-sm font-bold md:text-base">{v}</dd>
              </div>
            ))}
          </dl>

          <ul className="mt-8 flex flex-wrap gap-3">
            {TAGS.map((t) => (
              <li
                key={t}
                className="rounded-full border-2 border-ink px-5 py-2.5 text-[0.7rem] font-semibold uppercase tracking-[0.18em]"
              >
                {t}
              </li>
            ))}
          </ul>

          <a
            href="#contact"
            className="mt-10 inline-block rounded-full bg-ink px-9 py-4 text-[0.7rem] font-semibold uppercase tracking-[0.26em] text-paper transition-transform duration-300 hover:scale-105"
          >
            Get a design like this
          </a>
        </Reveal>
      </div>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Shree Aarti poster"
          className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/90 p-4 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        >
          <button
            type="button"
            aria-label="Close"
            onClick={() => setOpen(false)}
            className="absolute right-5 top-5 flex h-12 w-12 items-center justify-center rounded-full bg-paper text-2xl font-bold text-ink"
          >
            ×
          </button>
          <img
            src={poster}
            alt="Shree Aarti poster, full size"
            className="max-h-full max-w-full rounded-2xl object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  )
}
