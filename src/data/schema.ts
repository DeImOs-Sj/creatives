import { SERVICE_PAGES, SITE_DESCRIPTION, type Faq, type ServicePage } from './seo'
import { SITE } from './site'

const ORG_ID = `${SITE.url}/#org`
const SITE_ID = `${SITE.url}/#website`
const CTX = 'https://schema.org'

/** Business + website entities. Rendered on every page so all other schema can point at them. */
export function organizationGraph() {
  return {
    '@context': CTX,
    '@graph': [
      {
        '@type': ['ProfessionalService', 'Organization'],
        '@id': ORG_ID,
        name: 'Shloq Creatives',
        alternateName: 'Shloq',
        url: SITE.url,
        logo: { '@type': 'ImageObject', url: `${SITE.url}/logo-512.png`, width: 512, height: 512 },
        image: `${SITE.url}/og-image.png`,
        description: SITE_DESCRIPTION,
        telephone: '+918888890180',
        email: SITE.email,
        areaServed: { '@type': 'Country', name: 'India' },
        ...(SITE.city
          ? {
              address: {
                '@type': 'PostalAddress',
                addressLocality: SITE.city,
                addressCountry: SITE.country,
              },
            }
          : {}),
        contactPoint: [
          {
            '@type': 'ContactPoint',
            contactType: 'customer service',
            telephone: '+918888890180',
            email: SITE.email,
          },
        ],
        knowsAbout: [
          'Digital marketing',
          'Social media management',
          'Graphic design',
          'Brand identity',
          'Search engine optimisation',
        ],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Services',
          itemListElement: SERVICE_PAGES.map((p) => ({
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name: p.name, url: `${SITE.url}/${p.slug}` },
          })),
        },
      },
      {
        '@type': 'WebSite',
        '@id': SITE_ID,
        url: SITE.url,
        name: 'Shloq Creatives',
        inLanguage: 'en',
        publisher: { '@id': ORG_ID },
      },
    ],
  }
}

export function webPageGraph(path: string, name: string, description: string) {
  return {
    '@context': CTX,
    '@type': 'WebPage',
    '@id': `${SITE.url}${path === '/' ? '/' : path}#webpage`,
    url: `${SITE.url}${path === '/' ? '' : path}`,
    name,
    description,
    isPartOf: { '@id': SITE_ID },
    about: { '@id': ORG_ID },
    inLanguage: 'en',
  }
}

export function faqGraph(faqs: Faq[]) {
  return {
    '@context': CTX,
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }
}

export function serviceGraph(page: ServicePage) {
  const url = `${SITE.url}/${page.slug}`
  return {
    '@context': CTX,
    '@type': 'Service',
    '@id': `${url}#service`,
    name: page.name,
    serviceType: page.name,
    description: page.metaDescription,
    url,
    provider: { '@id': ORG_ID },
    areaServed: { '@type': 'Country', name: 'India' },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: `${page.name} services`,
      itemListElement: page.included.map((i) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: i.title, description: i.text },
      })),
    },
  }
}

export function breadcrumbGraph(items: { name: string; path: string }[]) {
  return {
    '@context': CTX,
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: `${SITE.url}${it.path === '/' ? '' : it.path}`,
    })),
  }
}
