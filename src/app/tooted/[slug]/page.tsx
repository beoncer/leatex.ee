import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { createClient } from '@supabase/supabase-js'
import { generateProductMetadata } from '@/lib/seo'
import ProductDetailClient from './ProductDetailClient'
import ProductSchema from '@/components/seo/ProductSchema'
import OrderingFAQStructuredData from '@/components/seo/OrderingFAQStructuredData'
import { localizeProduct, localizeProducts, resolveProductSlug } from '@/lib/market'
import { getOrderingFaqs } from '@/lib/orderingFaq'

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
  return generateProductMetadata(resolveProductSlug(slug))
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const etSlug = resolveProductSlug(slug)

  try {
    const { data: product, error } = await supabase
      .from('products')
      .select('*')
      .eq('slug', etSlug)
      .single()

    if (error || !product) {
      notFound()
    }

    const { data: related } = await supabase
      .from('products')
      .select('id, name, slug, image_url, image, base_price, type')
      .eq('type', product.type)
      .neq('slug', etSlug)
      .order('priority', { ascending: false })
      .limit(4)

    const localized = localizeProduct(product)
    const localizedRelated = localizeProducts(related || [])
    const orderingFaqs = await getOrderingFaqs()

    return (
      <>
        <ProductSchema product={localized || product} />
        <OrderingFAQStructuredData />
        <ProductDetailClient
          initialProduct={localized || product}
          relatedProducts={localizedRelated}
          orderingFaqs={orderingFaqs}
        />
      </>
    )
  } catch (error) {
    console.error('Error fetching product:', error)
    notFound()
  }
}
