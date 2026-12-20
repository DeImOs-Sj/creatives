import { useEffect } from 'react'
import { Link } from 'react-router'

export default function NotFound() {
  useEffect(() => {
    const m = document.createElement('meta')
    m.name = 'robots'
    m.content = 'noindex'
    document.head.appendChild(m)
    return () => m.remove()
  }, [])

  return (
    <section className="mx-auto flex min-h-[80svh] max-w-3xl flex-col items-center justify-center px-6 text-center">
      <h1 className="text-5xl font-extrabold tracking-tight md:text-7xl">Page not found</h1>
      <p className="mt-6 text-lg font-medium text-ink-soft">That page doesn’t exist, but our work does.</p>
      <Link
        to="/"
        className="mt-10 rounded-full bg-ink px-9 py-4 text-[0.7rem] font-semibold uppercase tracking-[0.26em] text-paper"
      >
        Back to home
      </Link>
    </section>
  )
}
