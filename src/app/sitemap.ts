import { MetadataRoute } from 'next'
import { createClient } from '@supabase/supabase-js'
import { SITE_URL } from '@/lib/seo'
import { knowledgeBaseHref } from '@/lib/knowledge-base'
import { getAllArticles } from '@/lib/knowledge-base/server'
import { hrefPath, isFiMarket, productHref } from '@/lib/market'
import fiRoutes from '@/lib/market/data/fi-routes.json'

const STATIC_LASTMOD = new Date('2026-01-01T00:00:00.000Z')

function blogHref(etSlug: string) {
  if (!isFiMarket()) return `/blogi/${etSlug}`
  const fi = (fiRoutes.blog as Record<string, string>)[etSlug]
  return `/blogi/${fi || etSlug}`
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )

  const fi = isFiMarket()
  const kbLocale = fi ? 'fi' : 'et'
  const kbBase = knowledgeBaseHref(kbLocale)
  const kbArticles = getAllArticles({ locale: kbLocale })

  const staticPaths = [
    { path: '/', changeFrequency: 'weekly' as const, priority: 1 },
    { path: '/tooted', changeFrequency: 'daily' as const, priority: 0.9 },
    { path: '/blogi', changeFrequency: 'daily' as const, priority: 0.8 },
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
    const [productsResult, blogPostsResult] = await Promise.all([
      supabase
        .from('products')
        .select('slug, updated_at, created_at')
        .order('priority', { ascending: false }),
      supabase
        .from('blog_posts')
        .select('slug, updated_at, created_at')
        .order('created_at', { ascending: false }),
    ])

    const products = productsResult.data || []
    const posts = blogPostsResult.data || []

    const productEntries: MetadataRoute.Sitemap = products.map((product) => ({
      url: `${SITE_URL}${productHref(product.slug)}`,
      lastModified: new Date(product.updated_at || product.created_at || STATIC_LASTMOD),
      changeFrequency: 'weekly',
      priority: 0.8,
    }))

    const postEntries: MetadataRoute.Sitemap = posts.map((post) => ({
      url: `${SITE_URL}${blogHref(post.slug)}`,
      lastModified: new Date(post.updated_at || post.created_at || STATIC_LASTMOD),
      changeFrequency: 'monthly',
      priority: 0.7,
    }))

    return [...staticEntries, ...kbEntries, ...productEntries, ...postEntries]
  } catch {
    return [...staticEntries, ...kbEntries]
  }
}
