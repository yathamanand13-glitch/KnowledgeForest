
import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: [
        '/admin/',
        '/student/',
        '/faculty/',
        '/dashboard/',
      ],
    },
    sitemap: 'https://knowledgeforest.dpdns.org/sitemap.xml',
  }
}
