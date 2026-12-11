import { hrefPath, productHref } from '@/lib/market'

function resolveSiteUrl(): string {
  const fromEnv = (process.env.NEXT_PUBLIC_SITE_URL || '').trim().replace(/\/$/, '')
  if (fromEnv) {
    return /^https?:\/\//i.test(fromEnv) ? fromEnv : `https://${fromEnv}`
  }
  // Fallback when SITE_URL is unset: market-aware default
  const market = (process.env.NEXT_PUBLIC_MARKET || 'et').toLowerCase()
  if (market === 'fi') return 'https://www.leatex.fi'
  if (market === 'se' || market === 'sv') return 'https://www.leatex.se'
  if (market === 'dk' || market === 'da') return 'https://www.leatex.dk'
  if (market === 'de') return 'https://www.leatex.de'
  if (market === 'fr') return 'https://www.leatex.fr'
  if (market === 'at') return 'https://www.leatex.at'
  if (market === 'nl') return 'https://www.leatex.nl'
  return 'https://www.leatex.ee'
}

export const SITE_URL = resolveSiteUrl()
export const DEFAULT_OG_PATH = '/opengraph-image'
export const DEFAULT_OG_IMAGE = `${SITE_URL}${DEFAULT_OG_PATH}`

/** Absolute URL for any path (already market-localized or relative). */
export function absoluteUrl(path = ''): string {
  if (!path) return SITE_URL
  if (/^https?:\/\//i.test(path)) return path.replace(/\/$/, '') || path
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`
}

/** Absolute URL from an Estonian site path (`/tooted`, `/kontakt`, …). */
export function absolutePageUrl(etPath: string): string {
  return absoluteUrl(hrefPath(etPath.startsWith('/') ? etPath : `/${etPath}`))
}

/** Absolute product URL from DB (Estonian) slug — maps to FI slug on FI market. */
export function absoluteProductUrl(etOrDisplaySlug: string): string {
  return absoluteUrl(productHref(etOrDisplaySlug))
}

/** Strip known absolute origins so breadcrumb Links stay relative. */
export function toRelativeHref(url: string): string {
  if (!url) return '/'
  let href = url
  for (const origin of [
    SITE_URL,
    'https://www.leatex.ee',
    'https://leatex.ee',
    'https://www.leatex.fi',
    'https://leatex.fi',
    'https://www.leatex.se',
    'https://leatex.se',
    'https://www.leatex.dk',
    'https://leatex.dk',
    'https://www.leatex.de',
    'https://leatex.de',
    'https://www.leatex.fr',
    'https://leatex.fr',
    'https://www.leatex.at',
    'https://leatex.at',
    'https://www.leatex.nl',
    'https://leatex.nl',
  ]) {
    if (href.startsWith(origin)) {
      href = href.slice(origin.length) || '/'
      break
    }
  }
  return href.startsWith('/') ? href : `/${href}`
}
