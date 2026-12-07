import { createClient } from '@supabase/supabase-js'
import { Metadata } from 'next'
import { DEFAULT_OG_IMAGE, SITE_URL } from '@/lib/site'

export { DEFAULT_OG_IMAGE, DEFAULT_OG_PATH, SITE_URL } from '@/lib/site'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseServiceKey =
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
const supabase = createClient(supabaseUrl, supabaseServiceKey)

export interface SEOMetadata {
  title?: string
  description?: string
  keywords?: string
}

export interface ProductSEOData {
  seo_title?: string
  seo_description?: string
  seo_keywords?: string
  name: string
  description: string
  image_url?: string
  slug: string
}

const PAGE_FALLBACKS: Record<string, SEOMetadata> = {
  home: {
    title: 'Paberkotid ja riidest kotid logoga',
    description:
      'Leatex pakub kvaliteetseid paberkotte ja puuvillakotte logoga. Keskkonnasõbralikud ja bränditud pakendilahendused Eestis.',
    keywords: 'paberkotid, riidest kotid, logoga kotid, Leatex',
  },
  about: {
    title: 'Meist',
    description:
      'Leatex on Eesti ettevõte, mis pakub bränditavaid ja loodussõbralikke pakendilahendusi – paberkotid, puuvillakotid ja rohkem.',
    keywords: 'Leatex, meist, Eesti pakendid',
  },
  contact: {
    title: 'Kontakt - Leatex kotid ja pakendid',
    description:
      'Võta meiega ühendust ja küsi pakkumist kvaliteetsetele kottidele ja pakenditele. Kiire vastus ja personaalne teenindus.',
    keywords: 'kontakt, pakkumine, Leatex',
  },
  portfolio: {
    title: 'Portfoolio',
    description: 'Vaata Leatexi teostatud töid – bränditud kotid ja pakendid erinevatele ettevõtetele.',
    keywords: 'portfoolio, näidised, bränditud kotid',
  },
  products: {
    title: 'Keskkonnasõbralikud kotid ja pakendid ettevõtetele',
    description:
      'Leatex pakub ökoloogilisi paberkotte, puuvillakotte ja pakendilahendusi äriklientidele. Trükk sinu logo ja sõnumiga.',
    keywords: 'tooted, kotid, pakendid, ettevõtetele',
  },
  'paper-bags': {
    title: 'Paberkotid logoga',
    description: 'Kvaliteetsed paberkotid logoga – kraft ja värvilised lahendused bränditud pakendamiseks.',
    keywords: 'paberkotid, kraft, logoga kott',
  },
  'cotton-bags': {
    title: 'Riidest kottide müük',
    description: 'Riidest kotid logoga alates väikestest kogustest. Vastupidavad ja loodussõbralikud puuvillakotid.',
    keywords: 'riidest kotid, puuvillakotid, tote',
  },
  'drawstring-bags': {
    title: 'Nööriga kotid',
    description: 'Mugavad nööriga kotid logoga – ideaalsed üritustele, spordiks ja kinkepakendiks.',
    keywords: 'nööriga kotid, drawstring, paelaga kotid',
  },
  shoebags: {
    title: 'Sussikotid',
    description: 'Puuvillased sussikotid lastele ja täiskasvanutele – nöörkinnitusega ja bränditavad.',
    keywords: 'sussikotid, kingakotid, lastele',
  },
  'shoe-bags': {
    title: 'Sussikotid',
    description: 'Puuvillased sussikotid lastele ja täiskasvanutele – nöörkinnitusega ja bränditavad.',
    keywords: 'sussikotid, kingakotid, lastele',
  },
}

const pageUrlMap: Record<string, string> = {
  home: '',
  about: 'meist',
  contact: 'kontakt',
  portfolio: 'portfoolio',
  products: 'tooted',
  'paper-bags': 'paberkotid',
  'cotton-bags': 'riidest-kotid',
  'drawstring-bags': 'nooriga-kotid',
  shoebags: 'sussikotid',
  'shoe-bags': 'sussikotid',
}

