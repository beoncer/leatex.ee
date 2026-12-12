import { createClient } from '@supabase/supabase-js'
import { localizeContentRows, localizeProducts, isLocalizedMarket, cmsValue } from '@/lib/market'
import { calculateFromPrice, loadMinCategoryMultipliers } from '@/lib/pricing'

export type CategoryKey = 'cotton_bag' | 'paper_bag' | 'drawstring_bag' | 'shoebag'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

const CONTENT_KEYS: Record<
  CategoryKey,
  { title: string; description: string; highlight: string; fallbackTitle: string; fallbackHighlight: string; fallbackDescription: string }
> = {
  cotton_bag: {
    title: 'cotton_bag_title',
    description: 'cotton_bag_description',
    highlight: 'cotton_bag_highlight',
    fallbackTitle: 'Riidest Kotid',
    fallbackHighlight: 'Riidest',
    fallbackDescription:
      'Kvaliteetsed riidest kotid erinevate suuruste ja värvidega. Ideaalne brändinguks ja igapäevaseks kasutamiseks.',
  },
  paper_bag: {
    title: 'paper_bag_title',
    description: 'paper_bag_description',
    highlight: 'paper_bag_highlight',
    fallbackTitle: 'Paberkotid',
    fallbackHighlight: 'Paber',
    fallbackDescription: 'Kvaliteetsed paberkotid kohandatud trükiga.',
  },
  drawstring_bag: {
    title: 'drawstring_bag_title',
    description: 'drawstring_bag_description',
    highlight: 'drawstring_bag_highlight',
    fallbackTitle: 'Nööriga kotid',
    fallbackHighlight: 'Nööriga',
    fallbackDescription: 'Praktilised nööriga kotid brändinguks ja spordiks.',
  },
  shoebag: {
    title: 'shoebag_title',
    description: 'shoebag_description',
    highlight: 'shoebag_highlight',
    fallbackTitle: 'Sussikotid',
    fallbackHighlight: 'Sussi',
    fallbackDescription: 'Mugavad sussikotid spordiks ja reisiks.',
  },
}

export async function getCategoryPageData(type: CategoryKey) {
  const keys = CONTENT_KEYS[type]
  const fi = isLocalizedMarket()

  const [{ data: products, error: productsError }, { data: contentData }, minMultipliers] =
    await Promise.all([
      supabase
        .from('products')
        .select('*')
        .eq('type', type)
        .order('priority', { ascending: true }),
      supabase.from('website_content').select('key, value').eq('page', 'product_pages'),
      loadMinCategoryMultipliers(),
    ])

  if (productsError) {
    console.error(`[categoryData] products fetch failed for ${type}:`, productsError.message)
  }

  const localizedProducts = localizeProducts(products || []).map((product) => {
    const fromPrice = calculateFromPrice(
      product.base_price as number | undefined,
      product.type as string | undefined,
      minMultipliers
    )
    return fromPrice != null ? { ...product, from_price: fromPrice } : product
  })

  // Localized markets: CMS pack only — never Estonian Supabase leftovers.
  if (fi) {
    return {
      products: localizedProducts,
      header: cmsValue('product_pages', keys.title, ''),
      headerHighlight: cmsValue('product_pages', keys.highlight, ''),
      description: cmsValue('product_pages', keys.description, ''),
    }
  }

  const rows = localizeContentRows(
    (contentData || []).map((row) => ({ ...row, page: 'product_pages' }))
  )
  const find = (key: string) => rows.find((row) => row.key === key)?.value

  return {
    products: localizedProducts,
    header: find(keys.title) || keys.fallbackTitle,
    headerHighlight: find(keys.highlight) || keys.fallbackHighlight,
    description: find(keys.description) || keys.fallbackDescription,
  }
}
