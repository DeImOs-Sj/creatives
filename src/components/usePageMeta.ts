import { useEffect } from 'react'
import { ROUTES } from '../data/seo'
import { SITE } from '../data/site'

function setTag(selector: string, create: () => HTMLElement, attr: string, value: string) {
  let el = document.head.querySelector<HTMLElement>(selector)
  if (!el) {
    el = create()
    document.head.appendChild(el)
  }
  el.setAttribute(attr, value)
}

const meta = (key: 'name' | 'property', val: string) => () => {
  const m = document.createElement('meta')
  m.setAttribute(key, val)
  return m
}

/**
 * Keeps <head> in sync on client-side navigation. The prerender step writes the same
 * tags into the static HTML, so crawlers never depend on this running.
 */
export function usePageMeta(path: string) {
  useEffect(() => {
    const route = ROUTES.find((r) => r.path === path)
    if (!route) return
    const url = `${SITE.url}${path === '/' ? '' : path}`
    document.title = route.title
    setTag('meta[name="description"]', meta('name', 'description'), 'content', route.description)
    setTag('link[rel="canonical"]', () => Object.assign(document.createElement('link'), { rel: 'canonical' }), 'href', url)
    setTag('meta[property="og:title"]', meta('property', 'og:title'), 'content', route.title)
    setTag('meta[property="og:description"]', meta('property', 'og:description'), 'content', route.description)
    setTag('meta[property="og:url"]', meta('property', 'og:url'), 'content', url)
    setTag('meta[name="twitter:title"]', meta('name', 'twitter:title'), 'content', route.title)
    setTag('meta[name="twitter:description"]', meta('name', 'twitter:description'), 'content', route.description)
  }, [path])
}
