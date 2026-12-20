export const SITE = {
  name: 'Shloq Creatives',
  phone: '8888890180',
  phoneDisplay: '+91 88888 90180',
  phoneHref: 'tel:+918888890180',
  whatsappHref: 'https://wa.me/918888890180',
  email: 'shlokjagtap2012@gmail.com',
  /** Canonical origin. Change this when you move to a custom domain. */
  url: 'https://shloq.vercel.app',
  /** Add your city (e.g. 'Pune') to localise titles, schema and copy. Leave '' until you decide. */
  city: '',
  country: 'IN',
} as const

export const NAV_LINKS = [
  { label: 'Services', href: '/#services' },
  { label: 'Work', href: '/#work' },
  { label: 'Websites', href: '/#websites' },
  { label: 'About', href: '/#about' },
  { label: 'FAQ', href: '/#faq' },
  { label: 'Contact', href: '/#contact' },
] as const

export interface Service {
  id: string
  slug: string
  title: string
  blurb: string
  items: string[]
}

export const SERVICES: Service[] = [
  {
    id: '01',
    slug: 'digital-marketing',
    title: 'Digital Marketing',
    blurb:
      'Get in front of the people already looking for what you sell, and turn the attention into enquiries and sales.',
    items: [
      'Paid ads (Meta & Google)',
      'SEO & Google Business',
      'Landing pages',
      'Email & WhatsApp campaigns',
      'Analytics & reporting',
    ],
  },
  {
    id: '02',
    slug: 'social-media-management',
    title: 'Social Media Management',
    blurb:
      'A feed with a point of view. We plan, create, post and reply, so your brand shows up consistently without you chasing it.',
    items: [
      'Content strategy & calendar',
      'Reels, carousels & stories',
      'Posting & scheduling',
      'Community management',
      'Monthly performance review',
    ],
  },
  {
    id: '03',
    slug: 'graphic-design',
    title: 'Graphic Design',
    blurb:
      'Visuals with personality: identities and creatives that look like you and not like everyone else in your category.',
    items: [
      'Logo & brand identity',
      'Social media creatives',
      'Posters, flyers & brochures',
      'Packaging & labels',
      'Pitch decks & presentations',
    ],
  },
]

export const PROCESS = [
  {
    step: '01',
    title: 'Listen',
    text: 'A short call to understand your business, your customers and what success looks like for you.',
  },
  {
    step: '02',
    title: 'Plan',
    text: 'We map out the channels, content and budget, with clear goals and nothing vague.',
  },
  {
    step: '03',
    title: 'Create',
    text: 'Designs, copy and campaigns are made in-house and shared with you for feedback before going live.',
  },
  {
    step: '04',
    title: 'Grow',
    text: 'We track what works, cut what doesn’t and report back in plain language, every month.',
  },
]

export const PRINCIPLES = [
  {
    title: 'Ideas before pixels',
    text: 'Every post, ad and logo starts with a reason. If we can’t explain why it exists, it doesn’t ship.',
  },
  {
    title: 'Consistent, not noisy',
    text: 'A steady, recognisable presence beats a burst of random posts. We build rhythm you can sustain.',
  },
  {
    title: 'Straight talk',
    text: 'Clear timelines, clear pricing and honest numbers. You always know what we’re doing and why.',
  },
]
