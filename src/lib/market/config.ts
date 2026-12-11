import fiRoutes from './data/fi-routes.json'
import seRoutes from './data/se-routes.json'
import dkRoutes from './data/dk-routes.json'
import deRoutes from './data/de-routes.json'
import frRoutes from './data/fr-routes.json'
import atRoutes from './data/at-routes.json'
import nlRoutes from './data/nl-routes.json'

export type MarketId = 'et' | 'fi' | 'se' | 'dk' | 'de' | 'fr' | 'at' | 'nl'

type RoutePack = {
  domain: string
  pages: Record<string, string>
  products: Record<string, string>
  knowledgeBase: Record<string, string>
}

const PACKS: Record<Exclude<MarketId, 'et'>, RoutePack> = {
  fi: {
    domain: fiRoutes.domain as string,
    pages: fiRoutes.pages as Record<string, string>,
    products: fiRoutes.products as Record<string, string>,
    knowledgeBase: fiRoutes.knowledgeBase as Record<string, string>,
  },
  se: {
    domain: seRoutes.domain as string,
    pages: seRoutes.pages as Record<string, string>,
    products: (seRoutes.products || {}) as Record<string, string>,
    knowledgeBase: (seRoutes.knowledgeBase || {}) as Record<string, string>,
  },
  dk: {
    domain: dkRoutes.domain as string,
    pages: dkRoutes.pages as Record<string, string>,
    products: (dkRoutes.products || {}) as Record<string, string>,
    knowledgeBase: (dkRoutes.knowledgeBase || {}) as Record<string, string>,
  },
  de: {
    domain: deRoutes.domain as string,
    pages: deRoutes.pages as Record<string, string>,
    products: (deRoutes.products || {}) as Record<string, string>,
    knowledgeBase: (deRoutes.knowledgeBase || {}) as Record<string, string>,
  },
  fr: {
    domain: frRoutes.domain as string,
    pages: frRoutes.pages as Record<string, string>,
    products: (frRoutes.products || {}) as Record<string, string>,
    knowledgeBase: (frRoutes.knowledgeBase || {}) as Record<string, string>,
  },
  at: {
    domain: atRoutes.domain as string,
    pages: atRoutes.pages as Record<string, string>,
    products: (atRoutes.products || {}) as Record<string, string>,
    knowledgeBase: (atRoutes.knowledgeBase || {}) as Record<string, string>,
  },
  nl: {
    domain: nlRoutes.domain as string,
    pages: nlRoutes.pages as Record<string, string>,
    products: (nlRoutes.products || {}) as Record<string, string>,
    knowledgeBase: (nlRoutes.knowledgeBase || {}) as Record<string, string>,
  },
}

export function getMarket(): MarketId {
  const raw = (process.env.NEXT_PUBLIC_MARKET || 'et').toLowerCase()
  if (raw === 'fi') return 'fi'
  if (raw === 'se' || raw === 'sv') return 'se'
  if (raw === 'dk' || raw === 'da') return 'dk'
  if (raw === 'de') return 'de'
  if (raw === 'fr') return 'fr'
  if (raw === 'at') return 'at'
  if (raw === 'nl') return 'nl'
  return 'et'
}

export function isFiMarket() {
  return getMarket() === 'fi'
}

export function isSeMarket() {
  return getMarket() === 'se'
}

export function isDkMarket() {
  return getMarket() === 'dk'
}

export function isDeMarket() {
  return getMarket() === 'de'
}

export function isFrMarket() {
  return getMarket() === 'fr'
}

export function isAtMarket() {
  return getMarket() === 'at'
}

export function isNlMarket() {
  return getMarket() === 'nl'
}

/**
 * Markets with content overlay packs wired (titles/body/products/KB UI).
 */
export function isLocalizedMarket() {
  const m = getMarket()
  return m === 'fi' || m === 'se' || m === 'dk' || m === 'de' || m === 'fr' || m === 'at' || m === 'nl'
}

/** Content/KB locale for the active storefront (AT is a separate pack from DE). */
export function getContentLocale(): 'et' | 'fi' | 'sv' | 'da' | 'de' | 'fr' | 'at' | 'nl' {
  const m = getMarket()
  if (m === 'fi') return 'fi'
  if (m === 'se') return 'sv'
  if (m === 'dk') return 'da'
  if (m === 'de') return 'de'
  if (m === 'fr') return 'fr'
  if (m === 'at') return 'at'
  if (m === 'nl') return 'nl'
  return 'et'
}

/** BCP 47 language for <html lang> (Austria uses German). */
export function getHtmlLang(): string {
  if (getMarket() === 'at') return 'de'
  return getContentLocale()
}

/**
 * Language code for hreflang / metadata alternates.
 * Austria must not emit bare "at" — use de-AT (separate from de / de-DE on leatex.de).
 */
export function getHreflangLang(): string {
  const m = getMarket()
  if (m === 'at') return 'de-AT'
  if (m === 'de') return 'de-DE'
  if (m === 'se') return 'sv'
  if (m === 'dk') return 'da'
  if (m === 'fi') return 'fi'
  if (m === 'fr') return 'fr'
  if (m === 'nl') return 'nl-NL'
  return 'et'
}

