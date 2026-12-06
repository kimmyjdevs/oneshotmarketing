import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/onboarding', '/payment-success', '/qualify/success'],
    },
    sitemap: 'https://oneshotmarketing.com.au/sitemap.xml',
  }
}
