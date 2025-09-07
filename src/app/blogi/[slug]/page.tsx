import { Suspense } from 'react'
import { Metadata } from 'next'
import { createClient } from '@supabase/supabase-js'
import BlogPostPage from '@/components/blog/BlogPostPage'
import { getBlogPost } from '@/lib/blog'
import ArticleSchema from '@/components/seo/ArticleSchema'

interface BlogPostParams {
  params: {
    slug: string
  }
}

// Add static generation for better SEO
export async function generateStaticParams() {
  try {
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    )
    
    const { data: posts } = await supabase
      .from('blog_posts')
      .select('slug')
    
    return posts?.map((post) => ({
      slug: post.slug,
    })) || []
  } catch (error) {
    console.error('Error generating static params:', error)
    return []
  }
}

export async function generateMetadata({ params }: BlogPostParams): Promise<Metadata> {
  console.log('🔍 generateMetadata called with slug:', params.slug)
  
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

    console.log('Exact match result:', data ? 'FOUND' : 'NOT FOUND')

    // If not found, try with URL decoding and character normalization
    if (!data && !error) {
      console.log('Trying character variations...')
      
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
            console.log('Found with variation:', variation)
            data = variationData
            break
          }
          if (variationError) {
            console.log('Error with variation:', variationError)
          }
        }
      }
    }
    
    blogPost = data
    
    if (!blogPost) {
      console.log('❌ No blog post found, returning fallback metadata')
      return {
        title: 'Artiklit ei leitud - Leatex',
        description: 'Kahjuks ei õnnestunud seda artiklit leida.',
      }
    }

    console.log('✅ Blog post found, generating metadata for:', blogPost.title)
    
    const metadata = {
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
    
    console.log('📋 Generated metadata:', metadata.title)
    return metadata
  } catch (error) {
    console.error('❌ Error in generateMetadata:', error)
    return {
      title: 'Blogi - Leatex',
      description: 'Uurige meie blogi artikleid.',
    }
  }
}

export default async function BlogPostRoute({ params }: BlogPostParams) {
  // Fetch blog post data for schema
  let blogPost = null
  
  try {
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
      const decodedSlug = decodeURIComponent(params.slug)
      
      const variations = [
        decodedSlug,
        decodedSlug.replace(/keskkonnasobralik/g, 'keskkonnasõbralik'),
        decodedSlug.replace(/jatkusuutlik/g, 'jätkusuutlik'),
        decodedSlug.replace(/klassikaline/g, 'klassikaline'),
        decodedSlug.replace(/pakendilahendus/g, 'pakendilahendus')
      ]
      
      for (const variation of variations) {
        if (variation !== params.slug) {
          const { data: variationData } = await supabase
            .from('blog_posts')
            .select('*')
            .eq('slug', variation)
            .maybeSingle()
          
          if (variationData) {
            data = variationData
            break
          }
        }
      }
    }
    
    blogPost = data
  } catch (error) {
    console.error('Error fetching blog post for schema:', error)
  }

  return (
    <main className="min-h-screen">
      {blogPost && <ArticleSchema article={blogPost} />}
      <Suspense fallback={<div className="h-screen bg-gray-100 animate-pulse" />}>
        <BlogPostPage slug={params.slug} />
      </Suspense>
    </main>
  )
}
