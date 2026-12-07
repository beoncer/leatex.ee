import { isFiMarket, displayProductSlug } from './config'
import ui from './data/fi-ui.json'
import cms from './data/fi-cms.json'
import productsPack from './data/fi-products.json'
import kbUi from './data/fi-kb-ui.json'
import guaranteesPack from './data/fi-guarantees.json'

const cmsStrings = (cms as { strings: Record<string, string> }).strings || {}
const productBySlug = new Map(
  ((productsPack as { products: Array<Record<string, unknown>> }).products || []).map((p) => [
    String(p.slug),
    p,
  ])
)

export function getFiUi() {
  return ui as typeof ui
}

export function getFiKbUi() {
  return kbUi as typeof kbUi
}

/** Overlay Finnish CMS values onto a flat key→value map from getSiteContent() */
export function localizeContentMap(content: Record<string, string>) {
  if (!isFiMarket()) return content
  const out = { ...content }
  for (const [composite, value] of Object.entries(cmsStrings)) {
    const key = composite.includes('::') ? composite.split('::').slice(1).join('::') : composite
    if (key in out || Object.prototype.hasOwnProperty.call(content, key)) {
      out[key] = value
    } else {
      // Still set — many consumers look up by key even if missing from ET map
      out[key] = value
    }
  }
  return out
}

/** Overlay Finnish values onto website_content row arrays */
export function localizeContentRows<T extends { key: string; value?: string | null; page?: string | null }>(
  rows: T[] | null | undefined
): T[] {
  if (!isFiMarket() || !rows) return rows || []
  return rows.map((row) => {
    const page = row.page || ''
    const candidates = [`${page}::${row.key}`, row.key]
    for (const c of candidates) {
      if (cmsStrings[c] != null) {
        return { ...row, value: cmsStrings[c] }
      }
    }
    // try suffix match for keys without page in pack
    for (const [composite, value] of Object.entries(cmsStrings)) {
      if (composite.endsWith(`::${row.key}`) || composite === row.key) {
        return { ...row, value }
      }
    }
    return row
  })
}

export function localizeProduct<T extends Record<string, unknown>>(product: T | null | undefined): T | null {
  if (!product) return null
  if (!isFiMarket()) return product
  const etSlug = String(product.slug || '')
  const fi = productBySlug.get(etSlug)
  if (!fi) {
    return {
      ...product,
      slug: displayProductSlug(etSlug),
      slug_et: etSlug,
    }
  }
  const colorLabels = (fi.color_labels || {}) as Record<string, string>
  return {
    ...product,
    slug_et: etSlug,
    slug: displayProductSlug(etSlug),
    name: fi.name ?? product.name,
    description: fi.description ?? product.description,
    long_description: fi.long_description ?? product.long_description,
    seo_title: fi.seo_title ?? product.seo_title,
    seo_description: fi.seo_description ?? product.seo_description,
    seo_keywords: fi.seo_keywords ?? product.seo_keywords,
    material: fi.material ?? product.material,
    color_labels: colorLabels,
  }
}

export function localizeProducts<T extends Record<string, unknown>>(products: T[] | null | undefined): T[] {
  if (!products) return []
  return products.map((p) => localizeProduct(p) as T)
}

export function cmsValue(page: string, key: string, fallback = '') {
  if (!isFiMarket()) return fallback
  return cmsStrings[`${page}::${key}`] || cmsStrings[key] || fallback
}

export function localizeGuarantees<T extends { id?: number | string; title?: string; description?: string }>(
  items: T[] | null | undefined
): T[] {
  if (!isFiMarket() || !items) return items || []
  const byId = new Map(
    ((guaranteesPack as { items: Array<{ id: number; title: string; description: string }> }).items || []).map(
      (g) => [g.id, g]
    )
  )
  return items.map((item) => {
    const fi = item.id != null ? byId.get(Number(item.id)) : undefined
    if (!fi) return item
    return { ...item, title: fi.title, description: fi.description }
  })
}

const PORTFOLIO_CATEGORY_FI: Record<string, string> = {
  'riidest kotid': 'Kangaskassit',
  'paberkotid': 'Paperikassit',
  'nööriga kotid': 'Nyöripussit',
  'nooriga kotid': 'Nyöripussit',
  'sussikotid': 'Jumppapussit',
  'üldine': 'Yleinen',
}

export function localizePortfolioCategory(category: string | null | undefined): string {
  if (!category) return ''
  if (!isFiMarket()) return category
  return PORTFOLIO_CATEGORY_FI[category.toLowerCase()] || category
}
