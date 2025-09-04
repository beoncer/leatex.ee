import { Suspense } from 'react'
import { Metadata } from 'next'
import { createClient } from '@supabase/supabase-js'
import BlogPostPage from '@/components/blog/BlogPostPage'
import { getBlogPost } from '@/lib/blog'

interface BlogPostParams {
  params: {
    slug: string
  }
}

export async function generateMetadata({ params }: BlogPostParams): Promise<Metadata> {
  try {
    // Use the same slug normalization logic as getBlogPost
    let blogPost = null
    
    // First try exact match
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    )
    
    let { data, error } = await supabase
      .from('blog_posts')
      .select('*')
      .eq('slug', params.slug)
      .maybeSingle()

    // If not found, try with URL decoding and character normalization
    if (!data && !error) {
      // Decode URL and normalize characters
      const decodedSlug = decodeURIComponent(params.slug)
      
      // Try different variations for Estonian characters
      const variations = [
        decodedSlug,
        decodedSlug.replace(/keskkonnasobralik/g, 'keskkonnasõbralik'),
        decodedSlug.replace(/jatkusuutlik/g, 'jätkusuutlik'),
        decodedSlug.replace(/klassikaline/g, 'klassikaline'),
        decodedSlug.replace(/pakendilahendus/g, 'pakendilahendus')
      ]
      
      for (const variation of variations) {
        if (variation !== params.slug) {
          const { data: variationData, error: variationError } = await supabase
            .from('blog_posts')
            .select('*')
            .eq('slug', variation)
            .maybeSingle()
          
          if (variationData) {
            data = variationData
            break
          }
          if (variationError) {
            error = variationError
          }
        }
      }
    }
    
    blogPost = data
    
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