function fallbackFor(pageSlug: string): SEOMetadata {
  return (
    PAGE_FALLBACKS[pageSlug] || {
      title: 'Kvaliteetsed kotid ja pakendid',
      description:
        'Kvaliteetsed puuvillakotid, paberkotid, paelaga kotid ja pakendid kohandatud trükiga. Küsi pakkumist juba täna!',
      keywords: 'kotid, pakendid, puuvillakotid, paberkotid, nööriga kotid, sussikotid, trükk',
    }
  )
}

function sanitizeTitle(title: string | undefined, pageSlug: string): string {
  const fallback = fallbackFor(pageSlug).title || 'Leatex'
  if (!title) return fallback

  let clean = title
    .replace(/Pakendidd/g, 'Pakendid')
    .replace(/\s*\|\s*Leatex\s*$/i, '')
    .replace(/\s*-\s*Leatex\s*$/i, '')
    .trim()

  // CMS cleanup for redundant / awkward titles
  if (pageSlug === 'contact') {
    clean = clean.replace(/\s*-\s*Leatex\s+Kotid\s+ja\s+Pakendid/i, '').trim() || 'Kontakt'
    if (clean.length < 30) {
      clean = 'Kontakt – küsi pakkumist kottidele'
    }
  }
  if (pageSlug === 'portfolio') {
    clean = clean
      .replace(/Leatex\s+Portfoolio\s*-\s*Leatex\s+Tööde\s+Näited/i, 'Portfoolio – valminud tööd')
      .replace(/Leatex\s+/gi, '')
      .trim() || 'Portfoolio'
  }
  if (pageSlug === 'about') {
    clean = clean.replace(/^Leatex\s*[–-]\s*/i, '').trim() || fallback
  }

  // Enrich thin category titles for SERP length (~50–60 with brand)
  const enrich: Record<string, string> = {
    'cotton-bags': 'Riidest kotid logoga – müük ja trükk',
    'paper-bags': 'Paberkotid logoga – trükk ja müük',
    'drawstring-bags': 'Nööriga kotid logoga – trükitavad kotid',
  }
  if (enrich[pageSlug] && clean.length < 36) {
    clean = enrich[pageSlug]
  }

  return clean || fallback
}

function brandedTitle(title: string): Metadata['title'] {
  const clean = title.replace(/\s*\|\s*Leatex\s*$/i, '').replace(/\s*-\s*Leatex\s*$/i, '').trim()
  return { absolute: `${clean} | Leatex` }
}

function clipDescription(text: string, max = 155): string {
  const value = text.replace(/\s+/g, ' ').trim()
  if (value.length <= max) return value
  const clipped = value.slice(0, max - 1)
  const lastSpace = clipped.lastIndexOf(' ')
  return `${(lastSpace > 80 ? clipped.slice(0, lastSpace) : clipped).trim()}…`
}

function absoluteUrl(path = ''): string {
  if (!path) return SITE_URL
  if (path.startsWith('http')) return path
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`
}

function processImageUrl(url?: string | null): string {
  if (!url) return DEFAULT_OG_IMAGE
  if (url.startsWith('products/')) {
    return `https://ixotpxliaerkzjznyipi.supabase.co/storage/v1/object/public/products/${url.replace('products/', '')}`
  }
  if (url.includes('supabase.co') && !url.startsWith('https://')) {
    return `https://ixotpxliaerkzjznyipi.supabase.co/storage/v1/object/public/${url.split('/').slice(1).join('/')}`
  }
  if (url.startsWith('/')) return absoluteUrl(url)
  return url
}

const indexRobots: Metadata['robots'] = {
  index: true,
  follow: true,
  googleBot: {
    index: true,
    follow: true,
    'max-video-preview': -1,
    'max-image-preview': 'large',
    'max-snippet': -1,
  },
}

function buildSocialImages(url: string, alt: string) {
  return [{ url, width: 1200, height: 630, alt }]
}

