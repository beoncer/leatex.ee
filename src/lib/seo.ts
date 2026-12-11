import { createClient } from '@supabase/supabase-js'
import { Metadata } from 'next'
import { DEFAULT_OG_IMAGE, SITE_URL } from '@/lib/site'
import {
  getContentLocale,
  getHreflangLang,
  getMarket,
  getOgLocale,
  hrefPath,
  isLocalizedMarket,
  localizeProduct,
  marketPick,
} from '@/lib/market'
import fiSeo from '@/lib/market/data/fi-seo.json'
import seSeo from '@/lib/market/data/se-seo.json'
import dkSeo from '@/lib/market/data/dk-seo.json'
import deSeo from '@/lib/market/data/de-seo.json'
import frSeo from '@/lib/market/data/fr-seo.json'
import atSeo from '@/lib/market/data/at-seo.json'
import nlSeo from '@/lib/market/data/nl-seo.json'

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

const FI_DB_KEY_ALIASES: Record<string, string[]> = {
  about: ['about', 'About us'],
  'shoe-bags': ['shoebags', 'shoe-bags'],
  shoebags: ['shoebags', 'shoe-bags'],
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

function marketSeoPack() {
  const m = getMarket()
  if (m === 'fi') return fiSeo as { db?: Record<string, SEOMetadata>; fallbacks?: Record<string, SEOMetadata> }
  if (m === 'se') return seSeo as { db?: Record<string, SEOMetadata>; fallbacks?: Record<string, SEOMetadata> }
  if (m === 'dk') return dkSeo as { db?: Record<string, SEOMetadata>; fallbacks?: Record<string, SEOMetadata> }
  if (m === 'de') return deSeo as { db?: Record<string, SEOMetadata>; fallbacks?: Record<string, SEOMetadata> }
  if (m === 'fr') return frSeo as { db?: Record<string, SEOMetadata>; fallbacks?: Record<string, SEOMetadata> }
  if (m === 'at') return atSeo as { db?: Record<string, SEOMetadata>; fallbacks?: Record<string, SEOMetadata> }
  if (m === 'nl') return nlSeo as { db?: Record<string, SEOMetadata>; fallbacks?: Record<string, SEOMetadata> }
  return null
}

function marketSeoEntry(pageSlug: string): SEOMetadata | undefined {
  const pack = marketSeoPack()
  if (!pack) return undefined
  const aliases = FI_DB_KEY_ALIASES[pageSlug] || [pageSlug]
  for (const key of aliases) {
    if (pack.db?.[key]?.title) return pack.db[key]
  }
  for (const key of aliases) {
    if (pack.fallbacks?.[key]?.title) return pack.fallbacks[key]
  }
  if (pack.fallbacks?.[pageSlug]) return pack.fallbacks[pageSlug]
  return undefined
}

function fallbackFor(pageSlug: string): SEOMetadata {
  if (isLocalizedMarket()) {
    const localized = marketSeoEntry(pageSlug)
    if (localized) return localized
    const m = getMarket()
    if (m === 'se') {
      return {
        title: 'Kvalitetspåsar och förpackningar',
        description:
          'Kvalitetspåsar i bomull och papper med tryck. Begär offert idag!',
        keywords: 'papperspåsar, tygpåsar, bomullspåsar, påsar med logo, tryckta påsar, Leatex',
      }
    }
    if (m === 'dk') {
      return {
        title: 'Kvalitetsposer og emballage',
        description: 'Kvalitetsposer i bomuld og papir med tryk. Bed om tilbud i dag!',
        keywords: 'papirsposer, stofposer, bomuldsposer, poser med logo, trykte poser, Leatex',
      }
    }
    if (m === 'de') {
      return {
        title: 'Qualitätstaschen und Verpackungen',
        description: 'Qualitätstaschen aus Baumwolle und Papier mit Druck. Angebot jetzt anfordern!',
        keywords: 'papiertaschen, stofftaschen, baumwolltaschen, taschen mit logo, bedruckte taschen, Leatex',
      }
    }
    return {
      title: 'Laadukkaat kassit ja pakkaukset',
      description:
        'Laadukkaat puuvillakassit, paperikassit, nyöripussit ja pakkaukset räätälöidyllä painatuksella. Pyydä tarjous jo tänään!',
      keywords: 'kassit, pakkaukset, puuvillakassit, paperikassit, nyöripussit, jumppapussit, painatus',
    }
  }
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

  if (isLocalizedMarket()) {
    // Prefer market pack titles when CMS still returns Estonian copy
    const localized = marketSeoEntry(pageSlug)
    if (localized?.title) {
      const looksEstonian =
        /kontakt|küsi|pakkumist|riidest|paberkotid|sussikotid|nööriga|meist|portfoolio|tooted|müük|trükk/i.test(
          clean
        )
      if (looksEstonian || clean.length < 20) {
        return localized.title.replace(/\s*\|\s*Leatex\s*$/i, '').trim()
      }
    }
    return clean || fallback
  }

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
  if (isLocalizedMarket()) {
    // Localized storefront: prefer translated pack over Estonian CMS SEO rows
    return {
      title: sanitizeTitle(fallback.title, pageSlug),
      description: fallback.description,
      keywords: fallback.keywords,
    }
  }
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
    return localizeProduct(data as unknown as Record<string, unknown>) as unknown as ProductSEOData | null
  } catch {
    return null
  }
}

