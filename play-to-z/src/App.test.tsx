import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import App from './App'
import testimonials from './assets/Testimonials.json'
import { services } from './pages/services'
import indexHtml from '../index.html?raw'

const routes = [
  { path: '/', heading: /More connection.*Less guesswork/ },
  { path: '/about', heading: /A little more about.*person behind the leash/ },
  { path: '/services', heading: /We're helping you raise a/ },
  { path: '/contact', heading: /Good things start.*a hello/ },
  { path: '/faq', heading: /Frequently asked questions/ },
  { path: '/cancellation-policy', heading: /Play to Z.*Cancellation.*Rescheduling Policy/ },
  { path: '/blog', heading: /Notes for life/ },
]

afterEach(() => {
  cleanup()
  vi.useRealTimers()
  delete window.gtag
  vi.unstubAllGlobals()
  window.history.replaceState(null, '', '/')
})

it('embeds the Google tag in the document head after the meta tags', () => {
  const head = indexHtml.match(/<head>([\s\S]*?)<\/head>/)?.[1] ?? ''
  const tagLoader = head.indexOf('https://www.googletagmanager.com/gtag/js?id=G-BGL5BKJ789')
  const charsetMeta = head.indexOf('<meta charset=')
  const viewportMeta = head.indexOf('<meta name="viewport"')
  const inlineTag = head.indexOf('function gtag(){dataLayer.push(arguments);}')

  expect(charsetMeta).toBeGreaterThanOrEqual(0)
  expect(viewportMeta).toBeGreaterThan(charsetMeta)
  expect(tagLoader).toBeGreaterThan(viewportMeta)
  expect(inlineTag).toBeGreaterThan(tagLoader)
  expect(head).toContain("gtag('js', new Date());")
  expect(head).toContain("gtag('config', 'G-BGL5BKJ789', { send_page_view: false });")
  expect(head).not.toContain('gtm.js')
  expect(head).toContain('property="og:image" content="https://playtozdogtraining.com.au/social-preview.jpg"')
  expect(head).toContain('name="twitter:card" content="summary_large_image"')
  expect(head).toContain('with the trainer and her two dogs')
})

it('includes truthful ProfessionalService structured data without a street address', () => {
  const jsonLd = indexHtml.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1]
  expect(jsonLd).toBeTruthy()

  const schema = JSON.parse(jsonLd!)
  expect(schema['@context']).toBe('https://schema.org')
  expect(schema['@type']).toBe('ProfessionalService')
  expect(schema.name).toBe('Play to Z Dog Training')
  expect(schema.telephone).toBe('+61401363375')
  expect(schema.email).toBe('kelsey@playtozdogtraining.com.au')
  expect(schema.areaServed.name).toBe('Werribee, Victoria, Australia')
  expect(schema.sameAs).toHaveLength(2)
  expect(schema.hasOfferCatalog.itemListElement).toHaveLength(5)
  expect(schema.hasOfferCatalog.itemListElement.map((offer: { itemOffered: { name: string } }) =>
    offer.itemOffered.name,
  )).toContain('Advanced and targeted skills')
  expect(schema.address).toBeUndefined()
  expect(schema.openingHours).toBeUndefined()
})

describe.each(routes)('$path route', ({ path, heading }) => {
  it('loads its page content', async () => {
    window.history.pushState(null, '', path)
    render(<App />)

    expect(await screen.findByRole('heading', { name: heading })).toBeTruthy()
  })
})

