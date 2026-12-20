import { Link } from 'react-router'
import { SERVICES } from '../data/site'
import { Reveal } from './Reveal'

export function Services() {
  return (
    <section id="services" className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-36">
      <Reveal>
        <p className="text-[0.68rem] font-semibold uppercase tracking-[0.4em] text-ink-soft">
          What we do
        </p>
        <h2 className="mt-5 max-w-3xl text-4xl font-extrabold leading-[1.05] tracking-tight md:text-6xl">
          Three things, done properly.
        </h2>
      </Reveal>

      <div className="mt-16 border-t-2 border-ink">
        {SERVICES.map((s, i) => (
          <Reveal key={s.id} delay={i * 80}>
            <article className="group grid gap-6 border-b-2 border-ink px-2 py-10 transition-colors duration-500 hover:bg-ink hover:text-paper md:grid-cols-12 md:gap-8 md:px-6 md:py-14">
              <span className="text-sm font-semibold tracking-[0.3em] md:col-span-1 md:pt-3">
                {s.id}
              </span>
              <div className="md:col-span-5">
                <h3 className="text-3xl font-extrabold leading-tight tracking-tight md:text-5xl">
                  {s.title}
                </h3>
                <p className="mt-5 max-w-md text-base font-medium leading-relaxed text-ink-soft transition-colors duration-500 group-hover:text-paper/75">
                  {s.blurb}
                </p>
                <Link
                  to={`/${s.slug}`}
                  className="mt-6 inline-block text-[0.7rem] font-semibold uppercase tracking-[0.26em] underline decoration-2 underline-offset-8"
                >
                  Explore {s.title} →
                </Link>
              </div>
              <ul className="flex flex-wrap content-start gap-3 md:col-span-6 md:justify-end md:pt-3">
                {s.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border-2 border-current px-5 py-2.5 text-[0.7rem] font-semibold uppercase tracking-[0.18em]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
