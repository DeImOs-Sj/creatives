import { About } from '../components/About'
import { Contact } from '../components/Contact'
import { FaqSection } from '../components/Faq'
import { Hero } from '../components/Hero'
import { JsonLd } from '../components/JsonLd'
import { Marquee } from '../components/Marquee'
import { Process } from '../components/Process'
import { Services } from '../components/Services'
import { usePageMeta } from '../components/usePageMeta'
import { Websites } from '../components/Websites'
import { Work } from '../components/Work'
import { webPageGraph } from '../data/schema'
import { HOME_FAQS, SITE_DESCRIPTION, SITE_TITLE } from '../data/seo'

export default function Home() {
  usePageMeta('/')
  return (
    <>
      <JsonLd data={webPageGraph('/', SITE_TITLE, SITE_DESCRIPTION)} />
      <Hero />
      <Marquee />
      <Services />
      <Work />
      <Websites />
      <About />
      <Process />
      <FaqSection faqs={HOME_FAQS} />
      <Contact />
    </>
  )
}
