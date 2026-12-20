import keel from '../assets/keel-landing.jpg'
import { Reveal } from './Reveal'

const KEEL_URL = 'https://keel-fi.vercel.app/'

const TAGS = ['Landing page', 'Web design', 'Responsive', 'Live on the web']

export function Websites() {
  return (
    <section id="websites" className="ink-bg text-paper">
      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-36">
        <Reveal>
          <p className="text-[0.68rem] font-semibold uppercase tracking-[0.4em] text-paper/60">
            Websites · Featured work
          </p>
          <h2 className="mt-5 max-w-3xl text-4xl font-extrabold leading-[1.05] tracking-tight md:text-6xl">
            Sites that make a first impression.
          </h2>
        </Reveal>

        <div className="mt-16 grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:order-2 lg:col-span-7">
            <a
              href={KEEL_URL}
              target="_blank"
              rel="noreferrer"
              aria-label="Open the Keel website in a new tab"
              className="group block overflow-hidden rounded-[1.6rem] border-2 border-paper/70 bg-[#0e0e0e] shadow-[14px_14px_0_0_rgba(235,232,226,0.14)] transition-transform duration-500 hover:-translate-y-1 hover:-rotate-[0.6deg]"
            >
              {/* browser chrome */}
              <div className="flex items-center gap-3 border-b-2 border-paper/30 px-5 py-3.5">
                <span className="flex gap-1.5" aria-hidden>
                  <span className="h-3 w-3 rounded-full border-2 border-paper/70" />
                  <span className="h-3 w-3 rounded-full border-2 border-paper/70" />
                  <span className="h-3 w-3 rounded-full border-2 border-paper/70" />
                </span>
                <span className="min-w-0 flex-1 truncate rounded-full border-2 border-paper/30 px-4 py-1 text-center text-xs font-semibold tracking-wide text-paper/80">
                  keel-fi.vercel.app
                </span>
              </div>

              <div className="relative">
                <img
                  src={keel}
                  alt="Landing page of Keel: a city skyline at dusk under the headline 'Welcome to Fair Markets'."
                  width={1440}
                  height={900}
                  loading="lazy"
                  className="block w-full"
                />
                <span className="absolute inset-0 flex items-center justify-center bg-ink/55 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <span className="rounded-full bg-paper px-8 py-4 text-[0.7rem] font-semibold uppercase tracking-[0.26em] text-ink">
                    Visit live site ↗
                  </span>
                </span>
              </div>
            </a>
          </Reveal>

          <Reveal className="lg:order-1 lg:col-span-5" delay={120}>
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.4em] text-paper/60">
              Case highlight
            </p>
            <h3 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight md:text-5xl">
              Keel
              <span className="block text-paper/60">Welcome to Fair Markets.</span>
            </h3>
            <p className="mt-6 text-base font-medium leading-relaxed text-paper/75 md:text-lg">
              A landing page for fair fees on tokenized stocks. A full-screen city skyline sets the
              tone, one clear headline says what it is, and a single call to action leads straight
              into the product.
            </p>

            <ul className="mt-8 flex flex-wrap gap-3">
              {TAGS.map((t) => (
                <li
                  key={t}
                  className="rounded-full border-2 border-paper/60 px-5 py-2.5 text-[0.7rem] font-semibold uppercase tracking-[0.18em]"
                >
                  {t}
                </li>
              ))}
            </ul>

            <a
              href={KEEL_URL}
              target="_blank"
              rel="noreferrer"
              className="mt-10 inline-block rounded-full bg-paper px-9 py-4 text-[0.7rem] font-semibold uppercase tracking-[0.26em] text-ink transition-transform duration-300 hover:scale-105"
            >
              Visit the website ↗
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
