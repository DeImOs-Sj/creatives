import { useRef, useState } from 'react'
import { SERVICES, SITE } from '../data/site'
import { Reveal } from './Reveal'

const field =
  'w-full rounded-2xl border-2 border-ink/80 bg-transparent px-5 py-4 text-sm font-medium outline-none transition-shadow placeholder:text-ink/40 focus:shadow-[4px_4px_0_0_#111]'

type Channel = 'email' | 'whatsapp'

export function Contact() {
  const formRef = useRef<HTMLFormElement>(null)
  const [sentVia, setSentVia] = useState<Channel | null>(null)

  function send(channel: Channel) {
    const form = formRef.current
    if (!form || !form.reportValidity()) return
    const data = new FormData(form)
    const get = (k: string) => String(data.get(k) ?? '').trim()

    const lines = [
      `Name: ${get('name')}`,
      `Email: ${get('email')}`,
      `Phone: ${get('phone') || '-'}`,
      `Service: ${get('service')}`,
      '',
      get('message'),
    ]

    if (channel === 'email') {
      const subject = `New enquiry from ${get('name')} — ${get('service')}`
      window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`
    } else {
      const text = `Hi Shloq Creatives, I'd like to enquire about ${get('service')}.\n\n${lines.join('\n')}`
      window.open(`${SITE.whatsappHref}?text=${encodeURIComponent(text)}`, '_blank', 'noopener')
    }
    setSentVia(channel)
  }

  return (
    <section id="contact" className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-36">
      <div className="grid gap-14 lg:grid-cols-12">
        <Reveal className="lg:col-span-6">
          <p className="text-[0.68rem] font-semibold uppercase tracking-[0.4em] text-ink-soft">
            Contact
          </p>
          <h2 className="mt-5 text-4xl font-extrabold leading-[1.05] tracking-tight md:text-6xl">
            Let’s make something people remember.
          </h2>
          <p className="mt-8 max-w-md text-base font-medium leading-relaxed text-ink-soft md:text-lg">
            Tell us about your business and what you’re trying to achieve. We’ll get back to you
            quickly.
          </p>

          <dl className="mt-12 space-y-8">
            <div>
              <dt className="text-[0.65rem] font-semibold uppercase tracking-[0.35em] text-ink-soft">
                Call or WhatsApp
              </dt>
              <dd className="mt-2">
                <a
                  href={SITE.phoneHref}
                  className="text-3xl font-extrabold tracking-tight underline decoration-2 underline-offset-8 transition-opacity hover:opacity-60 md:text-4xl"
                >
                  {SITE.phoneDisplay}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-[0.65rem] font-semibold uppercase tracking-[0.35em] text-ink-soft">
                Email
              </dt>
              <dd className="mt-2">
                <a
                  href={`mailto:${SITE.email}`}
                  className="break-all text-xl font-extrabold tracking-tight underline decoration-2 underline-offset-8 transition-opacity hover:opacity-60 md:text-3xl"
                >
                  {SITE.email}
                </a>
              </dd>
            </div>
          </dl>

          <a
            href={`${SITE.whatsappHref}?text=${encodeURIComponent('Hi Shloq Creatives, I would like to know more about your services.')}`}
            target="_blank"
            rel="noreferrer"
            className="mt-10 inline-block rounded-full border-2 border-ink px-8 py-4 text-[0.7rem] font-semibold uppercase tracking-[0.26em] transition-colors duration-300 hover:bg-ink hover:text-paper"
          >
            Chat on WhatsApp
          </a>
        </Reveal>

        <Reveal className="lg:col-span-6" delay={120}>
          <form
            ref={formRef}
            onSubmit={(e) => {
              e.preventDefault()
              send('email')
            }}
            className="rounded-[2.5rem] border-2 border-ink bg-paper-deep/40 p-7 md:p-10"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className="sr-only">Your name</span>
                <input name="name" required placeholder="Your name" autoComplete="name" className={field} />
              </label>
              <label className="block">
                <span className="sr-only">Email address</span>
                <input
                  name="email"
                  type="email"
                  required
                  placeholder="Email address"
                  autoComplete="email"
                  className={field}
                />
              </label>
              <label className="block">
                <span className="sr-only">Phone (optional)</span>
                <input
                  name="phone"
                  type="tel"
                  placeholder="Phone (optional)"
                  autoComplete="tel"
                  className={field}
                />
              </label>
              <label className="relative block">
                <span className="sr-only">Service</span>
                <select name="service" defaultValue={SERVICES[0].title} className={`${field} cursor-pointer appearance-none pr-12`}>
                  {SERVICES.map((s) => (
                    <option key={s.id} value={s.title}>
                      {s.title}
                    </option>
                  ))}
                  <option value="Not sure yet">Not sure yet</option>
                </select>
                <svg
                  aria-hidden
                  viewBox="0 0 20 20"
                  className="pointer-events-none absolute right-5 top-1/2 h-4 w-4 -translate-y-1/2"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M4 7l6 6 6-6" />
                </svg>
              </label>
              <label className="block sm:col-span-2">
                <span className="sr-only">Tell us about your project</span>
                <textarea
                  name="message"
                  required
                  rows={5}
                  placeholder="Tell us about your project"
                  className={`${field} resize-none`}
                />
              </label>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <button
                type="submit"
                className="rounded-full bg-ink px-6 py-4 text-[0.7rem] font-semibold uppercase tracking-[0.26em] text-paper transition-transform duration-300 hover:scale-[1.03]"
              >
                Send by email
              </button>
              <button
                type="button"
                onClick={() => send('whatsapp')}
                className="rounded-full border-2 border-ink px-6 py-4 text-[0.7rem] font-semibold uppercase tracking-[0.26em] transition-colors duration-300 hover:bg-ink hover:text-paper"
              >
                Send on WhatsApp
              </button>
            </div>
            <p className="mt-4 text-center text-xs font-medium text-ink-soft" role="status">
              {sentVia === 'email' &&
                `Your email app should have opened. No luck? Write to ${SITE.email} or use WhatsApp.`}
              {sentVia === 'whatsapp' && 'WhatsApp opened with your message ready. Just press send.'}
              {sentVia === null && 'Pick email or WhatsApp. Your details are filled in for you.'}
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
