import type {
  KnowledgeCategoryId,
  KnowledgeLocale,
  PackageCategoryId,
  ProductCategoryHref,
} from './types'

const PACKAGE_CATEGORY_TO_UI: Record<PackageCategoryId, KnowledgeCategoryId> = {
  cotton: 'riidest-kotid',
  paper: 'paberkotid',
  drawstring: 'nooriga-kotid',
  backpack: 'sussikotid',
  printing: 'trykk',
  environment: 'keskkond',
  sustainability: 'keskkond',
  business: 'ariklient',
}

const PACKAGE_PRODUCT_TO_HREF: Record<string, ProductCategoryHref> = {
  cotton: '/riidest-kotid',
  paper: '/paberkotid',
  drawstring: '/nooriga-kotid',
  backpack: '/sussikotid',
  '/riidest-kotid': '/riidest-kotid',
  '/paberkotid': '/paberkotid',
  '/nooriga-kotid': '/nooriga-kotid',
  '/sussikotid': '/sussikotid',
  '/tooted': '/tooted',
  '/kontakt': '/kontakt',
}

const COVER_FALLBACK: Record<KnowledgeCategoryId, string> = {
  'riidest-kotid': '/categories/riidest-kotid.png',
  paberkotid: '/categories/paberkotid.png',
  'nooriga-kotid': '/categories/nooriga-kotid.png',
  sussikotid: '/categories/sussikotid.png',
  trykk: '/categories/riidest-kotid.png',
  keskkond: '/categories/paberkotid.png',
  ariklient: '/categories/riidest-kotid.png',
}

const UI_CATEGORY_SET = new Set<KnowledgeCategoryId>([
  'riidest-kotid',
  'paberkotid',
  'nooriga-kotid',
  'sussikotid',
  'trykk',
  'keskkond',
  'ariklient',
])

export function normalizeLocale(raw: unknown): KnowledgeLocale {
  const value = String(raw || 'et').toLowerCase()
  if (value.startsWith('et')) return 'et'
  if (value.startsWith('en')) return 'en'
  if (value.startsWith('fi')) return 'fi'
  if (value.startsWith('lv')) return 'lv'
  if (value.startsWith('lt')) return 'lt'
  if (value.startsWith('sv')) return 'sv'
  if (value.startsWith('da')) return 'da'
  if (value.startsWith('de')) return 'de'
  if (value.startsWith('fr')) return 'fr'
  if (value === 'at' || value.startsWith('de-at') || value.startsWith('de_at')) return 'at'
  if (value.startsWith('nl')) return 'nl'
  return 'et'
}

export function normalizeCategory(raw: unknown): {
  category: KnowledgeCategoryId
  packageCategory?: PackageCategoryId
} {
  const value = String(raw || '')
  if (value in PACKAGE_CATEGORY_TO_UI) {
    const packageCategory = value as PackageCategoryId
    return { category: PACKAGE_CATEGORY_TO_UI[packageCategory], packageCategory }
  }
  if (UI_CATEGORY_SET.has(value as KnowledgeCategoryId)) {
    return { category: value as KnowledgeCategoryId }
  }
  return { category: 'ariklient' }
}

export function normalizeProductCategories(raw: unknown): ProductCategoryHref[] {
  if (!raw) return ['/tooted']
  const list = Array.isArray(raw) ? raw : [raw]
  const mapped = list
    .map((item) => PACKAGE_PRODUCT_TO_HREF[String(item)])
    .filter((href): href is ProductCategoryHref => Boolean(href))
  return mapped.length ? Array.from(new Set(mapped)) : ['/tooted']
}

export function coverFallback(category: KnowledgeCategoryId, coverImage?: string | null) {
  if (coverImage && coverImage !== 'null') return coverImage
  return COVER_FALLBACK[category]
}

/** Body FAQ duplicate of frontmatter — strip before render. */
export function stripEmbeddedFaq(markdown: string) {
  return markdown
    .replace(/\n##\s+Korduma kippuv(?:ad)? küsimus(?:ed)?\s*[\s\S]*$/i, '')
    .trim()
}
