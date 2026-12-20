import type { Faq } from '../data/seo'
import { faqGraph } from '../data/schema'
import { JsonLd } from './JsonLd'
import { Reveal } from './Reveal'

interface FaqSectionProps {
  faqs: Faq[]
  heading?: string
}

/** Visible FAQs. The same questions are emitted as FAQPage JSON-LD, so markup always matches the page. */
export function FaqSection({ faqs, heading = 'Questions, answered.' }: FaqSectionProps) {
  return (
    <section id="faq" className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-36">
      <JsonLd data={faqGraph(faqs)} />
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <p className="text-[0.68rem] font-semibold uppercase tracking-[0.4em] text-ink-soft">FAQ</p>
          <h2 className="mt-5 text-4xl font-extrabold leading-[1.05] tracking-tight md:text-6xl">
            {heading}
          </h2>
        </Reveal>

        <Reveal className="lg:col-span-7" delay={100}>
          <div className="border-t-2 border-ink">
            {faqs.map((f, i) => (
              <details key={f.q} className="group border-b-2 border-ink" open={i === 0}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-lg font-extrabold tracking-tight marker:content-none md:text-xl [&::-webkit-details-marker]:hidden">
                  <h3 className="m-0 text-inherit">{f.q}</h3>
                  <span
                    aria-hidden
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-ink text-xl leading-none transition-transform duration-300 group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="max-w-2xl pb-7 text-base font-medium leading-relaxed text-ink-soft">
                  {f.a}
                </p>
              </details>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
