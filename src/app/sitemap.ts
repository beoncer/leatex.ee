import { MetadataRoute } from 'next'
import { createClient } from '@supabase/supabase-js'
import { SITE_URL } from '@/lib/seo'
import { knowledgeBaseHref } from '@/lib/knowledge-base'
import { getAllArticles } from '@/lib/knowledge-base/server'
import { getContentLocale, hrefPath, productHref } from '@/lib/market'

const STATIC_LASTMOD = new Date('2026-01-01T00:00:00.000Z')

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )

  const kbLocale = getContentLocale()
  const kbBase = knowledgeBaseHref(kbLocale)
  const kbArticles = getAllArticles({ locale: kbLocale })

  const staticPaths = [
    { path: '/', changeFrequency: 'weekly' as const, priority: 1 },
    { path: '/tooted', changeFrequency: 'daily' as const, priority: 0.9 },
    { path: kbBase, changeFrequency: 'weekly' as const, priority: 0.85 },
    { path: '/meist', changeFrequency: 'monthly' as const, priority: 0.7 },
    { path: '/kontakt', changeFrequency: 'monthly' as const, priority: 0.7 },
    { path: '/portfoolio', changeFrequency: 'monthly' as const, priority: 0.6 },
    { path: '/riidest-kotid', changeFrequency: 'weekly' as const, priority: 0.8 },
    { path: '/paberkotid', changeFrequency: 'weekly' as const, priority: 0.8 },
    { path: '/nooriga-kotid', changeFrequency: 'weekly' as const, priority: 0.8 },
    { path: '/sussikotid', changeFrequency: 'weekly' as const, priority: 0.8 },
    { path: '/privaatsus', changeFrequency: 'yearly' as const, priority: 0.3 },
    { path: '/ostutingimused', changeFrequency: 'yearly' as const, priority: 0.3 },
  ]

  const staticEntries: MetadataRoute.Sitemap = staticPaths.map(({ path, changeFrequency, priority }) => ({
    url: path === '/' ? SITE_URL : `${SITE_URL}${hrefPath(path)}`,
    lastModified: STATIC_LASTMOD,
    changeFrequency,
    priority,
  }))

  const kbEntries: MetadataRoute.Sitemap = kbArticles.map((article) => ({
    url: `${SITE_URL}${kbBase}/${article.slug}`,
    lastModified: new Date(article.updatedAt || article.publishedAt || STATIC_LASTMOD),
    changeFrequency: 'monthly',
    priority: 0.75,
  }))

  try {
    const { data: products } = await supabase
      .from('products')
      .select('slug, updated_at, created_at')
      .order('priority', { ascending: false })

    const productEntries: MetadataRoute.Sitemap = (products || []).map((product) => ({
      url: `${SITE_URL}${productHref(product.slug)}`,
      lastModified: new Date(product.updated_at || product.created_at || STATIC_LASTMOD),
      changeFrequency: 'weekly',
      priority: 0.8,
    }))

    return [...staticEntries, ...kbEntries, ...productEntries]
  } catch {
    return [...staticEntries, ...kbEntries]
  }
}
