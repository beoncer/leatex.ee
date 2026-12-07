/** Local optimized category images (preferred over CMS URLs). */
export const CATEGORY_IMAGES = {
  riidest: '/categories/riidest-kotid.png',
  paber: '/categories/paberkotid.png',
  nooriga: '/categories/nooriga-kotid.png',
  sussi: '/categories/sussikotid.png',
} as const

export const CATEGORY_IMAGE_BY_HREF: Record<string, string> = {
  '/riidest-kotid': CATEGORY_IMAGES.riidest,
  '/paberkotid': CATEGORY_IMAGES.paber,
  '/nooriga-kotid': CATEGORY_IMAGES.nooriga,
  '/sussikotid': CATEGORY_IMAGES.sussi,
  '/kangaskassit': CATEGORY_IMAGES.riidest,
  '/paperikassit': CATEGORY_IMAGES.paber,
  '/nyoripussit': CATEGORY_IMAGES.nooriga,
  '/jumppapussit': CATEGORY_IMAGES.sussi,
}

export function categoryImageForLink(link: string, fallback = '') {
  const path = link.replace(/^https?:\/\/[^/]+/, '') || link
  return CATEGORY_IMAGE_BY_HREF[path] || fallback
}
