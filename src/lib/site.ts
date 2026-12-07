function resolveSiteUrl(): string {
  const fromEnv = (process.env.NEXT_PUBLIC_SITE_URL || '').trim().replace(/\/$/, '')
  if (fromEnv) {
    return /^https?:\/\//i.test(fromEnv) ? fromEnv : `https://${fromEnv}`
  }
  // Fallback when SITE_URL is unset: market-aware default
  return (process.env.NEXT_PUBLIC_MARKET || 'et').toLowerCase() === 'fi'
    ? 'https://www.leatex.fi'
    : 'https://www.leatex.ee'
}

export const SITE_URL = resolveSiteUrl()
export const DEFAULT_OG_PATH = '/opengraph-image'
export const DEFAULT_OG_IMAGE = `${SITE_URL}${DEFAULT_OG_PATH}`
