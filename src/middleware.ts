import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

/**
 * Finnish storefront middleware (NEXT_PUBLIC_MARKET=fi only):
 * 1) Strip trailing slash (301)
 * 2) 301 Estonian public URLs → Finnish canonicals
 * 3) Rewrite Finnish URLs → existing ET App Router pages internally
 *
 * Same pattern as LEIPro GB: same-domain permanent redirects, not cross-domain.
 */
export function middleware(request: NextRequest) {
  const market = (process.env.NEXT_PUBLIC_MARKET || 'et').toLowerCase()
  if (market !== 'fi') return NextResponse.next()

  const { pathname } = request.nextUrl

  // Canonical: no trailing slash (except `/`)
  if (pathname.length > 1 && pathname.endsWith('/')) {
    const url = request.nextUrl.clone()
    url.pathname = pathname.replace(/\/+$/, '') || '/'
    return NextResponse.redirect(url, 301)
  }

  const canonicalFi = redirectEtPathToFi(pathname)
  if (canonicalFi && canonicalFi !== pathname) {
    const url = request.nextUrl.clone()
    url.pathname = canonicalFi
    return NextResponse.redirect(url, 301)
  }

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

/** Estonian public path → Finnish canonical (for 301). */
function redirectEtPathToFi(pathname: string): string | null {
  const pagesEtToFi: Record<string, string> = {
    '/tooted': '/tuotteet',
    '/riidest-kotid': '/kangaskassit',
    '/paberkotid': '/paperikassit',
    '/nooriga-kotid': '/nyoripussit',
    '/sussikotid': '/jumppapussit',
    '/teadmistebaas': '/tietopankki',
    '/portfoolio': '/referenssit',
    '/meist': '/meista',
    '/kontakt': '/yhteystiedot',
    '/privaatsus': '/tietosuoja',
    '/ostutingimused': '/myyntiehdot',
  }

  const productsEtToFi: Record<string, string> = {
    'eritellimusel-paberkotid': 'paperikassit-tilaustyona',
    'keskmised-jutekotid': 'keskikokoiset-nyoripussit',
    'velvet-kotid': 'samettipussit',
    'laiad-kandekotidd': 'leveat-kangaskassit',
    'naturaalsed-puuvillased-kotid': 'luonnonvalkoiset-puuvillakassit',
    'luhikeste-sangadega-kotid': 'lyhytkahvaiset-kangaskassit',
    'noorsangaga-paberkotid': 'paperikassit-nyorikahvoilla',
    'taaskasutatud-riidest-kotid': 'kierratyspolyesteri-ostoskassit',
    'paberkotid-urituseks': 'paperikassit-tapahtumiin',
    'reklaam-paberkotid': 'pastellivariset-paperikassit',
    'premium-paberkotid-noorsangadega': 'premium-paperikassit',
    'promokotid-paberist': 'mainoskassit-paperista',
    'pruunid-paberkotid': 'ruskeat-paperikassit',
    'puuvillased-kotidd': 'puuvillakassit-180g',
    'puuvillased-seljakotid': 'puuvillaiset-jumppapussit',
    'soodsad-paberkotid': 'edulliset-paperikassit',
    'sussikotid-kooli-lasteaeda': 'jumppapussit-kouluun-ja-paivakotiin',
    'suured-puuvillased-kotid': 'isot-puuvillakassit',
    'suured-nooriga-kotid': 'isot-nyoripussit',
    'suured-riidest-kandekotid': 'isot-kangaskassit',
    'sametkotid-logoga-esemetele': 'isot-samettipussit',
    'suured-riidekotid': 'isot-twill-kangaskassit',
    'suured-kangast-kotid': 'isot-ekokassit',
    'umbertoodeldud-riidest-kotid': 'isot-kierratysmateriaalikassit',
    'logoga-paberkotid': 'kraftpaperikassit-logolla',
    'riidest-kotid-220g': 'tukevat-kangaskassit-220g',
    'tugevad-puuvillased-sussikotid': 'tukevat-jumppapussit',
    'paberkotide-muuk': 'valkoiset-paperikassit-110g',
    'puuvillasest-riidest-kotid': 'twill-kangaskassit',
    'valged-paberkotid': 'valkoiset-paperikassit',
    'kraft-paberkotid-muuk': 'pienet-kraftpaperikassit',
    'vaiksed-kotid-nooriga': 'pienet-nyoripussit',
    'logoga-sametkotid-kingutestele': 'pienet-samettipussit',
    'varvilised-kraft-paberkotid-logoga': 'variliset-kraftpaperikassit',
    'riidest-kotide-muuk': 'variliset-ostoskassit',
    'varvilised-paberkotid-uritustele': 'variliset-paperikassit',
    'varviliste-sangadega-puuvillased-kotid': 'kangaskassit-varillisilla-kahvoilla',
    'umbertoodeldud-plastikust-kotid': 'kierratysmuovikassit',
  }

  const kbEtToFi: Record<string, string> = {
    'puuvill-ja-canvas': 'puuvilla-ja-canvas',
    'puuvillakoti-grammkaal': 'puuvillakassin-neliopaino',
    'puuvillakoti-hooldus': 'puuvillakassin-hoito',
    'puuvillakoti-valimine': 'puuvillakassin-valinta',
    'puuvillakotid-reklaamkingitusena': 'puuvillakassit-mainoslahjana',
    'paberkoti-moodud': 'paperikassin-koot',
    'paberkoti-sangad': 'paperikassin-kahvat',
    'paberkoti-valimine': 'paperikassin-valinta',
    'paberkotid-kaupluses': 'paperikassit-myymalassa',
    'pruun-voi-valge-paberkott': 'ruskea-vai-valkoinen-paperikassi',
    'logo-suurus-ja-asukoht': 'logon-koko-ja-sijainti',
    'logo-trykiks': 'logon-valmistelu-painatukseen',
    'logoga-kottide-hind': 'logokassien-hinta',
    'logoga-kottide-tellimine': 'logokassien-tilaaminen',
    'siiditrykk-voi-digitrykk': 'silkkipaino-vai-digipainatus',
    'arikingituste-kotid': 'liikelahjakassit',
    'kaupluse-pakendi-valimine': 'myymalapakkauksen-valinta',
    'logoga-kotid-turunduses': 'logokassit-markkinoinnissa',
    messikotid: 'messukassit',
    'nooriga-kottide-juhend': 'nyoripussit-opas',
    'riidest-kingikotid': 'kankaiset-lahjapussit',
    'logoga-sussikotid': 'jumppapussit-logolla',
    'sussikott-voi-puuvillakott': 'jumppapussi-vai-kangaskassi',
    'kottide-keskkonnamoju': 'kassien-ymparistovaikutus',
    'puuvillakoti-keskkonnamoju': 'puuvillakassin-ymparistovaikutus',
  }

  const blogEtToFi: Record<string, string> = {
    'paberkotid-klassikaline-jatkusuutlik-pakendilahendus':
      'paperikassit-klassinen-ja-kestava-pakkausratkaisu',
    'riidest-kotid-keskkonnasõbralik-valik': 'kangaskassit-ymparistoystavallinen-valinta',
  }

  // Longest / nested prefixes first (products, KB, blog)
  const productMatch = pathname.match(/^\/tooted\/([^/]+)$/)
  if (productMatch) {
    return `/tuotteet/${productsEtToFi[productMatch[1]] || productMatch[1]}`
  }

  const kbMatch = pathname.match(/^\/teadmistebaas\/([^/]+)$/)
  if (kbMatch) {
    return `/tietopankki/${kbEtToFi[kbMatch[1]] || kbMatch[1]}`
  }

  const blogMatch = pathname.match(/^\/blogi\/([^/]+)$/)
  if (blogMatch && blogEtToFi[blogMatch[1]]) {
    return `/blogi/${blogEtToFi[blogMatch[1]]}`
  }

  return pagesEtToFi[pathname] || null
}

function rewriteFiPathToEt(pathname: string): string | null {
  // Keep in sync with src/lib/market/data/fi-routes.json (Edge-safe, no JSON imports).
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

  const productMatch = pathname.match(/^\/tuotteet\/([^/]+)$/)
  if (productMatch) {
    return `/tooted/${products[productMatch[1]] || productMatch[1]}`
  }

  const kbMatch = pathname.match(/^\/tietopankki\/([^/]+)$/)
  if (kbMatch) {
    // FI KB articles are keyed by Finnish slug when MARKET=fi
    return `/teadmistebaas/${kbMatch[1]}`
  }

  const blogMatch = pathname.match(/^\/blogi\/([^/]+)$/)
  if (blogMatch) {
    return `/blogi/${blog[blogMatch[1]] || blogMatch[1]}`
  }

  if (pages[pathname]) return pages[pathname]
  return null
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)',
  ],
}
