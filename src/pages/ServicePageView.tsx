import { Link } from 'react-router'
import poster from '../assets/shree-aarti.jpg'
import { Contact } from '../components/Contact'
import { FaqSection } from '../components/Faq'
import { JsonLd } from '../components/JsonLd'
import { Process } from '../components/Process'
import { Reveal } from '../components/Reveal'
import { usePageMeta } from '../components/usePageMeta'
import { breadcrumbGraph, serviceGraph, webPageGraph } from '../data/schema'
import { SERVICE_PAGES, type ServicePage } from '../data/seo'

export default function ServicePageView({ page }: { page: ServicePage }) {
  const path = `/${page.slug}`
  usePageMeta(path)
  const others = SERVICE_PAGES.filter((p) => p.slug !== page.slug)

  return (
    <>
      <JsonLd data={webPageGraph(path, page.metaTitle, page.metaDescription)} />
      <JsonLd data={serviceGraph(page)} />
      <JsonLd
        data={breadcrumbGraph([
          { name: 'Home', path: '/' },
          { name: page.name, path },
        ])}
      />

      {/* Intro */}
      <section className="mx-auto max-w-7xl px-6 pb-20 pt-36 lg:px-10 lg:pb-28 lg:pt-44">
        <nav aria-label="Breadcrumb" className="text-[0.68rem] font-semibold uppercase tracking-[0.3em] text-ink-soft">
          <Link to="/" className="underline-offset-4 hover:underline">
            Home
          </Link>
          <span aria-hidden className="mx-3">/</span>
          <span aria-current="page">{page.name}</span>
        </nav>

        <h1 className="mt-8 max-w-4xl text-4xl font-extrabold leading-[1.05] tracking-tight md:text-7xl">
          {page.h1}
        </h1>
        <p className="mt-8 max-w-2xl text-lg font-medium leading-relaxed text-ink-soft md:text-xl">
          {page.intro}
        </p>
        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <a
            href="#contact"
            className="rounded-full bg-ink px-9 py-4 text-center text-[0.7rem] font-semibold uppercase tracking-[0.26em] text-paper transition-transform duration-300 hover:scale-105"
          >
            Get a free consultation
          </a>
          <a
            href="#faq"
            className="rounded-full border-2 border-ink px-9 py-4 text-center text-[0.7rem] font-semibold uppercase tracking-[0.26em] transition-colors duration-300 hover:bg-ink hover:text-paper"
          >
            Read the FAQ
          </a>
        </div>
      </section>

      {/* What's included */}
      <section className="mx-auto max-w-7xl px-6 pb-24 lg:px-10 lg:pb-36">
        <Reveal>
          <h2 className="max-w-3xl text-3xl font-extrabold leading-[1.05] tracking-tight md:text-5xl">
            What’s included in {page.name.toLowerCase()}
          </h2>
        </Reveal>
        <ul className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {page.included.map((item, i) => (
            <Reveal as="li" key={item.title} delay={i * 70}>
              <div className="h-full rounded-[2rem] border-2 border-ink p-8 transition-transform duration-300 hover:-translate-y-1">
                <span className="text-sm font-semibold tracking-[0.3em] text-ink-soft">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-8 text-xl font-extrabold tracking-tight md:text-2xl">{item.title}</h3>
                <p className="mt-3 text-sm font-medium leading-relaxed text-ink-soft md:text-base">
                  {item.text}
                </p>
              </div>
            </Reveal>
          ))}
        </ul>
      </section>

      {/* Who it's for + related */}
      <section className="mx-auto max-w-7xl px-6 pb-24 lg:px-10 lg:pb-36">
        <div className="grid gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <h2 className="text-3xl font-extrabold leading-[1.05] tracking-tight md:text-5xl">
              Who it’s for
            </h2>
            <ul className="mt-8 space-y-4">
              {page.bestFor.map((b) => (
                <li key={b} className="flex items-start gap-4 text-base font-semibold md:text-lg">
                  <span className="mt-2 block h-3 w-3 shrink-0 rounded-[45%_55%_50%_50%] bg-ink" />
                  {b}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="lg:col-span-6" delay={100}>
            <h2 className="text-3xl font-extrabold leading-[1.05] tracking-tight md:text-5xl">
              Works well with
            </h2>
            <ul className="mt-8 space-y-4">
              {others.map((o) => (
                <li key={o.slug}>
                  <Link
                    to={`/${o.slug}`}
                    className="group flex items-center justify-between rounded-full border-2 border-ink px-7 py-4 text-sm font-semibold uppercase tracking-[0.2em] transition-colors duration-300 hover:bg-ink hover:text-paper"
                  >
                    {o.name}
                    <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {page.slug === 'graphic-design' && (
          <Reveal className="mt-20">
            <figure className="mx-auto max-w-sm">
              <img
                src={poster}
                alt="Shree Aarti campaign poster by Shloq Creatives for M S Naik & Co: a door handle and red door hanger framing a residential tower, headline 'One key to limitless living'."
                width={1100}
                height={1410}
                loading="lazy"
                className="block w-full rounded-[1.6rem] border-2 border-ink shadow-[12px_12px_0_0_rgba(17,17,17,0.18)]"
              />
              <figcaption className="mt-5 text-center text-xs font-semibold uppercase tracking-[0.25em] text-ink-soft">
                Shree Aarti · Campaign poster for M S Naik &amp; Co
              </figcaption>
            </figure>
          </Reveal>
        )}
      </section>

      <Process />
      <FaqSection faqs={page.faqs} heading={`${page.name}: your questions`} />
      <Contact />
    </>
  )
}
