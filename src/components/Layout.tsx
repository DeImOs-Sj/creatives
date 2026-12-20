import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router'
import { organizationGraph } from '../data/schema'
import { Footer } from './Footer'
import { JsonLd } from './JsonLd'
import { Navbar } from './Navbar'

export function Layout() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (!hash) window.scrollTo(0, 0)
  }, [pathname, hash])

  return (
    <>
      <JsonLd data={organizationGraph()} />
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  )
}
