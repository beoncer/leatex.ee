import Link from 'next/link'
import { unstable_noStore as noStore } from 'next/cache'
import SmartImage from '@/components/ui/SmartImage'
import { getServerSupabase } from '@/lib/supabaseServer'
import { defaultColorLabel, getFiUi, hrefPath, isLocalizedMarket, localizeProducts, productHref } from '@/lib/market'

type Product = {
  id: string
  name: string
  description: string
  slug: string
  slug_et?: string
  image_url?: string
  colors?: string[]
  color_images?: Record<string, string>
  main_color?: string
  base_price?: number
  type?: string
}

function getProductImage(product: Product) {
  if (product.color_images && product.main_color && product.color_images[product.main_color]) {
    return product.color_images[product.main_color]
  }
  return product.image_url || ''
}

function getColorStyle(colorName: string) {
  const colorValue = colorName.toLowerCase()
  return colorValue === 'naturalne' ? '#F5F5DC' :
    colorValue === 'punane' ? '#FF0000' :
    colorValue === 'must' ? '#000000' :
    colorValue === 'valge' ? '#FFFFFF' :
    colorValue === 'hall' ? '#808080' :
    colorValue === 'roosa' ? '#FFC0CB' :
    colorValue === 'lilla' ? '#800080' :
    colorValue === 'royal_sinine' ? '#4169E1' :
    colorValue === 'taevasinine' ? '#87CEEB' :
    colorValue === 'tume_sinine' ? '#000080' :
    colorValue === 'hele_roheline' ? '#90EE90' :
    colorValue === 'tume_roheline' ? '#006400' :
    colorValue === 'kollane' ? '#FFFF00' :
    colorValue === 'pehme_kollane' ? '#F0E68C' :
    colorValue === 'oranz' ? '#FFA500' :
    colorValue === 'granate' ? '#800000' : '#6b7280'
}

async function loadFeaturedProducts(): Promise<Product[]> {
  const supabase = getServerSupabase()

  // 1) Curated popular_products with joined product rows
  //    (table has id/product_id/created_at — no priority column)
  try {
    const { data, error } = await supabase
      .from('popular_products')
      .select(
        `
        product_id,
        products (
          id, name, slug, description, image_url, base_price, type, material, sizes, colors, color_images, main_color
        )
      `
      )
      .limit(4)

    if (!error && data?.length) {
      const joined = data
        .map((row: { products?: Product | Product[] | null }) => {
          const p = row.products
          return Array.isArray(p) ? p[0] : p
        })
        .filter(Boolean) as Product[]
      const localized = localizeProducts(joined) as Product[]
      if (localized.length) return localized
    }
  } catch {
    // fall through
  }

  // 2) Fallback: popular ids → products.in(...)
  try {
    const { data: popularIds } = await supabase.from('popular_products').select('product_id').limit(4)
    if (popularIds?.length) {
      const ids = popularIds.map((p: { product_id: string }) => p.product_id)
      const { data } = await supabase.from('products').select('*').in('id', ids)
      const localized = localizeProducts(data || []) as Product[]
      if (localized.length) return localized
    }
  } catch {
    // fall through
  }

  // 3) Fallback: catalog by priority
  try {
    const { data } = await supabase
      .from('products')
      .select('*')
      .order('priority', { ascending: true })
      .limit(4)
    const localized = localizeProducts(data || []) as Product[]
    if (localized.length) return localized
  } catch {
    // fall through
  }

  // 4) Last resort
  try {
    const { data } = await supabase.from('products').select('*').limit(4)
    return localizeProducts(data || []) as Product[]
  } catch {
    return []
  }
}

