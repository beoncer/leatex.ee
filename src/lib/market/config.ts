import routes from './data/fi-routes.json'

export type MarketId = 'et' | 'fi'

export function getMarket(): MarketId {
  const raw = (process.env.NEXT_PUBLIC_MARKET || 'et').toLowerCase()
  return raw === 'fi' ? 'fi' : 'et'
}

export function isFiMarket() {
  return getMarket() === 'fi'
}

const pageEtToFi = routes.pages as Record<string, string>
const pageFiToEt: Record<string, string> = Object.fromEntries(
  Object.entries(pageEtToFi).map(([et, fi]) => [fi, et])
)

const productEtToFi = routes.products as Record<string, string>
const productFiToEt: Record<string, string> = Object.fromEntries(
  Object.entries(productEtToFi).map(([et, fi]) => [fi, et])
)

const kbEtToFi = routes.knowledgeBase as Record<string, string>
const kbFiToEt: Record<string, string> = Object.fromEntries(
  Object.entries(kbEtToFi).map(([et, fi]) => [fi, et])
)

export function hrefPath(etPath: string): string {
  if (!isFiMarket()) return etPath
  if (etPath.startsWith('/tooted/')) {
    const slug = etPath.slice('/tooted/'.length)
    return `/tuotteet/${productEtToFi[slug] || slug}`
  }
  if (etPath.startsWith('/teadmistebaas/')) {
    const slug = etPath.slice('/teadmistebaas/'.length)
    return `/tietopankki/${kbEtToFi[slug] || slug}`
  }
  if (etPath.startsWith('/blogi/')) {
    const slug = etPath.slice('/blogi/'.length)
    const fi = (routes.blog as Record<string, string>)[slug]
    return `/blogi/${fi || slug}`
  }
  return pageEtToFi[etPath] || etPath
}

export function productHref(etSlug: string) {
  return hrefPath(`/tooted/${etSlug}`)
}

export function resolveProductSlug(slug: string) {
  if (!isFiMarket()) return slug
  return productFiToEt[slug] || slug
}

export function displayProductSlug(etSlug: string) {
  if (!isFiMarket()) return etSlug
  return productEtToFi[etSlug] || etSlug
}

export function resolveKbSlug(slug: string) {
  if (!isFiMarket()) return slug
  return kbFiToEt[slug] || slug
}

export function rewriteFiPathToEt(pathname: string): string | null {
  if (!pathname || pathname === '/') return null

  const tuotteet = pathname.match(/^\/tuotteet\/([^/]+)\/?$/)
  if (tuotteet) {
    const et = productFiToEt[tuotteet[1]] || tuotteet[1]
    return `/tooted/${et}`
  }

  const tietopankki = pathname.match(/^\/tietopankki\/([^/]+)\/?$/)
  if (tietopankki) {
    return `/teadmistebaas/${tietopankki[1]}`
  }
  if (pathname === '/tietopankki' || pathname === '/tietopankki/') {
    return '/teadmistebaas'
  }

  const blog = pathname.match(/^\/blogi\/([^/]+)\/?$/)
  if (blog) {
    const blogFiToEt = Object.fromEntries(
      Object.entries(routes.blog as Record<string, string>).map(([et, fi]) => [fi, et])
    )
    return `/blogi/${blogFiToEt[blog[1]] || blog[1]}`
  }

  const exact = pageFiToEt[pathname.replace(/\/$/, '') || '/']
  if (exact && exact !== pathname) return exact

  return null
}

export const FI_DOMAIN = routes.domain as string
