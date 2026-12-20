import { PROCESS } from '../data/site'
import { Reveal } from './Reveal'

export function Process() {
  return (
    <section id="process" className="ink-bg text-paper">
      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-36">
        <Reveal>
          <p className="text-[0.68rem] font-semibold uppercase tracking-[0.4em] text-paper/60">
            How we work
          </p>
          <h2 className="mt-5 max-w-3xl text-4xl font-extrabold leading-[1.05] tracking-tight md:text-6xl">
            Simple steps, no mystery.
          </h2>
        </Reveal>

        <ol className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS.map((p, i) => (
            <Reveal as="li" key={p.step} delay={i * 100}>
              <div className="h-full rounded-[2rem] border-2 border-paper/30 p-8 transition-colors duration-300 hover:border-paper">
                <span className="text-sm font-semibold tracking-[0.3em] text-paper/60">{p.step}</span>
                <h3 className="mt-10 text-3xl font-extrabold tracking-tight">{p.title}</h3>
                <p className="mt-4 text-sm font-medium leading-relaxed text-paper/75">{p.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
