import { SITE } from './site'

export interface Faq {
  q: string
  a: string
}

export interface ServicePage {
  slug: string
  name: string
  metaTitle: string
  metaDescription: string
  h1: string
  /** Answer-first opening paragraph: what it is, in plain words. */
  intro: string
  included: { title: string; text: string }[]
  bestFor: string[]
  faqs: Faq[]
}

export const SERVICE_PAGES: ServicePage[] = [
  {
    slug: 'digital-marketing',
    name: 'Digital Marketing',
    metaTitle: 'Digital Marketing Agency: Ads, SEO & Leads | Shloq Creatives',
    metaDescription:
      'Shloq Creatives runs Meta and Google ads, SEO, landing pages and email or WhatsApp campaigns that bring in real enquiries. Book a free consultation.',
    h1: 'Digital marketing that brings in real enquiries',
    intro:
      'Digital marketing is how a business gets found online by people who are already looking for what it sells. Shloq Creatives plans and runs the channels that fit your goal and budget (paid ads, search, landing pages and direct campaigns) and reports on what each rupee actually did.',
    included: [
      {
        title: 'Paid ads on Meta and Google',
        text: 'Campaign setup, audience and keyword targeting, ad creatives and weekly optimisation, so spend goes to what converts.',
      },
      {
        title: 'SEO and Google Business Profile',
        text: 'On-page fixes, content and local listing optimisation so customers find you when they search.',
      },
      {
        title: 'Landing pages',
        text: 'Fast, focused pages built for one action, whether that is a call, a form or a WhatsApp message.',
      },
      {
        title: 'Email and WhatsApp campaigns',
        text: 'Offers, follow-ups and reminders that bring past enquiries and customers back.',
      },
      {
        title: 'Analytics and reporting',
        text: 'Tracking set up properly and a monthly report in plain language: what worked, what we are changing.',
      },
    ],
    bestFor: [
      'Local shops, clinics and service businesses',
      'D2C and e-commerce brands',
      'Real estate and project launches',
      'Startups that need their first customers',
    ],
    faqs: [
      {
        q: 'How soon will I see results from digital marketing?',
        a: 'Paid ads can start producing enquiries within the first few weeks once tracking and creatives are live. SEO is slower: expect three to six months before search traffic grows meaningfully. We set expectations for each channel before we start.',
      },
      {
        q: 'Do you handle the ad budget?',
        a: 'Your ad budget is paid directly to Meta or Google from your own account, so you stay in control. Our fee covers strategy, setup, creatives, optimisation and reporting.',
      },
      {
        q: 'Which is better for my business, SEO or paid ads?',
        a: 'Paid ads give faster, more predictable enquiries. SEO builds lasting visibility and lowers cost over time. Most businesses benefit from starting with ads and building SEO alongside, and we recommend a mix based on your goals and budget.',
      },
      {
        q: 'How will I know it is working?',
        a: 'You receive a monthly report covering enquiries, cost per enquiry and the changes we are making next. Tracking is set up on your accounts so you can check the numbers yourself.',
      },
    ],
  },
  {
    slug: 'social-media-management',
    name: 'Social Media Management',
    metaTitle: 'Social Media Management Agency | Content & Reels | Shloq Creatives',
    metaDescription:
      'Shloq Creatives plans, designs, posts and manages your Instagram, Facebook, LinkedIn and YouTube. Content calendar, reels, community replies and monthly reports.',
    h1: 'Social media management that keeps your brand showing up',
    intro:
      'Social media management means planning, creating, posting and replying on your brand’s channels so your audience sees you consistently. Shloq Creatives handles strategy, content, scheduling and community management for Instagram, Facebook, LinkedIn and YouTube, and reviews performance with you every month.',
    included: [
      {
        title: 'Content strategy and calendar',
        text: 'A monthly plan built around your audience, your offers and the moments that matter in your industry.',
      },
      {
        title: 'Reels, carousels and stories',
        text: 'Designed and edited in-house so every post looks like it belongs to the same brand.',
      },
      {
        title: 'Posting and scheduling',
        text: 'Posts go out on time, at the times your audience is active, without you having to chase anyone.',
      },
      {
        title: 'Community management',
        text: 'Comments and messages answered promptly, so followers feel heard and enquiries do not slip away.',
      },
      {
        title: 'Monthly performance review',
        text: 'Reach, engagement and enquiries explained clearly, with what we will do differently next month.',
      },
    ],
    bestFor: [
      'Brands that post irregularly and want consistency',
      'Founders who have no time to run their own pages',
      'Businesses launching or refreshing their social presence',
      'Real estate, retail, food and service brands',
    ],
    faqs: [
      {
        q: 'Which social media platforms do you manage?',
        a: 'We manage Instagram, Facebook, LinkedIn and YouTube. We will recommend the platforms where your customers actually spend time instead of spreading your effort thin.',
      },
      {
        q: 'How many posts do I get each month?',
        a: 'It depends on the plan, the platforms and the mix of reels, carousels and static posts. We agree the exact numbers in writing before we start, so you know what you are getting.',
      },
      {
        q: 'Do I need to approve posts before they go live?',
        a: 'Yes, if you want to. We share the monthly calendar and creatives for your feedback first, and you can choose between approving everything or trusting us with routine posts.',
      },
      {
        q: 'Can you manage my social media if I have no content ready?',
        a: 'Yes. We create the designs, captions and short videos. We may ask for product photos, offers or a quick phone video now and then, which makes the content feel more authentic.',
      },
    ],
  },
  {
    slug: 'graphic-design',
    name: 'Graphic Design',
    metaTitle: 'Graphic Design Agency: Logos, Posters & Branding | Shloq Creatives',
    metaDescription:
      'Shloq Creatives designs logos, brand identities, social media creatives, posters, brochures and packaging that make your brand look unmistakably like you.',
    h1: 'Graphic design with a personality of its own',
    intro:
      'Graphic design is how your brand looks everywhere people meet it: logo, social posts, posters, brochures and packaging. Shloq Creatives designs identities and creatives with a clear idea behind them, so your brand is recognised, remembered and not mistaken for anyone else in your category.',
    included: [
      {
        title: 'Logo and brand identity',
        text: 'Logo, colours, typography and usage rules that keep your brand consistent everywhere.',
      },
      {
        title: 'Social media creatives',
        text: 'Post, story and ad designs built as a system, so your feed looks designed and not assembled.',
      },
      {
        title: 'Posters, flyers and brochures',
        text: 'Print and digital layouts with a clear message, hierarchy and call to action.',
      },
      {
        title: 'Packaging and labels',
        text: 'Packaging designs that stand out on the shelf and carry your brand story.',
      },
      {
        title: 'Pitch decks and presentations',
        text: 'Clean, persuasive slides that make your story easy to follow and easy to say yes to.',
      },
    ],
    bestFor: [
      'New businesses that need a brand identity',
      'Real estate developers and project launches',
      'Brands that want their social media to look consistent',
      'Companies preparing a pitch, brochure or catalogue',
    ],
    faqs: [
      {
        q: 'What do I get when I order a logo design?',
        a: 'You receive logo concepts built around your business, revisions on the chosen direction, and final files for web, print and social media. We can also extend it into a full brand identity with colours and typography.',
      },
      {
        q: 'How many revisions are included?',
        a: 'Each project includes rounds of revisions agreed in advance, so feedback stays focused and timelines stay predictable.',
      },
      {
        q: 'Can you design just for social media, without full management?',
        a: 'Yes. You can hire us only for graphic design, such as monthly sets of post creatives, a poster or a brochure, without any other service.',
      },
      {
        q: 'Do you design for print as well as digital?',
        a: 'Yes. We deliver print-ready files for posters, flyers, brochures and packaging, along with digital versions for social media and the web.',
      },
    ],
  },
]

