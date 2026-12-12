import { displayProductSlug, getMarket, isLocalizedMarket } from './config'
import fiUi from './data/fi-ui.json'
import seUi from './data/se-ui.json'
import dkUi from './data/dk-ui.json'
import deUi from './data/de-ui.json'
import frUi from './data/fr-ui.json'
import atUi from './data/at-ui.json'
import nlUi from './data/nl-ui.json'
import fiCms from './data/fi-cms.json'
import seCms from './data/se-cms.json'
import dkCms from './data/dk-cms.json'
import deCms from './data/de-cms.json'
import frCms from './data/fr-cms.json'
import atCms from './data/at-cms.json'
import nlCms from './data/nl-cms.json'
import fiProducts from './data/fi-products.json'
import seProducts from './data/se-products.json'
import dkProducts from './data/dk-products.json'
import deProducts from './data/de-products.json'
import frProducts from './data/fr-products.json'
import atProducts from './data/at-products.json'
import nlProducts from './data/nl-products.json'
import fiKbUi from './data/fi-kb-ui.json'
import seKbUi from './data/se-kb-ui.json'
import dkKbUi from './data/dk-kb-ui.json'
import deKbUi from './data/de-kb-ui.json'
import frKbUi from './data/fr-kb-ui.json'
import atKbUi from './data/at-kb-ui.json'
import nlKbUi from './data/nl-kb-ui.json'
import fiGuarantees from './data/fi-guarantees.json'
import seGuarantees from './data/se-guarantees.json'
import dkGuarantees from './data/dk-guarantees.json'
import deGuarantees from './data/de-guarantees.json'
import frGuarantees from './data/fr-guarantees.json'
import atGuarantees from './data/at-guarantees.json'
import nlGuarantees from './data/nl-guarantees.json'
import fiPortfolio from './data/fi-portfolio.json'
import sePortfolio from './data/se-portfolio.json'
import dkPortfolio from './data/dk-portfolio.json'
import dePortfolio from './data/de-portfolio.json'
import frPortfolio from './data/fr-portfolio.json'
import atPortfolio from './data/at-portfolio.json'
import nlPortfolio from './data/nl-portfolio.json'

type UiPack = typeof fiUi
type CmsPack = { strings: Record<string, string> }
type ProductsPack = { products: Array<Record<string, unknown>> }
type GuaranteesPack = { items: Array<{ id: number; title: string; description: string }> }
type PortfolioPack = {
  items: Array<{
    id: string
    title?: string
    description?: string
    category?: string
    raw?: { tags?: string; title?: string; description?: string; category?: string }
  }>
}

function activeUi(): UiPack | null {
  const m = getMarket()
  if (m === 'fi') return fiUi as UiPack
  if (m === 'se') return seUi as unknown as UiPack
  if (m === 'dk') return dkUi as unknown as UiPack
  if (m === 'de') return deUi as unknown as UiPack
  if (m === 'fr') return frUi as unknown as UiPack
  if (m === 'at') return atUi as unknown as UiPack
  if (m === 'nl') return nlUi as unknown as UiPack
  return null
}

function activeCms(): CmsPack | null {
  const m = getMarket()
  if (m === 'fi') return fiCms as CmsPack
  if (m === 'se') return seCms as CmsPack
  if (m === 'dk') return dkCms as CmsPack
  if (m === 'de') return deCms as CmsPack
  if (m === 'fr') return frCms as CmsPack
  if (m === 'at') return atCms as CmsPack
  if (m === 'nl') return nlCms as CmsPack
  return null
}

function activeProducts(): ProductsPack | null {
  const m = getMarket()
  if (m === 'fi') return fiProducts as ProductsPack
  if (m === 'se') return seProducts as ProductsPack
  if (m === 'dk') return dkProducts as ProductsPack
  if (m === 'de') return deProducts as ProductsPack
  if (m === 'fr') return frProducts as ProductsPack
  if (m === 'at') return atProducts as ProductsPack
  if (m === 'nl') return nlProducts as ProductsPack
  return null
}

function activeKbUi() {
  const m = getMarket()
  if (m === 'fi') return fiKbUi
  if (m === 'se') return seKbUi
  if (m === 'dk') return dkKbUi
  if (m === 'de') return deKbUi
  if (m === 'fr') return frKbUi
  if (m === 'at') return atKbUi
  if (m === 'nl') return nlKbUi
  return null
}