export async function getPageSEO(pageSlug: string): Promise<SEOMetadata> {
  const fallback = fallbackFor(pageSlug)
  try {
    const timeoutPromise = new Promise((_, reject) => {
      setTimeout(() => reject(new Error('Database timeout')), 5000)
    })

    const specificQueryPromise = supabase
      .from('seo_metadata')
      .select('title, description, keywords')
      .eq('page', pageSlug)
      .single()

    const { data, error } = (await Promise.race([specificQueryPromise, timeoutPromise])) as {
      data: SEOMetadata | null
      error: unknown
    }

    if (error || !data) return fallback

    return {
      title: sanitizeTitle(data.title, pageSlug),
      description: data.description || fallback.description,
      keywords: data.keywords || fallback.keywords,
    }
  } catch {
    return fallback
  }
}

export async function getProductSEO(slug: string): Promise<ProductSEOData | null> {
  try {
    const timeoutPromise = new Promise((_, reject) => {
      setTimeout(() => reject(new Error('Database timeout')), 5000)
    })

    const fetchPromise = supabase
      .from('products')
      .select('seo_title, seo_description, seo_keywords, name, description, image_url, slug')
      .eq('slug', slug)
      .single()

    const { data, error } = (await Promise.race([fetchPromise, timeoutPromise])) as {
      data: ProductSEOData | null
      error: unknown
    }

    if (error) return null
    return data
  } catch {
    return null
  }
}

export async function generatePageMetadata(pageSlug: string): Promise<Metadata> {
  const urlPath = pageUrlMap[pageSlug] ?? pageSlug
  const canonicalUrl = urlPath ? `${SITE_URL}/${urlPath}` : SITE_URL
  const fallback = fallbackFor(pageSlug)

  try {
    const seoData = await getPageSEO(pageSlug)
    const finalTitle = sanitizeTitle(seoData.title, pageSlug) || fallback.title || 'Leatex'
    const finalDescription = clipDescription(
      seoData.description || fallback.description || ''
    )
    const finalKeywords = seoData.keywords || fallback.keywords

    return {
      title: brandedTitle(finalTitle),
      description: finalDescription,
      keywords: finalKeywords,
      openGraph: {
        title: `${finalTitle} | Leatex`,
        description: finalDescription,
        type: 'website',
        url: canonicalUrl,
        siteName: 'Leatex',
        locale: 'et_EE',
        images: buildSocialImages(DEFAULT_OG_IMAGE, finalTitle),
      },
      twitter: {
        card: 'summary_large_image',
        site: '@leatexee',
        title: `${finalTitle} | Leatex`,
        description: finalDescription,
        images: [DEFAULT_OG_IMAGE],
      },
      robots: indexRobots,
      alternates: {
        canonical: canonicalUrl,
        languages: {
          et: canonicalUrl,
          'x-default': canonicalUrl,
        },
      },
    }
  } catch {
    const title = fallback.title || 'Leatex'
    const description = fallback.description || ''
    return {
      title: brandedTitle(title),
      description,
      keywords: fallback.keywords,
      openGraph: {
        title,
        description,
        type: 'website',
        url: canonicalUrl,
        siteName: 'Leatex',
        locale: 'et_EE',
        images: buildSocialImages(DEFAULT_OG_IMAGE, title),
      },
      twitter: {
        card: 'summary_large_image',
        site: '@leatexee',
        title,
        description,
        images: [DEFAULT_OG_IMAGE],
      },
      robots: indexRobots,
      alternates: {
        canonical: canonicalUrl,
        languages: {
          et: canonicalUrl,
          'x-default': canonicalUrl,
        },
      },
    }
  }
}

