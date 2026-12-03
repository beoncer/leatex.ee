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
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": article.title,
    "description": article.excerpt,
    "image": article.image_url ? [
      `https://ixotpxliaerkzjznyipi.supabase.co/storage/v1/object/public/blog/${article.image_url.replace('blog/', '')}`
    ] : [],
    "author": {
      "@type": "Organization",
      "name": article.author || "Leatex OÜ",
      "url": "https://www.leatex.ee"
    },
    "publisher": {
      "@type": "Organization",
      "name": "Leatex OÜ",
      "logo": {
        "@type": "ImageObject",
        "url": "https://ixotpxliaerkzjznyipi.supabase.co/storage/v1/object/public/site-assets/logo/1753687994168-File-EU.jpg"
      }
    },
    "datePublished": article.created_at,
    "dateModified": article.updated_at || article.created_at,
    "url": `https://www.leatex.ee/blogi/${article.slug}`,
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `https://www.leatex.ee/blogi/${article.slug}`
    },
    "articleSection": "Trükkimine ja pakendid",
    "keywords": "blog, trükkimine, pakendid, brändimine, Estonia",
    "inLanguage": "et"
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