function activeGuarantees(): GuaranteesPack | null {
  const m = getMarket()
  if (m === 'fi') return fiGuarantees as GuaranteesPack
  if (m === 'se') return seGuarantees as GuaranteesPack
  if (m === 'dk') return dkGuarantees as GuaranteesPack
  if (m === 'de') return deGuarantees as GuaranteesPack
  if (m === 'fr') return frGuarantees as GuaranteesPack
  if (m === 'at') return atGuarantees as GuaranteesPack
  if (m === 'nl') return nlGuarantees as GuaranteesPack
  return null
}

function activePortfolio(): PortfolioPack | null {
  const m = getMarket()
  if (m === 'fi') return fiPortfolio as PortfolioPack
  if (m === 'se') return sePortfolio as PortfolioPack
  if (m === 'dk') return dkPortfolio as PortfolioPack
  if (m === 'de') return dePortfolio as PortfolioPack
  if (m === 'fr') return frPortfolio as PortfolioPack
  if (m === 'at') return atPortfolio as PortfolioPack
  if (m === 'nl') return nlPortfolio as PortfolioPack
  return null
}

function productBySlugMap() {
  const pack = activeProducts()
  if (!pack) return new Map<string, Record<string, unknown>>()
  return new Map((pack.products || []).map((p) => [String(p.slug), p]))
}

/** Active market UI pack. Prefer getMarketUi(); getFiUi kept for call-site compat. */
export function getMarketUi() {
  return activeUi() as UiPack
}

/** @deprecated use getMarketUi — returns active localized pack */
export function getFiUi() {
  return getMarketUi()
}

export function getFiKbUi() {
  return (activeKbUi() || fiKbUi) as typeof fiKbUi
}

export function getMarketKbUi() {
  return activeKbUi()
}

/** Overlay localized CMS values onto a flat key→value map from getSiteContent() */
export function localizeContentMap(content: Record<string, string>) {
  const cms = activeCms()
  if (!cms) return content
  const out = { ...content }
  for (const [composite, value] of Object.entries(cms.strings || {})) {
    const key = composite.includes('::') ? composite.split('::').slice(1).join('::') : composite
    out[key] = value
  }
  return out
}