export const HOME_FAQS: Faq[] = [
  {
    q: 'What does Shloq Creatives do?',
    a: 'Shloq Creatives is a digital marketing, social media management and graphic design agency. We help businesses get found online, stay consistent on social media and look unmistakably like themselves.',
  },
  {
    q: 'Which services do you offer?',
    a: 'Three core services: digital marketing (paid ads, SEO, landing pages, email and WhatsApp campaigns), social media management (strategy, content, posting and community management) and graphic design (logos, brand identity, social creatives, posters, brochures and packaging). We also design and launch websites.',
  },
  {
    q: 'How much do your services cost?',
    a: 'Pricing depends on the scope: platforms, number of posts, ad channels or design deliverables. After a short call we send a clear, fixed quote so you know exactly what you are paying for.',
  },
  {
    q: 'Do you work with small businesses and startups?',
    a: 'Yes. We work with founders, local businesses and growing brands, and we scale our work to fit your stage and budget.',
  },
  {
    q: 'Can I hire you for just one service?',
    a: 'Yes. You can hire us for graphic design alone, social media alone, or run all three together. Many clients start with one and add others as they grow.',
  },
  {
    q: 'How do I get started?',
    a: `Call or WhatsApp ${SITE.phoneDisplay}, email ${SITE.email}, or send the enquiry form on this page. We reply quickly, learn about your business and suggest the right plan.`,
  },
]

export const SITE_TITLE = 'Shloq Creatives: Digital Marketing & Social Media Agency'
export const SITE_DESCRIPTION =
  'Shloq Creatives is a digital marketing, social media management and graphic design agency. Ads, SEO, content, branding and websites that bring in customers.'

export interface RouteMeta {
  path: string
  title: string
  description: string
  changefreq: 'weekly' | 'monthly'
  priority: string
}

export const ROUTES: RouteMeta[] = [
  { path: '/', title: SITE_TITLE, description: SITE_DESCRIPTION, changefreq: 'weekly', priority: '1.0' },
  ...SERVICE_PAGES.map((p) => ({
    path: `/${p.slug}`,
    title: p.metaTitle,
    description: p.metaDescription,
    changefreq: 'monthly' as const,
    priority: '0.9',
  })),
]
