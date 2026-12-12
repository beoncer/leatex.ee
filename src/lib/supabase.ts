import { createClient } from '@supabase/supabase-js'
import { localizeContentMap, localizeProduct, localizeProducts } from '@/lib/market'
import { resolveProductSlug } from '@/lib/market'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

// Create optimized client with performance settings
export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: false, // Disable session persistence for faster initialization
    autoRefreshToken: false, // Disable auto refresh for better performance
    detectSessionInUrl: false, // Disable URL session detection
  },
  global: {
    headers: {
      'X-Client-Info': 'leatex-nextjs',
    },
  },
  db: {
    schema: 'public',
  },
  realtime: {
    enabled: false, // Disable realtime for better performance
  },
})

// Optimized query functions with caching
const queryCache = new Map<string, { data: any; timestamp: number }>()
const CACHE_DURATION = 5 * 60 * 1000 // 5 minutes

function getCachedQuery(key: string) {
  const cached = queryCache.get(key)
  if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
    return cached.data
  }
  return null
}

function setCachedQuery(key: string, data: any) {
  queryCache.set(key, { data, timestamp: Date.now() })
}

// Optimized product fetching with caching
export async function getProducts() {
  const cacheKey = 'products'
  const cached = getCachedQuery(cacheKey)
  if (cached) return localizeProducts(cached)

  try {
    const { data, error } = await supabase
      .from('products')
      .select('id, name, slug, description, image_url, base_price, type, material, sizes, colors, priority')
      .order('priority', { ascending: false })
      .limit(50) // Limit results for better performance

    if (error) throw error
    
    setCachedQuery(cacheKey, data)
    return localizeProducts(data)
  } catch (error) {
    console.error('Error fetching products:', error)
    return []
  }
}

// Optimized product by slug with caching
export async function getProductBySlug(slug: string) {
  const etSlug = resolveProductSlug(slug)
  const cacheKey = `product-${etSlug}`
  const cached = getCachedQuery(cacheKey)
  if (cached) return localizeProduct(cached)

  try {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('slug', etSlug)
      .single()

    if (error) throw error
    
    setCachedQuery(cacheKey, data)
    return localizeProduct(data)
  } catch (error) {
    console.error('Error fetching product:', error)
    return null
  }
}

// Optimized popular products with caching
export async function getPopularProducts() {
  const cacheKey = 'popular-products'
  const cached = getCachedQuery(cacheKey)
  if (cached) return cached

  try {
    // popular_products columns: id, product_id, created_at (no priority)
    const { data, error } = await supabase
      .from('popular_products')
      .select(`
        id, product_id, created_at,
        products (
          id, name, slug, description, image_url, base_price, type, material, sizes, colors
        )
      `)
      .limit(6)

    if (error) throw error
    
    setCachedQuery(cacheKey, data)
    return Array.isArray(data)
      ? data.map((row: any) =>
          row?.products ? { ...row, products: localizeProduct(row.products) } : row
        )
      : data
  } catch (error) {
    console.error('Error fetching popular products:', error)
    return []
  }
}

// Optimized site content with caching
export async function getSiteContent() {
  const cacheKey = 'site-content'
  const cached = getCachedQuery(cacheKey)
  if (cached) return localizeContentMap(cached)

  try {
    const { data, error } = await supabase
      .from('website_content')
      .select('key, value, link, page')

    if (error) throw error
    
    // Transform data to object for easier access
    const content = data.reduce((acc: Record<string, string>, item: { key: string; value?: string; link?: string }) => {
      acc[item.key] = item.value || item.link || ''
      return acc
    }, {} as Record<string, string>)
    
    setCachedQuery(cacheKey, content)
    return localizeContentMap(content)
  } catch (error) {
    console.error('Error fetching site content:', error)
    return {}
  }
}

// Clear cache function for development
export function clearCache() {
  queryCache.clear()
}