/** Overlay localized values onto website_content row arrays */
export function localizeContentRows<T extends { key: string; value?: string | null; page?: string | null }>(
  rows: T[] | null | undefined
): T[] {
  const cms = activeCms()
  if (!cms || !rows) return rows || []
  const cmsStrings = cms.strings || {}
  return rows.map((row) => {
    const page = row.page || ''
    const candidates = [`${page}::${row.key}`, row.key]
    for (const c of candidates) {
      if (cmsStrings[c] != null) {
        return { ...row, value: cmsStrings[c] }
      }
    }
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
  if (!isLocalizedMarket()) return product
  const etSlug = String(product.slug || '')
  const localized = productBySlugMap().get(etSlug)
  if (!localized) {
    return {
      ...product,
      slug: displayProductSlug(etSlug),
      slug_et: etSlug,
    }
  }
  const colorLabels = (localized.color_labels || {}) as Record<string, string>
  return {
    ...product,
    slug_et: etSlug,
    slug: displayProductSlug(etSlug),
    name: localized.name ?? product.name,
    description: localized.description ?? product.description,
    long_description: localized.long_description ?? product.long_description,
    seo_title: localized.seo_title ?? product.seo_title,
    seo_description: localized.seo_description ?? product.seo_description,
    seo_keywords: localized.seo_keywords ?? product.seo_keywords,
    material: localized.material ?? product.material,
    color_labels: colorLabels,
  }
}

export function localizeProducts<T extends Record<string, unknown>>(products: T[] | null | undefined): T[] {
  if (!products) return []
  return products.map((p) => localizeProduct(p) as T)
}

export function cmsValue(page: string, key: string, fallback = '') {
  const cms = activeCms()
  if (!cms) return fallback
  return cms.strings[`${page}::${key}`] || cms.strings[key] || fallback
}

/** Category page FAQs from market CMS packs (`product_pages::<prefix>_faq_N_*`). */
export function getCategoryFaqsFromCms(
  prefix: 'cotton_bag' | 'paper_bag' | 'drawstring_bag' | 'shoebag'
): Array<{ question: string; answer: string }> {
  if (!isLocalizedMarket()) return []
  const faqs: Array<{ question: string; answer: string }> = []
  for (let idx = 0; idx < 12; idx++) {
    const question = cmsValue('product_pages', `${prefix}_faq_${idx}_question`, '')
    const answer = cmsValue('product_pages', `${prefix}_faq_${idx}_answer`, '')
    if (question || answer) faqs.push({ question, answer })
  }
  return faqs
}

export function localizeGuarantees<T extends { id?: number | string; title?: string; description?: string }>(
  items: T[] | null | undefined
): T[] {
  const pack = activeGuarantees()
  if (!pack || !items) return items || []
  const byId = new Map((pack.items || []).map((g) => [g.id, g]))
  return items.map((item) => {
    const hit = item.id != null ? byId.get(Number(item.id)) : undefined
    if (!hit) return item
    return { ...item, title: hit.title, description: hit.description }
  })
}

const PORTFOLIO_CATEGORY: Record<'fi' | 'se' | 'dk' | 'de' | 'fr' | 'at' | 'nl', Record<string, string>> = {
  fi: {
    'riidest kotid': 'Kangaskassit',
    paberkotid: 'Paperikassit',
    'nööriga kotid': 'Nyöripussit',
    'nooriga kotid': 'Nyöripussit',
    sussikotid: 'Jumppapussit',
    üldine: 'Yleinen',
  },
  se: {
    'riidest kotid': 'Tygpåsar',
    paberkotid: 'Papperspåsar',
    'nööriga kotid': 'Snörpåsar',
    'nooriga kotid': 'Snörpåsar',
    sussikotid: 'Gympapåsar',
    üldine: 'Allmänt',
  },
  dk: {
    'riidest kotid': 'Stofposer',
    paberkotid: 'Papirsposer',
    'nööriga kotid': 'Snoreposer',
    'nooriga kotid': 'Snoreposer',
    sussikotid: 'Gymnastikposer',
    üldine: 'Generelt',
  },
  de: {
    'riidest kotid': 'Stofftaschen',
    paberkotid: 'Papiertaschen',
    'nööriga kotid': 'Kordelzugbeutel',
    'nooriga kotid': 'Kordelzugbeutel',
    sussikotid: 'Turnbeutel',
    üldine: 'Allgemein',
  },
  fr: {
    'riidest kotid': 'Sacs en tissu',
    paberkotid: 'Sacs en papier',
    'nööriga kotid': 'Sacs à cordon',
    'nooriga kotid': 'Sacs à cordon',
    sussikotid: 'Sacs de sport',
    üldine: 'Général',
  },
  at: {
    'riidest kotid': 'Stofftaschen',
    paberkotid: 'Papiertaschen',
    'nööriga kotid': 'Kordelzugbeutel',
    'nooriga kotid': 'Kordelzugbeutel',
    sussikotid: 'Turnbeutel',
    üldine: 'Allgemein',
  },
  nl: {
    'riidest kotid': 'stoffen tassen',
    paberkotid: 'papieren tassen',
    'nööriga kotid': 'tassen met trekkoord',
    'nooriga kotid': 'tassen met trekkoord',
    sussikotid: 'gymtassen',
    üldine: 'Algemeen',
  },
}

export function localizePortfolioCategory(category: string | null | undefined): string {
  if (!category) return ''
  const m = getMarket()
  if (m !== 'fi' && m !== 'se' && m !== 'dk' && m !== 'de' && m !== 'fr' && m !== 'at' && m !== 'nl')
    return category
  return PORTFOLIO_CATEGORY[m][category.toLowerCase()] || category
}

/** Overlay portfolio item titles/descriptions/tags/categories from market packs. */
export function localizePortfolioItems<
  T extends {
    id?: string
    title?: string | null
    description?: string | null
    category?: string | null
    tags?: string | null
  },
>(items: T[] | null | undefined): T[] {
  const pack = activePortfolio()
  if (!pack || !items) return items || []
  const byId = new Map((pack.items || []).map((p) => [String(p.id), p]))
  return items.map((item) => {
    if (item.id == null) {
      return {
        ...item,
        category: localizePortfolioCategory(item.category) || item.category,
      }
    }
    const hit = byId.get(String(item.id))
    if (!hit) {
      return {
        ...item,
        category: localizePortfolioCategory(item.category) || item.category,
      }
    }
    return {
      ...item,
      title: hit.title ?? item.title,
      description: hit.description ?? item.description,
      category:
        hit.category ||
        localizePortfolioCategory(item.category) ||
        item.category,
      tags: hit.raw?.tags ?? item.tags,
    }
  })
}
