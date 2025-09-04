import { Suspense } from 'react'
import { Metadata } from 'next'
import BlogPostPage from '@/components/blog/BlogPostPage'
import { getBlogPost } from '@/lib/blog'

interface BlogPostParams {
  params: {
    slug: string
  }
}

export async function generateMetadata({ params }: BlogPostParams): Promise<Metadata> {
  try {
    const blogPost = await getBlogPost(params.slug)
    
    if (!blogPost) {
      return {
        title: 'Artiklit ei leitud - Leatex',
        description: 'Kahjuks ei õnnestunud seda artiklit leida.',
      }
    }

    return {
      title: blogPost.seo_title || `${blogPost.title} - Leatex`,
      description: blogPost.seo_description || blogPost.excerpt,
      keywords: blogPost.seo_keywords || 'blog, trükkimine, pakendid, Estonia',
      openGraph: {
        title: blogPost.seo_title || blogPost.title,
        description: blogPost.seo_description || blogPost.excerpt,
        url: `https://leatex.ee/blogi/${params.slug}`,
        siteName: 'Leatex',
        locale: 'et_EE',
        type: 'article',
        images: blogPost.image_url ? [{ url: blogPost.image_url }] : [],
      },
      twitter: {
        card: 'summary_large_image',
        title: blogPost.seo_title || blogPost.title,
        description: blogPost.seo_description || blogPost.excerpt,
        images: blogPost.image_url ? [blogPost.image_url] : [],
      },
    }
  } catch (error) {
    return {
      title: 'Blogi - Leatex',
      description: 'Uurige meie blogi artikleid.',
    }
  }
}

export default function BlogPostRoute({ params }: BlogPostParams) {
  return (
    <main className="min-h-screen">
      <Suspense fallback={<div className="h-screen bg-gray-100 animate-pulse" />}>
        <BlogPostPage slug={params.slug} />
      </Suspense>
    </main>
  )
}
