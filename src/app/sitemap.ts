import { MetadataRoute } from 'next'
import { createClient } from '@supabase/supabase-js'
import { SITE_URL } from '@/lib/seo'
import { knowledgeBaseHref } from '@/lib/knowledge-base'
import { getAllArticles } from '@/lib/knowledge-base/server'

const STATIC_LASTMOD = new Date('2026-01-01T00:00:00.000Z')

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )

  const kbBase = knowledgeBaseHref('et')
  const kbArticles = getAllArticles({ locale: 'et' })

  const staticEntries: MetadataRoute.Sitemap = [
    { url: SITE_URL, lastModified: STATIC_LASTMOD, changeFrequency: 'weekly', priority: 1 },
    { url: `${SITE_URL}/tooted`, lastModified: STATIC_LASTMOD, changeFrequency: 'daily', priority: 0.9 },
    { url: `${SITE_URL}/blogi`, lastModified: STATIC_LASTMOD, changeFrequency: 'daily', priority: 0.8 },
    { url: `${SITE_URL}${kbBase}`, lastModified: STATIC_LASTMOD, changeFrequency: 'weekly', priority: 0.85 },
    { url: `${SITE_URL}/meist`, lastModified: STATIC_LASTMOD, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITE_URL}/kontakt`, lastModified: STATIC_LASTMOD, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITE_URL}/portfoolio`, lastModified: STATIC_LASTMOD, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${SITE_URL}/riidest-kotid`, lastModified: STATIC_LASTMOD, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${SITE_URL}/paberkotid`, lastModified: STATIC_LASTMOD, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${SITE_URL}/nooriga-kotid`, lastModified: STATIC_LASTMOD, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${SITE_URL}/sussikotid`, lastModified: STATIC_LASTMOD, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${SITE_URL}/privaatsus`, lastModified: STATIC_LASTMOD, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${SITE_URL}/ostutingimused`, lastModified: STATIC_LASTMOD, changeFrequency: 'yearly', priority: 0.3 },
  ]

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
      url: `${SITE_URL}/tooted/${product.slug}`,
      lastModified: new Date(product.updated_at || product.created_at || STATIC_LASTMOD),
      changeFrequency: 'weekly',
      priority: 0.8,
    }))

    const postEntries: MetadataRoute.Sitemap = posts.map((post) => ({
      url: `${SITE_URL}/blogi/${post.slug}`,
      lastModified: new Date(post.updated_at || post.created_at || STATIC_LASTMOD),
      changeFrequency: 'monthly',
      priority: 0.7,
    }))

    return [...staticEntries, ...kbEntries, ...productEntries, ...postEntries]
  } catch {
    return [...staticEntries, ...kbEntries]
  }
}
