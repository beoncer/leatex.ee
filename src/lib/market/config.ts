import fiRoutes from './data/fi-routes.json'
import seRoutes from './data/se-routes.json'

export type MarketId = 'et' | 'fi' | 'se'

type RoutePack = {
  domain: string
  pages: Record<string, string>
  products: Record<string, string>
  blog: Record<string, string>
  knowledgeBase: Record<string, string>
}

const PACKS: Record<Exclude<MarketId, 'et'>, RoutePack> = {
  fi: {
    domain: fiRoutes.domain as string,
    pages: fiRoutes.pages as Record<string, string>,
    products: fiRoutes.products as Record<string, string>,
    blog: fiRoutes.blog as Record<string, string>,
    knowledgeBase: fiRoutes.knowledgeBase as Record<string, string>,
  },
  se: {
    domain: seRoutes.domain as string,
    pages: seRoutes.pages as Record<string, string>,
    products: (seRoutes.products || {}) as Record<string, string>,
    blog: (seRoutes.blog || {}) as Record<string, string>,
    knowledgeBase: (seRoutes.knowledgeBase || {}) as Record<string, string>,
  },
}

export function getMarket(): MarketId {
  const raw = (process.env.NEXT_PUBLIC_MARKET || 'et').toLowerCase()
  if (raw === 'fi') return 'fi'
  if (raw === 'se' || raw === 'sv') return 'se'
  return 'et'
}

export function isFiMarket() {
  return getMarket() === 'fi'
}

export function isSeMarket() {
  return getMarket() === 'se'
}

/** Non-Estonian storefront (localized URLs / overlays). */
export function isLocalizedMarket() {
  return getMarket() !== 'et'
}

/** HTML / content locale for the active storefront. */
export function getContentLocale(): 'et' | 'fi' | 'sv' {
  const m = getMarket()
  if (m === 'fi') return 'fi'
  if (m === 'se') return 'sv'
  return 'et'
}

export function getOgLocale(): string {
  const m = getMarket()
  if (m === 'fi') return 'fi_FI'
  if (m === 'se') return 'sv_SE'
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
  const pack = activePack()
  if (!pack) return etPath

  const productsHub = pack.pages['/tooted'] || '/tooted'
  const kbHub = pack.pages['/teadmistebaas'] || '/teadmistebaas'
  const blogHub = pack.pages['/blogi'] || '/blogi'

  if (etPath.startsWith('/tooted/')) {
    const slug = etPath.slice('/tooted/'.length)
    return `${productsHub}/${pack.products[slug] || slug}`
  }
  if (etPath.startsWith('/teadmistebaas/')) {
    const slug = etPath.slice('/teadmistebaas/'.length)
    return `${kbHub}/${pack.knowledgeBase[slug] || slug}`
  }
  if (etPath.startsWith('/blogi/')) {
    const slug = etPath.slice('/blogi/'.length)
    return `${blogHub}/${pack.blog[slug] || slug}`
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
  const blogHub = pack.pages['/blogi'] || '/blogi'
  const pageLocalToEt = invert(pack.pages)
  const productLocalToEt = invert(pack.products)
  const blogLocalToEt = invert(pack.blog)

  const productMatch = pathname.match(new RegExp(`^${escapeRe(productsHub)}/([^/]+)/?$`))
  if (productMatch) {
    return `/tooted/${productLocalToEt[productMatch[1]] || productMatch[1]}`
  }

  const kbMatch = pathname.match(new RegExp(`^${escapeRe(kbHub)}/([^/]+)/?$`))
  if (kbMatch) {
    // FI/SE KB articles are keyed by localized slug when MARKET matches
    return `/teadmistebaas/${kbMatch[1]}`
  }
  if (pathname === kbHub || pathname === `${kbHub}/`) {
    return '/teadmistebaas'
  }

  const blogMatch = pathname.match(new RegExp(`^${escapeRe(blogHub)}/([^/]+)/?$`))
  if (blogMatch) {
    return `/blogi/${blogLocalToEt[blogMatch[1]] || blogMatch[1]}`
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
export const MARKET_DOMAIN = activePack()?.domain || 'https://www.leatex.ee'


/** Pick ET / FI / SV string (or value) for the active market. */
export function marketPick<T>(et: T, fi: T, sv: T): T {
  const m = getMarket()
  if (m === 'fi') return fi
  if (m === 'se') return sv
  return et
}