export default async function FeaturedProductsSection() {
  noStore()

  let products: Product[] = []
  let multipliers: Record<string, number> = {}

  try {
    const supabase = getServerSupabase()
    const [{ data: multiplierRows }, featured] = await Promise.all([
      supabase.from('category_quantity_multipliers').select('product_type, multiplier'),
      loadFeaturedProducts(),
    ])

    if (multiplierRows) {
      for (const row of multiplierRows) {
        const current = multipliers[row.product_type]
        if (current === undefined || row.multiplier < current) {
          multipliers[row.product_type] = row.multiplier
        }
      }
    }

    products = featured
  } catch (err) {
    console.error('[FeaturedProductsSection]', err)
    try {
      products = await loadFeaturedProducts()
    } catch (err2) {
      console.error('[FeaturedProductsSection] retry failed', err2)
      products = []
    }
  }

  const minPrice = (product: Product) => {
    if (!product.base_price) return null
    const mult = product.type ? multipliers[product.type] : undefined
    return product.base_price * (mult ?? 0.8)
  }

  const localized = isLocalizedMarket()
  const ui = localized ? getFiUi() : null

  return (
    <section className="section-padding border-b border-line bg-canvas">
      <div className="container-custom">
        <div className="max-w-2xl">
          <p className="section-eyebrow">
            {ui?.home.featuredEyebrow || (localized ? '' : 'Populaarsed tooted')}
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            {ui?.home.featuredTitle || (localized ? '' : 'Populaarsed tooted')}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-soft sm:text-base">
            {ui?.home.featuredIntro || (localized ? '' : 'Valik meie klientide lemmikuid.')}
          </p>
        </div>

        {products.length > 0 ? (
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 md:gap-5">
            {products.map((product) => {
              const image = getProductImage(product)
              const availableColors = product.color_images
                ? Object.keys(product.color_images)
                : product.colors || []
              const price = minPrice(product)

              return (
                <div
                  key={product.id}
                  className="card-lift flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white"
                >
                  <div className="relative aspect-square bg-canvas">
                    {image ? (
                      <SmartImage
                        src={image}
                        alt={product.name}
                        fill
                        sizes="(max-width: 640px) 50vw, 25vw"
                        quality={60}
                        priority
                      />
                    ) : null}
                  </div>
                  <div className="flex flex-1 flex-col p-4">
                    <h3 className="line-clamp-2 text-base font-semibold text-ink">{product.name}</h3>
                    {product.description ? (
                      <p className="mt-1 line-clamp-2 text-sm text-ink-soft">
                        {product.description.split(' ').slice(0, 10).join(' ')}
                        {product.description.split(' ').length > 10 ? '…' : ''}
                      </p>
                    ) : null}

                    {availableColors.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-1">
                        {availableColors.slice(0, 5).map((color) => (
                          <div
                            key={color}
                            className="h-4 w-4 rounded-full border border-line"
                            style={{ backgroundColor: getColorStyle(color) }}
                            title={defaultColorLabel(color)}
                          />
                        ))}
                      </div>
                    )}

                    <p className="mt-3 text-sm font-semibold text-accent">
                      {price !== null
                        ? (ui?.common.fromPrice || (localized ? '€{price}' : 'Alates €{price}')).replace(
                            '{price}',
                            price.toFixed(2)
                          )
                        : ui?.common.priceMissing || (localized ? '' : 'Hind puudub')}
                    </p>

                    <div className="mt-auto flex gap-2 pt-4">
                      <Link
                        href={productHref(product.slug_et || product.slug)}
                        className="btn-secondary flex-1 px-3 py-2 text-sm"
                      >
                        {ui?.common.view || (localized ? '' : 'Vaata')}
                      </Link>
                      <Link href={hrefPath('/kontakt')} className="btn-primary flex-1 px-3 py-2 text-sm">
                        {ui?.common.ask || (localized ? '' : 'Küsi')}
                      </Link>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        ) : (
          <div className="mt-8 rounded-2xl border border-line bg-white px-6 py-10 text-center">
            <p className="text-ink-soft">
              {ui?.home.featuredEmpty || (localized ? '' : 'Hetkel pole populaarseid tooteid saadaval.')}
            </p>
            <Link href={hrefPath('/tooted')} className="btn-primary mt-4">
              {ui?.common.viewProducts || (localized ? '' : 'Vaata kõiki tooteid')}
            </Link>
          </div>
        )}

        {products.length > 0 && (
          <div className="mt-8">
            <Link href={hrefPath('/tooted')} className="text-sm font-semibold text-accent hover:text-accent-hover">
              {ui?.common.viewAllProducts || (localized ? '' : 'Vaata kõiki tooteid →')}
            </Link>
          </div>
        )}
      </div>
    </section>
  )
}
