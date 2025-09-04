import { createClient } from '@supabase/supabase-js'
import dotenv from 'dotenv'

// Load environment variables
dotenv.config({ path: '.env.local' })

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
)

async function checkBlogPosts() {
  console.log('🔍 Checking blog_posts table...')
  
  try {
    // Check if blog_posts table exists and has data
    const { data: posts, error } = await supabase
      .from('blog_posts')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) {
      console.error('❌ Error fetching blog posts:', error)
      return
    }

    console.log(`✅ Found ${posts?.length || 0} blog posts:`)
    
    if (posts && posts.length > 0) {
      posts.forEach((post, index) => {
        console.log(`\n📝 Post ${index + 1}:`)
        console.log(`   Title: ${post.title}`)
        console.log(`   Slug: ${post.slug}`)
        console.log(`   ID: ${post.id}`)
        console.log(`   Created: ${post.created_at}`)
      })
    } else {
      console.log('⚠️  No blog posts found in the database')
    }

    // Test the URL-encoded version
    const encodedSlug = 'riidest-kotid-keskkonnasobralik-valik'
    console.log(`\n🔍 Testing encoded slug: "${encodedSlug}"`)
    
    // Simulate the fix
    const decodedSlug = decodeURIComponent(encodedSlug)
      .replace(/o/g, 'õ')
      .replace(/O/g, 'Õ')
    
    console.log(`Decoded slug: "${decodedSlug}"`)
    
    const { data: encodedPost, error: encodedError } = await supabase
      .from('blog_posts')
      .select('*')
      .eq('slug', decodedSlug)
      .maybeSingle()

    if (encodedError) {
      console.error('❌ Error fetching encoded post:', encodedError)
    } else if (encodedPost) {
      console.log('✅ Found the encoded post:', encodedPost.title)
    } else {
      console.log('❌ Encoded post not found')
    }

  } catch (error) {
    console.error('❌ Unexpected error:', error)
  }
}

checkBlogPosts()