function pageCanonical(pageSlug: string): string {
  const etPath = pageUrlMap[pageSlug]
  if (!etPath) return SITE_URL
  const path = hrefPath(`/${etPath}`)
  return `${SITE_URL}${path}`
}

function ogLocale() {
  return getOgLocale()
}

export async function generatePageMetadata(pageSlug: string): Promise<Metadata> {
  const canonicalUrl = pageCanonical(pageSlug)
  const fallback = fallbackFor(pageSlug)
  const langKey = getHreflangLang()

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
        locale: ogLocale(),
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
          [langKey]: canonicalUrl,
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
        locale: ogLocale(),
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
          [langKey]: canonicalUrl,
          'x-default': canonicalUrl,
        },
      },
    }
  }
}

export async function generateProductMetadata(slug: string): Promise<Metadata> {
  const productUrl = `${SITE_URL}${hrefPath(`/tooted/${slug}`)}`
  const locale = getHreflangLang()
  const notFoundTitle = marketPick(
    'Toodet ei leitud',
    'Tuotetta ei löytynyt',
    'Produkten hittades inte',
    'Produktet blev ikke fundet',
    'Produkt nicht gefunden',
    'Produit introuvable',
    'Produkt nicht gefunden',
    'Product niet gevonden'
  )
  const notFoundDesc = marketPick(
    'Kahjuks ei leidnud me otsitud toodet. Proovige vaadata teisi kvaliteetseid kotte ja pakendeid.',
    'Valitettavasti etsimääsi tuotetta ei löytynyt. Tutustu muihin laadukkaisiin kasseihin ja pakkauksiin.',
    'Tyvärr hittade vi inte produkten du sökte. Se våra andra kvalitetspåsar och förpackningar.',
    'Vi fandt desværre ikke det søgte produkt. Se vores andre kvalitetsposer og emballage.',
    'Leider konnten wir das gesuchte Produkt nicht finden. Entdecken Sie unsere anderen Qualitätstaschen und Verpackungen.',
    'Malheureusement, nous n’avons pas trouvé le produit recherché. Découvrez nos autres sacs et emballages de qualité.',
    'Leider konnten wir das gesuchte Produkt nicht finden. Entdecken Sie unsere anderen Qualitätstaschen und Verpackungen.',
    'Helaas konden wij het gezochte product niet vinden. Bekijk onze andere kwaliteitstassen en verpakkingen.'
  )
  const notFoundShort = marketPick(
    'Kahjuks ei leidnud me otsitud toodet.',
    'Valitettavasti etsimääsi tuotetta ei löytynyt.',
    'Tyvärr hittade vi inte produkten du sökte.',
    'Vi fandt desværre ikke det søgte produkt.',
    'Leider konnten wir das gesuchte Produkt nicht finden.',
    'Malheureusement, nous n’avons pas trouvé le produit recherché.',
    'Leider konnten wir das gesuchte Produkt nicht finden.',
    'Helaas konden wij het gezochte product niet vinden.'
  )

  try {
    const productData = await getProductSEO(slug)

    if (!productData) {
      return {
        title: brandedTitle(notFoundTitle),
        description: notFoundDesc,
        robots: { index: false, follow: true },
        openGraph: {
          title: `${notFoundTitle} | Leatex`,
          description: notFoundShort,
          type: 'website',
          url: productUrl,
          siteName: 'Leatex',
          locale: ogLocale(),
          images: buildSocialImages(DEFAULT_OG_IMAGE, 'Leatex'),
        },
        twitter: {
          card: 'summary_large_image',
          title: `${notFoundTitle} | Leatex`,
          description: notFoundShort,
          images: [DEFAULT_OG_IMAGE],
        },
      }
    }

    let finalTitle = (
      productData.seo_title ||
      productData.name ||
      marketPick(
        'Kvaliteetne toode',
        'Laadukas tuote',
        'Kvalitetsprodukt',
        'Kvalitetsprodukt',
        'Qualitätsprodukt',
        'Produit de qualité',
        'Qualitätsprodukt',
        'Kwaliteitsproduct'
      )
    )
      .replace(/\s*\|\s*Leatex\s*$/i, '')
      .replace(/\s*-\s*Leatex\s*$/i, '')
      .trim()
    if (finalTitle.length < 30) {
      finalTitle = `${finalTitle}${marketPick(
        ' – trükiga kotid',
        ' – painetut kassit',
        ' – tryckta påsar',
        ' – poser med tryk',
        ' – bedruckte Taschen',
        ' – sacs imprimés',
        ' – bedruckte Taschen',
        ' – bedrukte tassen'
      )}`
    }
    const finalDescription = clipDescription(
      productData.seo_description ||
        productData.description ||
        marketPick(
          'Kvaliteetsed kotid ja pakendid kohandatud trükiga.',
          'Laadukkaat kassit ja pakkaukset räätälöidyllä painatuksella.',
          'Kvalitetspåsar och förpackningar med anpassat tryck.',
          'Kvalitetsposer og emballage med tilpasset tryk.',
          'Qualitätstaschen und Verpackungen mit individuellem Druck.',
          'Sacs et emballages de qualité avec impression personnalisée.',
          'Qualitätstaschen und Verpackungen mit individuellem Druck.',
          'Kwaliteitstassen en verpakkingen met bedrukking op maat.'
        )
    )
    const finalKeywords =
      productData.seo_keywords ||
      marketPick(
        'kotid, pakendid, trükk, Leatex',
        'kassit, pakkaukset, painatus, Leatex',
        'påsar, förpackningar, tryck, Leatex',
        'poser, emballage, tryk, Leatex',
        'Taschen, Verpackungen, Druck, Leatex',
        'sacs, emballages, impression, Leatex',
        'Taschen, Verpackungen, Druck, Leatex',
        'tassen, verpakkingen, druk, Leatex'
      )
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
        locale: ogLocale(),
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
          [locale]: productUrl,
          'x-default': productUrl,
        },
      },
    }
  } catch {
    const title = marketPick(
      'Kvaliteetsed kotid ja pakendid',
      'Laadukkaat kassit ja pakkaukset',
      'Kvalitetspåsar och förpackningar',
      'Kvalitetsposer og emballage',
      'Qualitätstaschen und Verpackungen',
      'Sacs et emballages de qualité',
      'Qualitätstaschen und Verpackungen',
      'Kwaliteitstassen en verpakkingen'
    )
    const description = marketPick(
      'Kvaliteetsed puuvillakotid, paberkotid, paelaga kotid ja pakendid kohandatud trükiga.',
      'Laadukkaat puuvillakassit, paperikassit, nyöripussit ja pakkaukset räätälöidyllä painatuksella.',
      'Kvalitetspåsar i bomull och papper med anpassat tryck.',
      'Kvalitetsposer i bomuld og papir med tilpasset tryk.',
      'Qualitätstaschen aus Baumwolle und Papier mit individuellem Druck.',
      'Sacs en coton, sacs en papier, sacs à cordon et emballages avec impression personnalisée.',
      'Qualitätstaschen aus Baumwolle und Papier mit individuellem Druck.',
      'Kwaliteitsvolle katoenen tassen, papieren tassen, trekkoordtassen en verpakkingen met bedrukking op maat.'
    )
    return {
      title: brandedTitle(title),
      description,
      openGraph: {
        title: `${title} | Leatex`,
        description,
        type: 'website',
        url: productUrl,
        siteName: 'Leatex',
        locale: ogLocale(),
        images: buildSocialImages(DEFAULT_OG_IMAGE, 'Leatex'),
      },
      twitter: {
        card: 'summary_large_image',
        title: `${title} | Leatex`,
        description,
        images: [DEFAULT_OG_IMAGE],
      },
      robots: indexRobots,
      alternates: {
        canonical: productUrl,
        languages: {
          [locale]: productUrl,
          'x-default': productUrl,
        },
      },
    }
  }
}

export function legalPageMetadata(path: string, title: string, description: string): Metadata {
  const canonicalUrl = `${SITE_URL}${hrefPath(`/${path}`)}`
  const fullDescription = clipDescription(description, 160)
  const langKey = getHreflangLang()
  return {
    title: brandedTitle(title),
    description: fullDescription,
    openGraph: {
      title,
      description,
      type: 'website',
      url: canonicalUrl,
      siteName: 'Leatex',
      locale: ogLocale(),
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
        [langKey]: canonicalUrl,
        'x-default': canonicalUrl,
      },
    },
  }
}