export async function generateProductMetadata(slug: string): Promise<Metadata> {
  const productUrl = `${SITE_URL}/tooted/${slug}`

  try {
    const productData = await getProductSEO(slug)

    if (!productData) {
      return {
        title: brandedTitle('Toodet ei leitud'),
        description: 'Kahjuks ei leidnud me otsitud toodet. Proovige vaadata teisi kvaliteetseid kotte ja pakendeid.',
        robots: { index: false, follow: true },
        openGraph: {
          title: 'Toodet ei leitud | Leatex',
          description: 'Kahjuks ei leidnud me otsitud toodet.',
          type: 'website',
          url: productUrl,
          siteName: 'Leatex',
          locale: 'et_EE',
          images: buildSocialImages(DEFAULT_OG_IMAGE, 'Leatex'),
        },
        twitter: {
          card: 'summary_large_image',
          title: 'Toodet ei leitud | Leatex',
          description: 'Kahjuks ei leidnud me otsitud toodet.',
          images: [DEFAULT_OG_IMAGE],
        },
      }
    }

    let finalTitle = (productData.seo_title || productData.name || 'Kvaliteetne toode')
      .replace(/\s*\|\s*Leatex\s*$/i, '')
      .replace(/\s*-\s*Leatex\s*$/i, '')
      .trim()
    if (finalTitle.length < 30) {
      finalTitle = `${finalTitle} – trükiga kotid`
    }
    const finalDescription = clipDescription(
      productData.seo_description ||
        productData.description ||
        'Kvaliteetsed kotid ja pakendid kohandatud trükiga.'
    )
    const finalKeywords = productData.seo_keywords || 'kotid, pakendid, trükk, Leatex'
    // Prefer route-level opengraph-image.tsx so social crawlers get the branded product card
    const ogImage = `${SITE_URL}/tooted/${slug}/opengraph-image`

    return {
      title: brandedTitle(finalTitle),
      description: finalDescription,
      keywords: finalKeywords,
      openGraph: {
        title: `${finalTitle} | Leatex`,
        description: finalDescription,
        type: 'website',
        url: productUrl,
        siteName: 'Leatex',
        locale: 'et_EE',
        images: buildSocialImages(ogImage, finalTitle),
      },
      twitter: {
        card: 'summary_large_image',
        site: '@leatexee',
        title: `${finalTitle} | Leatex`,
        description: finalDescription,
        images: [ogImage],
      },
      robots: indexRobots,
      alternates: {
        canonical: productUrl,
        languages: {
          et: productUrl,
          'x-default': productUrl,
        },
      },
    }
  } catch {
    return {
      title: brandedTitle('Kvaliteetsed kotid ja pakendid'),
      description:
        'Kvaliteetsed puuvillakotid, paberkotid, paelaga kotid ja pakendid kohandatud trükiga.',
      openGraph: {
        title: 'Kvaliteetsed kotid ja pakendid | Leatex',
        description: 'Kvaliteetsed kotid ja pakendid kohandatud trükiga.',
        type: 'website',
        url: productUrl,
        siteName: 'Leatex',
        locale: 'et_EE',
        images: buildSocialImages(DEFAULT_OG_IMAGE, 'Leatex'),
      },
      twitter: {
        card: 'summary_large_image',
        title: 'Kvaliteetsed kotid ja pakendid | Leatex',
        description: 'Kvaliteetsed kotid ja pakendid kohandatud trükiga.',
        images: [DEFAULT_OG_IMAGE],
      },
      robots: indexRobots,
      alternates: {
        canonical: productUrl,
        languages: {
          et: productUrl,
          'x-default': productUrl,
        },
      },
    }
  }
}

export function legalPageMetadata(path: string, title: string, description: string): Metadata {
  const canonicalUrl = `${SITE_URL}/${path}`
  const fullDescription = clipDescription(description, 160)
  return {
    title: brandedTitle(title),
    description: fullDescription,
    openGraph: {
      title,
      description,
      type: 'website',
      url: canonicalUrl,
      siteName: 'Leatex',
      locale: 'et_EE',
      images: buildSocialImages(DEFAULT_OG_IMAGE, title),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [DEFAULT_OG_IMAGE],
    },
    robots: indexRobots,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        et: canonicalUrl,
        'x-default': canonicalUrl,
      },
    },
  }
}
