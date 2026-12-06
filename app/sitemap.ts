import type { MetadataRoute } from 'next'

const BASE = 'https://oneshotmarketing.com.au'

export default function sitemap(): MetadataRoute.Sitemap {
  return ['', '/services', '/portfolio', '/qualify', '/terms'].map((p) => ({
    url: `${BASE}${p}`,
    lastModified: new Date(),
  }))
}