export function getOgLocale(): string {
  const m = getMarket()
  if (m === 'fi') return 'fi_FI'
  if (m === 'se') return 'sv_SE'
  if (m === 'dk') return 'da_DK'
  if (m === 'de') return 'de_DE'
  if (m === 'fr') return 'fr_FR'
  if (m === 'at') return 'de_AT'
  if (m === 'nl') return 'nl_NL'
  return 'et_EE'
}

function activePack(): RoutePack | null {
  const m = getMarket()
  if (m === 'et') return null
  return PACKS[m]
}

function invert(map: Record<string, string>): Record<string, string> {
  return Object.fromEntries(Object.entries(map).map(([et, local]) => [local, et]))
}

export function hrefPath(etPath: string): string {
  // Blog retired — keep old path helpers pointing at the knowledge base.
  if (etPath === '/blogi' || etPath.startsWith('/blogi/')) {
    const pack = activePack()
    return pack?.pages['/teadmistebaas'] || '/teadmistebaas'
  }

  const pack = activePack()
  if (!pack) return etPath

  const productsHub = pack.pages['/tooted'] || '/tooted'
  const kbHub = pack.pages['/teadmistebaas'] || '/teadmistebaas'

  if (etPath.startsWith('/tooted/')) {
    const slug = etPath.slice('/tooted/'.length)
    return `${productsHub}/${pack.products[slug] || slug}`
  }
  if (etPath.startsWith('/teadmistebaas/')) {
    const slug = etPath.slice('/teadmistebaas/'.length)
    return `${kbHub}/${pack.knowledgeBase[slug] || slug}`
  }
  return pack.pages[etPath] || etPath
}

export function productHref(etSlug: string) {
  return hrefPath(`/tooted/${etSlug}`)
}

export function resolveProductSlug(slug: string) {
  const pack = activePack()
  if (!pack) return slug
  return invert(pack.products)[slug] || slug
}

export function displayProductSlug(etSlug: string) {
  const pack = activePack()
  if (!pack) return etSlug
  return pack.products[etSlug] || etSlug
}

export function resolveKbSlug(slug: string) {
  const pack = activePack()
  if (!pack) return slug
  return invert(pack.knowledgeBase)[slug] || slug
}

/** Rewrite localized public path → Estonian App Router path. */
export function rewriteLocalizedPathToEt(pathname: string): string | null {
  const pack = activePack()
  if (!pack || !pathname || pathname === '/') return null

  const productsHub = pack.pages['/tooted'] || '/tooted'
  const kbHub = pack.pages['/teadmistebaas'] || '/teadmistebaas'
  const pageLocalToEt = invert(pack.pages)
  const productLocalToEt = invert(pack.products)

  const productMatch = pathname.match(new RegExp(`^${escapeRe(productsHub)}/([^/]+)/?$`))
  if (productMatch) {
    return `/tooted/${productLocalToEt[productMatch[1]] || productMatch[1]}`
  }

  const kbMatch = pathname.match(new RegExp(`^${escapeRe(kbHub)}/([^/]+)/?$`))
  if (kbMatch) {
    return `/teadmistebaas/${kbMatch[1]}`
  }
  if (pathname === kbHub || pathname === `${kbHub}/`) {
    return '/teadmistebaas'
  }

  const clean = pathname.replace(/\/$/, '') || '/'
  const exact = pageLocalToEt[clean]
  if (exact && exact !== pathname) return exact

  return null
}

/** @deprecated use rewriteLocalizedPathToEt */
export function rewriteFiPathToEt(pathname: string): string | null {
  return rewriteLocalizedPathToEt(pathname)
}

function escapeRe(s: string) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

export const FI_DOMAIN = PACKS.fi.domain
export const SE_DOMAIN = PACKS.se.domain
export const DK_DOMAIN = PACKS.dk.domain
export const DE_DOMAIN = PACKS.de.domain
export const FR_DOMAIN = PACKS.fr.domain
export const AT_DOMAIN = PACKS.at.domain
export const NL_DOMAIN = PACKS.nl.domain
export const MARKET_DOMAIN = activePack()?.domain || 'https://www.leatex.ee'

/**
 * Pick ET / FI / SV / DA / DE / FR / AT / NL string for the active market.
 * Austria falls back to German (de) when no AT-specific string is passed.
 */
export function marketPick<T>(et: T, fi: T, sv: T, da?: T, de?: T, fr?: T, at?: T, nl?: T): T {
  const m = getMarket()
  if (m === 'fi') return fi
  if (m === 'se') return sv
  if (m === 'dk') return da !== undefined ? da : et
  if (m === 'de') return de !== undefined ? de : et
  if (m === 'fr') return fr !== undefined ? fr : et
  if (m === 'at') return at !== undefined ? at : de !== undefined ? de : et
  if (m === 'nl') return nl !== undefined ? nl : et
  return et
}
