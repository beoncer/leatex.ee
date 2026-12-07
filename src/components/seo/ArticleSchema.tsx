import { absoluteUrl, SITE_URL } from '@/lib/site'
import { isFiMarket } from '@/lib/market'
import fiRoutes from '@/lib/market/data/fi-routes.json'

interface ArticleSchemaProps {
  article: {
    title: string
    excerpt: string
    content: string
    image_url?: string
    slug: string
    created_at: string
    updated_at?: string
    author?: string
  }
}

export default function ArticleSchema({ article }: ArticleSchemaProps) {
  const fi = isFiMarket()
  const slug = fi
    ? (fiRoutes.blog as Record<string, string>)[article.slug] || article.slug
    : article.slug
  const articleUrl = absoluteUrl(`/blogi/${slug}`)

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.excerpt,
    image: article.image_url
      ? [
          `https://ixotpxliaerkzjznyipi.supabase.co/storage/v1/object/public/blog/${article.image_url.replace('blog/', '')}`,
        ]
      : [],
    author: {
      '@type': 'Organization',
      name: article.author || 'Leatex OÜ',
      url: SITE_URL,
    },
    publisher: {
      '@type': 'Organization',
      name: 'Leatex OÜ',
      logo: {
        '@type': 'ImageObject',
        url: 'https://ixotpxliaerkzjznyipi.supabase.co/storage/v1/object/public/site-assets/logo/1753687994168-File-EU.jpg',
      },
    },
    datePublished: article.created_at,
    dateModified: article.updated_at || article.created_at,
    url: articleUrl,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': articleUrl,
    },
    articleSection: fi ? 'Painatus ja pakkaukset' : 'Trükkimine ja pakendid',
    keywords: fi
      ? 'blogi, painatus, pakkaukset, brändäys, Suomi'
      : 'blog, trükkimine, pakendid, brändimine, Estonia',
    inLanguage: fi ? 'fi' : 'et',
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(articleSchema),
      }}
    />
  )
}
