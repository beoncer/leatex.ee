import { MetadataRoute } from 'next'
import { AI_CRAWLER_USER_AGENTS } from '@/lib/ai-crawlers'
import { SITE_URL } from '@/lib/seo'

const DISALLOW_PATHS = ['/admin/', '/api/', '/inquiry'] as const

export default function robots(): MetadataRoute.Robots {
  const aiRules: MetadataRoute.Robots['rules'] = AI_CRAWLER_USER_AGENTS.map(
    (userAgent) => ({
      userAgent,
      allow: '/',
      disallow: [...DISALLOW_PATHS],
    })
  )

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: [...DISALLOW_PATHS],
      },
      ...aiRules,
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  }
}
