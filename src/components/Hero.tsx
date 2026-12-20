import { Logo } from './Logo'

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-6 pb-16 pt-28 text-center"
    >
      <p className="mb-10 text-[0.65rem] font-semibold uppercase tracking-[0.4em] text-ink-soft md:text-xs">
        Digital marketing · Social media · Graphic design
      </p>

      <h1 className="m-0">
        <span className="sr-only">Shloq Creatives: digital marketing, social media management and graphic design agency</span>
        <Logo className="w-[min(82vw,760px)] animate-float text-ink" />
      </h1>

      <p
        aria-hidden
        className="mt-10 text-xl font-semibold uppercase tracking-[0.5em] text-ink md:text-3xl md:tracking-[0.6em]"
      >
        <span className="pl-[0.5em]">Creatives</span>
      </p>

      <p className="mx-auto mt-12 max-w-xl text-base font-medium leading-relaxed text-ink-soft md:text-lg">
        We make brands hard to scroll past. Strategy, content and design from one small, hands-on
        team.
      </p>

      <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
        <a
          href="#contact"
          className="rounded-full bg-ink px-9 py-4 text-[0.7rem] font-semibold uppercase tracking-[0.26em] text-paper transition-transform duration-300 hover:scale-105"
        >
          Start a project
        </a>
        <a
          href="#services"
          className="rounded-full border-2 border-ink px-9 py-4 text-[0.7rem] font-semibold uppercase tracking-[0.26em] transition-colors duration-300 hover:bg-ink hover:text-paper"
        >
          What we do
        </a>
      </div>

    </section>
  )
}
