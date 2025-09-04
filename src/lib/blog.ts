import { createClient } from '@supabase/supabase-js'
import { BlogPost, FeaturedBlogPost, BlogContent } from '@/types/blog'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

export async function getBlogPosts(): Promise<BlogPost[]> {
  try {
    const { data, error } = await supabase
      .from('blog_posts')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) throw error
    return data || []
  } catch (error) {
    console.error('Error fetching blog posts:', error)
    return []
  }
}

export async function getBlogPost(slug: string): Promise<BlogPost | null> {
  try {
    const { data, error } = await supabase
      .from('blog_posts')
      .select('*')
      .eq('slug', slug)
      .maybeSingle()

    if (error) throw error
    return data
  } catch (error) {
    console.error('Error fetching blog post:', error)
    return null
  }
}

export async function getFeaturedBlogPosts(): Promise<FeaturedBlogPost[]> {
  try {
    const { data, error } = await supabase
      .from('featured_blog_posts')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) throw error
    return data || []
  } catch (error) {
    console.error('Error fetching featured blog posts:', error)
    return []
  }
}

export async function getBlogContent(): Promise<BlogContent> {
  try {
    const { data, error } = await supabase
      .from('website_content')
      .select('key, value')
      .eq('page', 'blog')

    if (error) throw error

    const content: BlogContent = {
      header: data?.find(row => row.key === 'blog_header')?.value || 'Meie Blogi',
      headerHighlight: data?.find(row => row.key === 'blog_header_highlight')?.value || 'Blogi',
      description: data?.find(row => row.key === 'blog_description')?.value || 'Uurige meie blogi, et saada teadmisi trükikvaliteedi, pakendidisaini ja brändimise kohta.',
      ctaTitle: data?.find(row => row.key === 'blog_cta_title')?.value || 'Küsimusi artikli kohta?',
      ctaSubtitle: data?.find(row => row.key === 'blog_cta_subtitle')?.value || 'Võtke meiega ühendust!',
      ctaPhone: data?.find(row => row.key === 'blog_cta_phone')?.value || '+372 5919 7172',
      ctaPhoneHours: data?.find(row => row.key === 'blog_cta_phone_hours')?.value || 'Ootame kõnet tööpäeviti 9.00-17.00',
      ctaButton: data?.find(row => row.key === 'blog_cta_button')?.value || 'Võta ühendust'
    }

    return content
  } catch (error) {
    console.error('Error fetching blog content:', error)
    return {
      header: 'Meie Blogi',
      headerHighlight: 'Blogi',
      description: 'Uurige meie blogi, et saada teadmisi trükikvaliteedi, pakendidisaini ja brändimise kohta.',
      ctaTitle: 'Küsimusi artikli kohta?',
      ctaSubtitle: 'Võtke meiega ühendust!',
      ctaPhone: '+372 5919 7172',
      ctaPhoneHours: 'Ootame kõnet tööpäeviti 9.00-17.00',
      ctaButton: 'Võta ühendust'
    }
  }
}
