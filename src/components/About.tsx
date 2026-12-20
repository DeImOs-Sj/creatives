import { PRINCIPLES } from '../data/site'
import { Reveal } from './Reveal'

export function About() {
  return (
    <section id="about" className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-36">
      <div className="grid gap-14 lg:grid-cols-12">
        <Reveal className="lg:col-span-6">
          <p className="text-[0.68rem] font-semibold uppercase tracking-[0.4em] text-ink-soft">
            About Shloq
          </p>
          <h2 className="mt-5 text-4xl font-extrabold leading-[1.05] tracking-tight md:text-6xl">
            A small studio that cares about the details.
          </h2>
          <p className="mt-8 max-w-lg text-base font-medium leading-relaxed text-ink-soft md:text-lg">
            Shloq Creatives is a digital marketing, social media and design agency. We work closely
            with founders and growing businesses to build a brand people recognise and a presence
            that brings in real customers.
          </p>
          <p className="mt-5 max-w-lg text-base font-medium leading-relaxed text-ink-soft md:text-lg">
            You work directly with the people making your content, with no account-manager maze and
            no surprises.
          </p>
        </Reveal>

        <div className="flex flex-col gap-5 lg:col-span-6">
          {PRINCIPLES.map((p, i) => (
            <Reveal key={p.title} delay={i * 100}>
              <div className="rounded-[2rem] border-2 border-ink p-8 transition-transform duration-300 hover:-translate-y-1 hover:rotate-[0.4deg] md:p-10">
                <h3 className="text-xl font-extrabold tracking-tight md:text-2xl">{p.title}</h3>
                <p className="mt-3 text-sm font-medium leading-relaxed text-ink-soft md:text-base">
                  {p.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
