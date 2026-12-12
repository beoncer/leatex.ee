/** Local optimized category images (preferred over CMS URLs). */
export const CATEGORY_IMAGES = {
  riidest: '/categories/riidest-kotid.png',
  paber: '/categories/paberkotid.png',
  nooriga: '/categories/nooriga-kotid.png',
  sussi: '/categories/sussikotid.png',
} as const

/** Estonian + localized category hubs → same image assets. */
export const CATEGORY_IMAGE_BY_HREF: Record<string, string> = {
  // ET
  '/riidest-kotid': CATEGORY_IMAGES.riidest,
  '/paberkotid': CATEGORY_IMAGES.paber,
  '/nooriga-kotid': CATEGORY_IMAGES.nooriga,
  '/sussikotid': CATEGORY_IMAGES.sussi,
  // FI
  '/kangaskassit': CATEGORY_IMAGES.riidest,
  '/paperikassit': CATEGORY_IMAGES.paber,
  '/nyoripussit': CATEGORY_IMAGES.nooriga,
  '/jumppapussit': CATEGORY_IMAGES.sussi,
  // SE
  '/tygpasar': CATEGORY_IMAGES.riidest,
  '/papperspasar': CATEGORY_IMAGES.paber,
  '/snorpasar': CATEGORY_IMAGES.nooriga,
  '/gympapasar': CATEGORY_IMAGES.sussi,
  // DK
  '/stofposer': CATEGORY_IMAGES.riidest,
  '/papirsposer': CATEGORY_IMAGES.paber,
  '/snoreposer': CATEGORY_IMAGES.nooriga,
  '/gymnastikposer': CATEGORY_IMAGES.sussi,
  // DE / AT
  '/stofftaschen': CATEGORY_IMAGES.riidest,
  '/papiertaschen': CATEGORY_IMAGES.paber,
  '/kordelzugbeutel': CATEGORY_IMAGES.nooriga,
  '/turnbeutel': CATEGORY_IMAGES.sussi,
  // FR
  '/sacs-en-tissu': CATEGORY_IMAGES.riidest,
  '/sacs-en-papier': CATEGORY_IMAGES.paber,
  '/sacs-a-cordon': CATEGORY_IMAGES.nooriga,
  '/sacs-de-sport': CATEGORY_IMAGES.sussi,
  // NL
  '/stoffen-tassen': CATEGORY_IMAGES.riidest,
  '/papieren-tassen': CATEGORY_IMAGES.paber,
  '/tassen-met-trekkoord': CATEGORY_IMAGES.nooriga,
  '/gymtassen': CATEGORY_IMAGES.sussi,
}

export function categoryImageForLink(link: string, fallback = '') {
  const path = (link.replace(/^https?:\/\/[^/]+/, '') || link).split('?')[0]
  return CATEGORY_IMAGE_BY_HREF[path] || fallback
}
