import { NAV_LINKS, SERVICES, SITE } from '../data/site'
import { Logo } from './Logo'

export function Footer() {
  return (
    <footer className="ink-bg text-paper">
      <div className="mx-auto max-w-7xl px-6 pb-10 pt-20 lg:px-10">
        <div className="flex flex-col items-start justify-between gap-12 md:flex-row md:items-end">
          <div>
            <Logo className="w-[min(70vw,380px)] text-paper" />
            <p className="mt-5 pl-1 text-sm font-semibold uppercase tracking-[0.5em]">Creatives</p>
          </div>

          <div className="grid grid-cols-2 gap-10 text-sm font-medium sm:grid-cols-3">
            <ul className="space-y-3">
              {SERVICES.map((sv) => (
                <li key={sv.slug}>
                  <a href={`/${sv.slug}`} className="transition-opacity hover:opacity-60">
                    {sv.title}
                  </a>
                </li>
              ))}
            </ul>
            <ul className="space-y-3">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="transition-opacity hover:opacity-60">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
            <ul className="space-y-3">
              <li>
                <a href={SITE.phoneHref} className="transition-opacity hover:opacity-60">
                  {SITE.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${SITE.email}`} className="break-all transition-opacity hover:opacity-60">
                  {SITE.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col justify-between gap-3 border-t border-paper/25 pt-6 text-xs font-medium text-paper/60 sm:flex-row">
          <p>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
          <p>Digital marketing · Social media · Graphic design</p>
        </div>
      </div>
    </footer>
  )
}
