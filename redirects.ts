import type { NextConfig } from 'next'

export const redirects: NextConfig['redirects'] = async () => {
  const internetExplorerRedirect = {
    destination: '/ie-incompatible.html',
    has: [
      {
        type: 'header' as const,
        key: 'user-agent',
        value: '(.*Trident.*)', // all ie browsers
      },
    ],
    permanent: false,
    source: '/:path((?!ie-incompatible.html$).*)', // all pages except the incompatibility page
  }

  // Pushpo: addresses of the old website (pushpohomes.com) and of the first demo
  const moved: [string, string][] = [
    ['/home-3', '/'],
    ['/about', '/company-profile'],
    ['/about-us', '/company-profile'],
    ['/leadership', '/our-leadership'],
    ['/ongoing-projects', '/projects'],
    ['/upcoming-projects', '/projects'],
    ['/handover-projects', '/projects'],
    ['/the-imperium-eskaton', '/projects/the-imperium-eskaton'],
    ['/city-green-palace-malibagh', '/projects/city-green-palace-malibagh'],
    ['/pushpo-city-bhuighar', '/projects/pushpo-city-bhuighar'],
    ['/dubai-garden-city', '/projects/dubai-garden-city'],
    ['/keys-to-choosing-the-right-apartment', '/media/keys-to-choosing-the-right-apartment'],
    ['/what-to-know-before-you-buy-a-home', '/media/what-to-know-before-you-buy-a-home'],
    [
      '/how-thoughtful-planning-shapes-better-homes',
      '/media/how-thoughtful-planning-shapes-better-homes',
    ],
    [
      '/finding-the-right-home-for-your-lifestyle',
      '/media/finding-the-right-home-for-your-lifestyle',
    ],
    ['/making-sense-of-todays-property-search', '/media/making-sense-of-todays-property-search'],
    [
      '/small-details-that-make-a-house-feel-like-home',
      '/media/small-details-that-make-a-house-feel-like-home',
    ],
    ['/privacy-policy', '/privacy-and-policy'],
    ['/terms', '/terms-conditions'],
    ['/book-a-visit', '/book-a-site-visit'],
    ['/contact-us', '/contact'],
    ['/posts', '/media'],
    ['/buyers-guide', '/media'],
    ['/emi-calculator', '/contact'],
    ['/after-sales', '/contact'],
    ['/homeowner-stories', '/company-profile'],
  ]
  return [
    internetExplorerRedirect,
    ...moved.map(([source, destination]) => ({ source, destination, permanent: true })),
  ]
}
