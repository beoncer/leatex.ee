import { absolutePageUrl, SITE_URL } from '@/lib/site'
import { getContentLocale, marketPick } from '@/lib/market'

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
  const locale = getContentLocale()
  const articleUrl = absolutePageUrl(`/blogi/${article.slug}`)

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
    articleSection: marketPick(
      'Trükkimine ja pakendid',
      'Painatus ja pakkaukset',
      'Tryck och förpackningar',
      'Tryk og emballage'
    ),
    keywords: marketPick(
      'blog, trükkimine, pakendid, brändimine, Estonia',
      'blogi, painatus, pakkaukset, brändäys, Suomi',
      'blogg, tryck, förpackningar, varumärke, Sverige',
      'blog, tryk, emballage, branding, Danmark'
    ),
    inLanguage: locale,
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