it('updates the page title, description, canonical URL, and robots directive for a route', async () => {
  window.history.pushState(null, '', '/services')
  render(<App />)

  expect(await screen.findByRole('heading', { name: /We're helping you raise a/ })).toBeTruthy()
  expect(document.title).toBe('Mobile Dog Training | Play to Z Dog Training')
  expect(document.querySelector<HTMLMetaElement>('meta[name="description"]')?.content).toContain('Werribee')
  expect(document.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.href).toBe(
    'https://playtozdogtraining.com.au/services',
  )
  expect(document.querySelector<HTMLMetaElement>('meta[name="robots"]')?.content).toBe('index,follow')
  expect(document.querySelector<HTMLMetaElement>('meta[property="og:title"]')?.content).toBe(document.title)
  expect(document.querySelector<HTMLMetaElement>('meta[property="og:description"]')?.content).toContain('Werribee')
  expect(document.querySelector<HTMLMetaElement>('meta[property="og:url"]')?.content).toBe(
    'https://playtozdogtraining.com.au/services',
  )
  expect(document.querySelector<HTMLMetaElement>('meta[name="twitter:card"]')?.content).toBe('summary_large_image')
  expect(document.querySelector<HTMLMetaElement>('meta[name="twitter:image"]')?.content).toBe(
    'https://playtozdogtraining.com.au/social-preview.jpg',
  )
  expect(document.querySelector<HTMLMetaElement>('meta[property="og:image:alt"]')?.content).toContain(
    'her two dogs',
  )
})

it('marks unknown routes as not indexable', async () => {
  window.history.pushState(null, '', '/not-a-page')
  render(<App />)

  expect(await screen.findByRole('heading', { name: /That page wandered/ })).toBeTruthy()
  expect(document.querySelector<HTMLMetaElement>('meta[name="robots"]')?.content).toBe('noindex,follow')
  expect(document.querySelector('link[rel="canonical"]')).toBeNull()
})

it('renders every testimonial from the source data in the page', () => {
  window.history.pushState(null, '', '/')
  const { container } = render(<App />)

  expect(container.querySelectorAll('.testimonial')).toHaveLength(testimonials.length)
  for (const testimonial of testimonials) {
    expect(screen.getByText(testimonial.Quote)).toBeTruthy()
    expect(screen.getByText(testimonial.Author)).toBeTruthy()
  }
})

it('links each homepage service offering to the services page', () => {
  window.history.pushState(null, '', '/')
  render(<App />)

  expect(screen.getByRole('heading', { name: 'What we offer' })).toBeTruthy()
  expect(screen.getByRole('link', { name: 'Explore Begin — Puppy Foundations' }).getAttribute('href')).toBe('/services')
  expect(screen.getByRole('link', { name: 'Explore Learn — Initial Consultation' }).getAttribute('href')).toBe('/services')
  expect(screen.getByRole('link', { name: 'Explore Grow — Life Manners' }).getAttribute('href')).toBe('/services')
  expect(screen.getByRole('link', { name: 'Explore Thrive — Advanced and Targeted Skills' }).getAttribute('href')).toBe('/services')
})

it('shows service pricing and the in-home travel fees', () => {
  vi.useFakeTimers()
  vi.setSystemTime(new Date('2026-12-25T12:00:00+11:00'))
  window.history.pushState(null, '', '/services')
  const { container } = render(<App />)

  expect(screen.getByText(/^\$395/)).toBeTruthy()
  expect(container.querySelectorAll('.service-price-promotional')).toHaveLength(4)
  expect(screen.getByText(/Promotional prices start 26 December 2026/)).toBeTruthy()
  expect(screen.getByText('Save $95')).toBeTruthy()
  expect(screen.getByText('Save $45')).toBeTruthy()
  expect(screen.getAllByText('Save $65')).toHaveLength(2)
  expect(screen.getAllByText('Save $55')).toHaveLength(2)
  expect(screen.getByRole('img', {
    name: 'Hawk, Kelpie cross playing on his bed with a toy in his mouth, looking up at the camera',
  }).getAttribute('src')).toContain('PuppyServices-card')
  expect(screen.getByText('$145')).toBeTruthy()
  expect(screen.getByRole('heading', { name: 'In-home sessions & travel' })).toBeTruthy()
  expect(screen.getByText('Within 10 km')).toBeTruthy()
  expect(screen.getByText(/\$15 per appointment/)).toBeTruthy()
  expect(Array.from(container.querySelectorAll('.service-keyword'), (word) => word.textContent)).toEqual([
    ...services.filter((service) => service.display).map((service) => service.title.split(' ')[0]),
  ])
  expect(container.querySelectorAll('.service-card')).toHaveLength(services.filter((service) => service.display).length)
  for (const service of services.filter((item) => item.display)) {
    expect(screen.getByRole('img', { name: service.imageAlt }).getAttribute('style')).toContain(
      `object-position: ${service.imagePosition ?? 'center'}`,
    )
  }
})

it('shows the dated promotional prices and year-round meet-and-greet during the offer', () => {
  vi.useFakeTimers()
  vi.setSystemTime(new Date('2027-01-11T12:00:00+11:00'))
  window.history.pushState(null, '', '/services')
  const { container } = render(<App />)

  expect(screen.getByRole('heading', { name: 'Promotional prices are now available' })).toBeTruthy()
  expect(screen.getByText(/26 December 2026 through 11 January 2027/)).toBeTruthy()
  expect(container.querySelectorAll('.service-price-promotional')).toHaveLength(4)
  expect(screen.getByText('Save $95')).toBeTruthy()
  expect(screen.getByText('Save $45')).toBeTruthy()
  expect(screen.getAllByText('Save $65')).toHaveLength(2)
  expect(screen.getAllByText('Save $55')).toHaveLength(2)
  expect(screen.getByRole('heading', { name: 'Free meet-and-greet' })).toBeTruthy()
  expect(screen.getByText(/not required to access promotional prices/)).toBeTruthy()
  expect(screen.getByRole('heading', { name: /Thrive - Advanced and Targeted Skills/ })).toBeTruthy()
})

it('returns to usual pricing after the promotional period and keeps the meet-and-greet', () => {
  vi.useFakeTimers()
  vi.setSystemTime(new Date('2027-01-12T00:00:00+11:00'))
  window.history.pushState(null, '', '/services')
  const { container } = render(<App />)

  expect(screen.queryByRole('heading', { name: 'Promotional prices are now available' })).toBeNull()
  expect(container.querySelectorAll('.service-price-promotional')).toHaveLength(0)
  expect(screen.getByText(/^\$395/)).toBeTruthy()
  expect(screen.getByText('$145 (1 x 90 minute session)')).toBeTruthy()
  expect(screen.getByRole('heading', { name: 'Free meet-and-greet' })).toBeTruthy()
})

it('hides services whose display flag is false', () => {
  const service = services[0]
  service.display = false

  try {
    window.history.pushState(null, '', '/services')
    render(<App />)

    expect(screen.queryByRole('heading', { name: /Begin - Puppy Foundations/ })).toBeNull()
    expect(screen.getByRole('heading', { name: /Learn - Initial Consultation/ })).toBeTruthy()
  } finally {
    service.display = true
  }
})

it('tracks service enquiry clicks with a stable service identifier', () => {
  const gtag = vi.fn()
  window.gtag = gtag
  window.history.pushState(null, '', '/services')
  render(<App />)

  fireEvent.click(screen.getByRole('link', { name: 'Ask about Begin - Puppy Foundations' }))

  expect(gtag).toHaveBeenCalledWith('event', 'service_enquiry_click', {
    service_id: 'begin_puppy_foundations',
    service_name: 'Begin - Puppy Foundations',
    cta_location: 'service_card',
  })
})

it('tracks visible service cards once after at least half the card is visible', () => {
  const gtag = vi.fn()
  window.gtag = gtag
  const observers: MockIntersectionObserver[] = []
  class MockIntersectionObserver {
    private readonly callback: IntersectionObserverCallback
    root: Element | Document | null = null
    rootMargin = '0px'
    scrollMargin = '0px'
    thresholds = [0.5]
    disconnected = false

    constructor(callback: IntersectionObserverCallback) {
      this.callback = callback
      observers.push(this)
    }

    observe(target: Element) {
      this.trigger(target, 0)
    }

    unobserve() {}

    disconnect() {
      this.disconnected = true
    }

    takeRecords() {
      return []
    }

    trigger(target: Element, intersectionRatio: number) {
      if (this.disconnected) return
      const rect = target.getBoundingClientRect()
      this.callback([{
        target,
        isIntersecting: intersectionRatio > 0,
        intersectionRatio,
        boundingClientRect: rect,
        intersectionRect: rect,
        rootBounds: null,
        time: 0,
      }], this)
    }
  }
  vi.stubGlobal('IntersectionObserver', MockIntersectionObserver)
  window.history.pushState(null, '', '/services')
  render(<App />)

  expect(observers).toHaveLength(5)
  const beginCard = document.querySelector('.service-card')
  expect(beginCard).not.toBeNull()
  observers[0].trigger(beginCard!, 0.49)
  expect(gtag.mock.calls.filter(([command, eventName]) =>
    command === 'event' && eventName === 'service_card_view',
  )).toHaveLength(0)
  observers[0].trigger(beginCard!, 0.5)
  observers[0].trigger(beginCard!, 0.75)
  observers.slice(1).forEach((observer, index) => {
    observer.trigger(document.querySelectorAll('.service-card')[index + 1], 0.5)
  })
  expect(gtag).toHaveBeenCalledWith('event', 'service_card_view', {
    service_id: 'begin_puppy_foundations',
    service_name: 'Begin - Puppy Foundations',
    card_position: 1,
  })
  expect(gtag.mock.calls.filter(([command, eventName]) =>
    command === 'event' && eventName === 'service_card_view',
  )).toHaveLength(5)
})

it.each([
  ['phone', 'tel:+61401363375'],
  ['email', 'mailto:kelsey@playtozdogtraining.com.au'],
] as const)('tracks %s contact link clicks', (method, href) => {
  const gtag = vi.fn()
  window.gtag = gtag
  window.history.pushState(null, '', '/contact')
  render(<App />)

  const link = document.querySelector<HTMLAnchorElement>(`a[href="${href}"]`)!
  link.addEventListener('click', (event) => event.preventDefault(), { once: true })
  fireEvent.click(link)

  expect(gtag).toHaveBeenCalledWith('event', 'contact_method_click', { method })
})

it('shows the contact form and makes phone optional unless phone contact is selected', () => {
  window.history.pushState(null, '', '/contact')
  render(<App />)

  expect(document.querySelector('.contact-note .contact-details')).toBeTruthy()
  expect(document.querySelector('.contact-form-column .contact-details')).toBeNull()
  expect(document.querySelector('.contact-symbol')).toBeNull()
  expect(Array.from(document.querySelectorAll<HTMLAnchorElement>('.contact-quick-links a'), (link) => link.getAttribute('href'))).toEqual([
    'tel:+61401363375',
    'mailto:kelsey@playtozdogtraining.com.au',
    'https://www.instagram.com/play.to.z.dogtraining/',
    'https://www.facebook.com/profile.php?id=61594495531864',
  ])
  expect(screen.getByRole('textbox', { name: 'Name' })).toBeTruthy()
  expect(screen.getByRole('textbox', { name: 'Email' })).toBeTruthy()
  expect(screen.getByRole('textbox', { name: 'Suburb' })).toBeTruthy()

  const phoneInput = screen.getByRole('textbox', { name: /Phone number/ })
  expect(phoneInput.hasAttribute('required')).toBe(false)
  fireEvent.click(screen.getByRole('radio', { name: 'Phone' }))
  expect(phoneInput.hasAttribute('required')).toBe(true)

  expect(screen.getByRole('textbox', { name: /Tell me about your dog/ })).toBeTruthy()
  expect(screen.getByRole('radio', { name: 'Puppy Preparation' })).toBeTruthy()
  expect(screen.getByRole('radio', { name: 'Puppy Training' })).toBeTruthy()
  expect(screen.getByRole('radio', { name: 'Basic Obedience' })).toBeTruthy()
  expect(screen.getByRole('radio', { name: 'Manners For Every Day Life' })).toBeTruthy()
  expect(screen.getByRole('radio', { name: 'Scent Work' })).toBeTruthy()
  expect(screen.getByRole('radio', { name: 'Navigating Adolescent Chaos' })).toBeTruthy()

  fireEvent.click(screen.getByRole('radio', { name: 'Other' }))
  expect(screen.getByRole('textbox', { name: "Tell me what you'd like help with" }).hasAttribute('required')).toBe(true)
  expect(screen.getByRole('textbox', { name: /Tell me a little more about what you're looking for/ })).toBeTruthy()
  expect(screen.getByRole('radio', { name: 'Email' })).toBeTruthy()
  expect(screen.getByRole('button', { name: 'Send enquiry' })).toBeTruthy()
})

it('uses the logo as the footer home link without changing footer navigation', () => {
  const { container } = render(<App />)
  const footerBrand = container.querySelector('.site-footer .footer-brand')
  const logo = footerBrand?.querySelector('img')

  expect(footerBrand?.getAttribute('href')).toBe('/')
  expect(footerBrand?.getAttribute('aria-label')).toBe('PlayToZ Dog Training home')
  expect(logo?.getAttribute('alt')).toBe('')
  expect(container.querySelectorAll('.site-footer nav a')).toHaveLength(5)
  expect(screen.getByRole('navigation', { name: 'Main navigation' }).querySelector('a[href="/faq"]')?.textContent).toBe('FAQ')
  expect(container.querySelector('.site-footer nav a[href="/faq"]')).toBeNull()
  expect(screen.queryByRole('link', { name: 'Frequently asked questions' })).toBeNull()
  expect(screen.getByRole('link', { name: 'Cancellation & Rescheduling Policy' }).getAttribute('href')).toBe('/cancellation-policy')
})

it('shows all FAQ answers as accessible, initially collapsed disclosures', () => {
  window.history.pushState(null, '', '/faq')
  const { container } = render(<App />)

  const items = Array.from(container.querySelectorAll('.faq-item'))
  expect(items).toHaveLength(9)
  expect(items.every((item) => !item.hasAttribute('open'))).toBe(true)
  expect(screen.getByText('Within 10 km')).toBeTruthy()
  expect(screen.getByText('Travel arrangements and fees are agreed before booking')).toBeTruthy()
  expect(container.querySelector('.faq-item:last-child .faq-answer a')?.getAttribute('href')).toBe('/cancellation-policy')
})

it('presents the complete cancellation policy and a contact path', () => {
  window.history.pushState(null, '', '/cancellation-policy')
  const { container } = render(<App />)

  expect(screen.getByRole('heading', { name: 'Client cancellations and rescheduling' })).toBeTruthy()
  expect(screen.getByRole('heading', { name: 'Illness, emergencies and unexpected circumstances' })).toBeTruthy()
  expect(screen.getByText(/full session fee may be charged/)).toBeTruthy()
  expect(screen.getByText(/Any fees will be applied in accordance with applicable consumer rights/)).toBeTruthy()
  expect(container.querySelector('.policy-content .text-link')?.getAttribute('href')).toBe('/contact')
})

it('uses the logo as the header home link without changing header navigation', () => {
  window.history.pushState(null, '', '/about')
  const { container } = render(<App />)
  const headerBrand = container.querySelector('.site-header .brand')
  const logo = headerBrand?.querySelector('img')

  expect(headerBrand?.getAttribute('href')).toBe('/')
  expect(headerBrand?.getAttribute('aria-label')).toBe('PlayToZ Dog Training home')
  expect(logo?.getAttribute('alt')).toBe('')
  expect(container.querySelectorAll('.site-header nav .nav-link')).toHaveLength(6)
})

it('uses the on-duty photo in the first About story and preserves the other story image placements', () => {
  window.history.pushState(null, '', '/about')
  const { container } = render(<App />)
  const stories = Array.from(container.querySelectorAll('.about-story'))

  expect(stories).toHaveLength(4)
  expect(stories.map((story) => story.classList.contains('about-story-reversed'))).toEqual([
    false,
    true,
    false,
    true,
  ])
  expect(stories.map((story) =>
    ['about-story-banjo', 'about-story-graduation', 'about-story-koala']
      .find((storyClass) => story.classList.contains(storyClass)) ?? null,
  )).toEqual([null, 'about-story-banjo', 'about-story-graduation', 'about-story-koala'])
  expect(stories.slice(1).map((story) =>
    Array.from(story.querySelector('.about-photo')?.classList ?? [])
      .find((imageClass) => ['about-photo-banjo', 'about-photo-graduation', 'about-photo-koala'].includes(imageClass)) ?? null,
  )).toEqual(['about-photo-banjo', 'about-photo-graduation', 'about-photo-koala'])
  expect(stories.map((story) => story.querySelector('.about-photo')?.getAttribute('src'))).toEqual([
    expect.stringContaining('KelsHawkOnDuty-about'),
    expect.stringContaining('KelsBanjoField'),
    expect.stringContaining('KelsGrad'),
    expect.stringContaining('KelsKoala'),
  ])
  const firstImage = stories[0].querySelector('img.about-photo')
  expect(firstImage?.getAttribute('src')).toContain('KelsHawkOnDuty-about')
  expect(firstImage?.getAttribute('alt')).toBe('Kelsey with Hawk, a scent-detection dog in training')
  expect(stories.slice(1).every((story) => story.querySelector('.about-photo')?.getAttribute('aria-hidden') === 'true')).toBe(true)
  const firstStoryCopy = stories[0].querySelector('.story-copy')
  expect(firstStoryCopy?.textContent).toContain('Hi, I\'m Kelsey.')
  expect(firstStoryCopy?.querySelectorAll(':scope > p')).toHaveLength(6)
  expect(firstStoryCopy?.querySelector('p p')).toBeNull()
  const graduationCopy = stories[2].querySelector('.story-copy')
  expect(graduationCopy?.querySelector('h3')?.textContent).toBe('Always Learning')
  expect(graduationCopy?.querySelector('p h3, p p')).toBeNull()
})

it('shows the memorial carousel and lets visitors browse dogs and their photos', () => {
  window.history.pushState(null, '', '/about')
  render(<App />)

  expect(screen.getByRole('heading', { name: 'In loving memory' })).toBeTruthy()
  expect(screen.getByRole('heading', { name: 'Jet', level: 3 })).toBeTruthy()
  expect(screen.getAllByRole('button', { name: /Show Jet photo/ })).toHaveLength(3)

  fireEvent.click(screen.getByRole('button', { name: 'Show Jet photo 2' }))
  expect(screen.getByRole('img', { name: 'Jet curled up on the couch' }).getAttribute('src')).toContain(
    'Jet-Couch',
  )

  fireEvent.click(screen.getByRole('button', { name: 'Next dog' }))
  expect(screen.getByRole('heading', { name: 'Nina', level: 3 })).toBeTruthy()
  expect(screen.getAllByRole('button', { name: /Show Nina photo/ })).toHaveLength(2)

  fireEvent.click(screen.getByRole('button', { name: 'Previous dog' }))
  expect(screen.getByRole('heading', { name: 'Jet', level: 3 })).toBeTruthy()
  expect(screen.getByRole('img', { name: 'Jet resting among wildflowers' })).toBeTruthy()
})