import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { createClient } from '@supabase/supabase-js'
import BlogPostPage from '@/components/blog/BlogPostPage'
import ArticleSchema from '@/components/seo/ArticleSchema'
import { getBlogPost } from '@/lib/blog'
import { SITE_URL } from '@/lib/seo'

export async function generateStaticParams() {
  try {
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    )

    const { data: posts } = await supabase.from('blog_posts').select('slug')
    return posts?.map((post) => ({ slug: post.slug })) || []
  } catch {
    return []
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const blogPost = await getBlogPost(slug)
  const canonical = `${SITE_URL}/blogi/${slug}`

  if (!blogPost) {
    return {
      title: 'Artiklit ei leitud',
      description: 'Kahjuks ei õnnestunud seda artiklit leida.',
      robots: { index: false, follow: true },
    }
  }

  const title = blogPost.seo_title || blogPost.title
  const description = blogPost.seo_description || blogPost.excerpt || ''
  const ogImage = `${SITE_URL}/blogi/${slug}/opengraph-image`

  return {
    title: {
      absolute: `${title.replace(/\s*\|\s*Leatex\s*$/i, '').replace(/\s*-\s*Leatex\s*$/i, '').trim()} | Leatex`,
    },
    description,
    keywords: blogPost.seo_keywords || 'blogi, trükkimine, pakendid, Estonia',
    openGraph: {
      title: `${title} | Leatex`,
      description,
      url: canonical,
      siteName: 'Leatex',
      locale: 'et_EE',
      type: 'article',
      images: [{ url: ogImage, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | Leatex`,
      description,
      images: [ogImage],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    alternates: {
      canonical,
      languages: { et: canonical, 'x-default': canonical },
    },
  }
}

export default async function BlogPostRoute({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const blogPost = await getBlogPost(slug)

  if (!blogPost) {
    notFound()
  }

  return (
    <main>
      <ArticleSchema article={blogPost} />
      <BlogPostPage slug={slug} initialPost={blogPost} />
    </main>
  )
}
