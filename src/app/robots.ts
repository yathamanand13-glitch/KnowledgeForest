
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
    sitemap: 'https://knowledge-forest-eight.vercel.app/sitemap.xml',
  }
}
