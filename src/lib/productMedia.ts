const SUPABASE_PRODUCTS =
  'https://ixotpxliaerkzjznyipi.supabase.co/storage/v1/object/public/products/'

/** Normalize a stored product image path/URL to an absolute https URL. */
export function absoluteProductImageUrl(url?: string | null): string | null {
  if (!url || !String(url).trim()) return null
  const raw = String(url).trim()
  if (/^https?:\/\//i.test(raw)) return raw
  if (raw.startsWith('products/')) {
    return `${SUPABASE_PRODUCTS}${raw.replace(/^products\//, '')}`
  }
  if (raw.includes('supabase.co') && !raw.startsWith('https://')) {
    return `https://ixotpxliaerkzjznyipi.supabase.co/storage/v1/object/public/${raw.split('/').slice(1).join('/')}`
  }
  if (raw.startsWith('/')) return null
  return `${SUPABASE_PRODUCTS}${raw}`
}

type ProductImageSource = {
  image_url?: string | null
  image?: string | null
  main_color?: string | null
  colors?: string[] | null
  color_images?: Record<string, string> | null
  size_images?: Record<string, string> | null
  additional_images?: string[] | null
}

/**
 * Collect absolute product image URLs for schema / OG.
 * Mirrors storefront priority: main color → first color → image_url → additional.
 */
export function productImageUrls(product: ProductImageSource, limit = 8): string[] {
  const out: string[] = []
  const push = (value?: string | null) => {
    const abs = absoluteProductImageUrl(value)
    if (abs && !out.includes(abs)) out.push(abs)
  }

  const colorImages = product.color_images || {}
  if (product.main_color && colorImages[product.main_color]) {
    push(colorImages[product.main_color])
  }
  for (const color of product.colors || []) {
    push(colorImages[color])
  }
  for (const url of Object.values(colorImages)) push(url)

  push(product.image_url)
  push(product.image)

  for (const url of Object.values(product.size_images || {})) push(url)
  for (const url of product.additional_images || []) push(url)

  return out.slice(0, limit)
}
