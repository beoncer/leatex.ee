import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { createClient } from '@supabase/supabase-js'
import { generateProductMetadata } from '@/lib/seo'
import ProductDetailClient from './ProductDetailClient'
import ProductSchema from '@/components/seo/ProductSchema'
import OrderingFAQStructuredData from '@/components/seo/OrderingFAQStructuredData'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseServiceKey =
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
const supabase = createClient(supabaseUrl, supabaseServiceKey)

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  return generateProductMetadata(slug)
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params

  try {
    const { data: product, error } = await supabase
      .from('products')
      .select('*')
      .eq('slug', slug)
      .single()

    if (error || !product) {
      notFound()
    }

    const { data: related } = await supabase
      .from('products')
      .select('id, name, slug, image_url, image, base_price, type')
      .eq('type', product.type)
      .neq('slug', slug)
      .order('priority', { ascending: false })
      .limit(4)

    return (
      <>
        <ProductSchema product={product} />
        <OrderingFAQStructuredData />
        <ProductDetailClient initialProduct={product} relatedProducts={related || []} />
      </>
    )
  } catch (error) {
    console.error('Error fetching product:', error)
    notFound()
  }
}
