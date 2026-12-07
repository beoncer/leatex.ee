import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

/**
 * Finnish local/storefront path rewriting.
 * Only active when NEXT_PUBLIC_MARKET=fi.
 * Keeps Finnish URLs in the browser while serving existing ET App Router pages.
 */
export function middleware(request: NextRequest) {
  const market = (process.env.NEXT_PUBLIC_MARKET || 'et').toLowerCase()
  if (market !== 'fi') return NextResponse.next()

  const { pathname } = request.nextUrl
  const rewritten = rewriteFiPathToEt(pathname)
  const requestHeaders = new Headers(request.headers)
  requestHeaders.set('x-market-locale', 'fi')

  if (!rewritten) {
    return NextResponse.next({
      request: { headers: requestHeaders },
    })
  }

  const url = request.nextUrl.clone()
  url.pathname = rewritten
  return NextResponse.rewrite(url, {
    request: { headers: requestHeaders },
  })
}

function rewriteFiPathToEt(pathname: string): string | null {
  // Keep this in sync with src/lib/market/config.ts (Edge-safe, no JSON imports).
  const pages: Record<string, string> = {
    '/tuotteet': '/tooted',
    '/kangaskassit': '/riidest-kotid',
    '/paperikassit': '/paberkotid',
    '/nyoripussit': '/nooriga-kotid',
    '/jumppapussit': '/sussikotid',
    '/tietopankki': '/teadmistebaas',
    '/referenssit': '/portfoolio',
    '/meista': '/meist',
    '/yhteystiedot': '/kontakt',
    '/tietosuoja': '/privaatsus',
    '/myyntiehdot': '/ostutingimused',
  }

  const products: Record<string, string> = {
    'paperikassit-tilaustyona': 'eritellimusel-paberkotid',
    'keskikokoiset-nyoripussit': 'keskmised-jutekotid',
    samettipussit: 'velvet-kotid',
    'leveat-kangaskassit': 'laiad-kandekotidd',
    'luonnonvalkoiset-puuvillakassit': 'naturaalsed-puuvillased-kotid',
    'lyhytkahvaiset-kangaskassit': 'luhikeste-sangadega-kotid',
    'paperikassit-nyorikahvoilla': 'noorsangaga-paberkotid',
    'kierratyspolyesteri-ostoskassit': 'taaskasutatud-riidest-kotid',
    'paperikassit-tapahtumiin': 'paberkotid-urituseks',
    'pastellivariset-paperikassit': 'reklaam-paberkotid',
    'premium-paperikassit': 'premium-paberkotid-noorsangadega',
    'mainoskassit-paperista': 'promokotid-paberist',
    'ruskeat-paperikassit': 'pruunid-paberkotid',
    'puuvillakassit-180g': 'puuvillased-kotidd',
    'puuvillaiset-jumppapussit': 'puuvillased-seljakotid',
    'edulliset-paperikassit': 'soodsad-paberkotid',
    'jumppapussit-kouluun-ja-paivakotiin': 'sussikotid-kooli-lasteaeda',
    'isot-puuvillakassit': 'suured-puuvillased-kotid',
    'isot-nyoripussit': 'suured-nooriga-kotid',
    'isot-kangaskassit': 'suured-riidest-kandekotid',
    'isot-samettipussit': 'sametkotid-logoga-esemetele',
    'isot-twill-kangaskassit': 'suured-riidekotid',
    'isot-ekokassit': 'suured-kangast-kotid',
    'isot-kierratysmateriaalikassit': 'umbertoodeldud-riidest-kotid',
    'kraftpaperikassit-logolla': 'logoga-paberkotid',
    'tukevat-kangaskassit-220g': 'riidest-kotid-220g',
    'tukevat-jumppapussit': 'tugevad-puuvillased-sussikotid',
    'valkoiset-paperikassit-110g': 'paberkotide-muuk',
    'twill-kangaskassit': 'puuvillasest-riidest-kotid',
    'valkoiset-paperikassit': 'valged-paberkotid',
    'pienet-kraftpaperikassit': 'kraft-paberkotid-muuk',
    'pienet-nyoripussit': 'vaiksed-kotid-nooriga',
    'pienet-samettipussit': 'logoga-sametkotid-kingutestele',
    'variliset-kraftpaperikassit': 'varvilised-kraft-paberkotid-logoga',
    'variliset-ostoskassit': 'riidest-kotide-muuk',
    'variliset-paperikassit': 'varvilised-paberkotid-uritustele',
    'kangaskassit-varillisilla-kahvoilla': 'varviliste-sangadega-puuvillased-kotid',
    kierratysmuovikassit: 'umbertoodeldud-plastikust-kotid',
  }

  const blog: Record<string, string> = {
    'paperikassit-klassinen-ja-kestava-pakkausratkaisu':
      'paberkotid-klassikaline-jatkusuutlik-pakendilahendus',
    'kangaskassit-ymparistoystavallinen-valinta': 'riidest-kotid-keskkonnasõbralik-valik',
  }

  const clean = pathname.replace(/\/$/, '') || '/'

  const productMatch = clean.match(/^\/tuotteet\/([^/]+)$/)
  if (productMatch) {
    return `/tooted/${products[productMatch[1]] || productMatch[1]}`
  }

  const kbMatch = clean.match(/^\/tietopankki\/([^/]+)$/)
  if (kbMatch) {
    // FI article files use Finnish slugs under locale=fi
    return `/teadmistebaas/${kbMatch[1]}`
  }

  const blogMatch = clean.match(/^\/blogi\/([^/]+)$/)
  if (blogMatch) {
    return `/blogi/${blog[blogMatch[1]] || blogMatch[1]}`
  }

  if (pages[clean]) return pages[clean]
  return null
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)',
  ],
}
