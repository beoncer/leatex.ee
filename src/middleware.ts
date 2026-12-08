import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

type Market = 'et' | 'fi' | 'se'

/**
 * Localized storefront middleware (NEXT_PUBLIC_MARKET=fi|se):
 * 1) Strip trailing slash (301)
 * 2) 301 Estonian public URLs → market canonicals
 * 3) Rewrite market URLs → existing ET App Router pages
 *
 * Same pattern as LEIPro: same-domain permanent redirects, not cross-domain.
 */
export function middleware(request: NextRequest) {
  const market = resolveMarket()
  if (market === 'et') return NextResponse.next()

  const { pathname } = request.nextUrl

  // Skip redirect/rewrite loops on internal rewrite passes.
  if (request.headers.get('x-leatex-market-rewrite') === '1') {
    return NextResponse.next()
  }

  if (pathname.length > 1 && pathname.endsWith('/')) {
    const url = new URL(request.url)
    url.pathname = pathname.replace(/\/+$/, '') || '/'
    return NextResponse.redirect(url, 301)
  }

  const maps = market === 'fi' ? FI_MAPS : SE_MAPS
  const canonical = redirectEtPathToLocal(pathname, maps)
  if (canonical && canonical !== pathname) {
    const redirectUrl = request.nextUrl.clone()
    redirectUrl.pathname = canonical
    return NextResponse.redirect(redirectUrl, 301)
  }

  const rewritten = rewriteLocalPathToEt(pathname, maps)
  const requestHeaders = new Headers(request.headers)
  requestHeaders.set('x-market-locale', market === 'fi' ? 'fi' : 'sv')

  if (!rewritten) {
    return NextResponse.next({
      request: { headers: requestHeaders },
    })
  }

  requestHeaders.set('x-leatex-market-rewrite', '1')
  // Build rewrite from request.url so host stays 127.0.0.1 (not localhost).
  const rewriteUrl = new URL(rewritten, request.url)
  rewriteUrl.search = request.nextUrl.search
  return NextResponse.rewrite(rewriteUrl, {
    request: { headers: requestHeaders },
  })
}

function resolveMarket(): Market {
  const raw = (process.env.NEXT_PUBLIC_MARKET || 'et').toLowerCase()
  if (raw === 'fi') return 'fi'
  if (raw === 'se' || raw === 'sv') return 'se'
  return 'et'
}

type PathMaps = {
  pagesEtToLocal: Record<string, string>
  productsEtToLocal: Record<string, string>
  kbEtToLocal: Record<string, string>
  blogEtToLocal: Record<string, string>
  productsHub: string
  kbHub: string
  blogHub: string
}

function redirectEtPathToLocal(pathname: string, maps: PathMaps): string | null {
  const productMatch = pathname.match(/^\/tooted\/([^/]+)$/)
  if (productMatch) {
    return `${maps.productsHub}/${maps.productsEtToLocal[productMatch[1]] || productMatch[1]}`
  }

  const kbMatch = pathname.match(/^\/teadmistebaas\/([^/]+)$/)
  if (kbMatch) {
    return `${maps.kbHub}/${maps.kbEtToLocal[kbMatch[1]] || kbMatch[1]}`
  }

  const blogMatch = pathname.match(/^\/blogi\/([^/]+)$/)
  if (blogMatch && maps.blogEtToLocal[blogMatch[1]]) {
    return `${maps.blogHub}/${maps.blogEtToLocal[blogMatch[1]]}`
  }

  return maps.pagesEtToLocal[pathname] || null
}

function rewriteLocalPathToEt(pathname: string, maps: PathMaps): string | null {
  const pagesLocalToEt = invert(maps.pagesEtToLocal)
  const productsLocalToEt = invert(maps.productsEtToLocal)
  const blogLocalToEt = invert(maps.blogEtToLocal)

  const productMatch = pathname.match(
    new RegExp(`^${escapeRe(maps.productsHub)}/([^/]+)$`)
  )
  if (productMatch) {
    return `/tooted/${productsLocalToEt[productMatch[1]] || productMatch[1]}`
  }

  const kbMatch = pathname.match(new RegExp(`^${escapeRe(maps.kbHub)}/([^/]+)$`))
  if (kbMatch) {
    return `/teadmistebaas/${kbMatch[1]}`
  }

  const blogMatch = pathname.match(new RegExp(`^${escapeRe(maps.blogHub)}/([^/]+)$`))
  if (blogMatch) {
    return `/blogi/${blogLocalToEt[blogMatch[1]] || blogMatch[1]}`
  }

  if (pagesLocalToEt[pathname]) return pagesLocalToEt[pathname]
  return null
}

function invert(map: Record<string, string>) {
  return Object.fromEntries(Object.entries(map).map(([k, v]) => [v, k]))
}

function escapeRe(s: string) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

/** Keep in sync with src/lib/market/data/fi-routes.json */
const FI_MAPS: PathMaps = {
  productsHub: '/tuotteet',
  kbHub: '/tietopankki',
  blogHub: '/blogi',
  pagesEtToLocal: {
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
  },
  productsEtToLocal: {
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
  },
  kbEtToLocal: {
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
  },
  blogEtToLocal: {
    'paberkotid-klassikaline-jatkusuutlik-pakendilahendus':
      'paperikassit-klassinen-ja-kestava-pakkausratkaisu',
    'riidest-kotid-keskkonnasõbralik-valik': 'kangaskassit-ymparistoystavallinen-valinta',
  },
}

/** Keep in sync with src/lib/market/data/se-routes.json */
const SE_MAPS: PathMaps = {
  productsHub: '/produkter',
  kbHub: '/kunskapsbank',
  blogHub: '/blogg',
  pagesEtToLocal: {
  "/tooted": "/produkter",
  "/riidest-kotid": "/tygpasar",
  "/paberkotid": "/papperspasar",
  "/nooriga-kotid": "/snorpasar",
  "/sussikotid": "/gympapasar",
  "/teadmistebaas": "/kunskapsbank",
  "/portfoolio": "/referenser",
  "/meist": "/om-oss",
  "/kontakt": "/kontakt",
  "/blogi": "/blogg",
  "/privaatsus": "/integritet",
  "/ostutingimused": "/kopvillkor",
  "/inquiry": "/inquiry"
},
  productsEtToLocal: {
  "eritellimusel-paberkotid": "papperspasar-pa-bestallning",
  "keskmised-jutekotid": "medelstora-snorpasar",
  "velvet-kotid": "sammetspasar",
  "laiad-kandekotidd": "breda-tygpasar",
  "naturaalsed-puuvillased-kotid": "naturvita-bomullspasar",
  "luhikeste-sangadega-kotid": "tygpasar-korta-handtag",
  "noorsangaga-paberkotid": "papperspasar-snorhandtag",
  "taaskasutatud-riidest-kotid": "shoppingpasar-atervunnen-polyester",
  "paberkotid-urituseks": "papperspasar-evenemang",
  "reklaam-paberkotid": "papperspasar-pastellfarger",
  "premium-paberkotid-noorsangadega": "premium-papperspasar",
  "promokotid-paberist": "reklampasar-papper",
  "pruunid-paberkotid": "bruna-papperspasar",
  "puuvillased-kotidd": "bomullspasar-180g",
  "puuvillased-seljakotid": "gympapasar-bomull",
  "soodsad-paberkotid": "billiga-papperspasar",
  "sussikotid-kooli-lasteaeda": "gympapasar-skola-forskola",
  "suured-puuvillased-kotid": "stora-bomullspasar",
  "suured-nooriga-kotid": "stora-snorpasar",
  "suured-riidest-kandekotid": "stora-tygpasar",
  "sametkotid-logoga-esemetele": "stora-sammetspasar",
  "suured-riidekotid": "stora-tygpasar-twill",
  "suured-kangast-kotid": "stora-miljopasar",
  "umbertoodeldud-riidest-kotid": "stora-pasar-atervunnet-material",
  "logoga-paberkotid": "kraftpapperspasar-med-logo",
  "riidest-kotid-220g": "kraftiga-tygpasar-220g",
  "tugevad-puuvillased-sussikotid": "kraftiga-gympapasar",
  "paberkotide-muuk": "vita-papperspasar-110g",
  "puuvillasest-riidest-kotid": "tygpasar-twill",
  "valged-paberkotid": "vita-papperspasar",
  "kraft-paberkotid-muuk": "sma-kraftpapperspasar",
  "vaiksed-kotid-nooriga": "sma-snorpasar",
  "logoga-sametkotid-kingutestele": "sma-sammetspasar",
  "varvilised-kraft-paberkotid-logoga": "fargade-kraftpapperspasar",
  "riidest-kotide-muuk": "fargade-shoppingpasar",
  "varvilised-paberkotid-uritustele": "fargade-papperspasar",
  "varviliste-sangadega-puuvillased-kotid": "tygpasar-fargade-handtag",
  "umbertoodeldud-plastikust-kotid": "pasar-atervunnen-plast"
},
  kbEtToLocal: {
  "puuvill-ja-canvas": "bomull-eller-canvas",
  "puuvillakoti-grammkaal": "tygpas-gramvikt",
  "puuvillakoti-hooldus": "tvatta-tygpas-med-tryck",
  "puuvillakoti-valimine": "valja-tygpas-med-tryck",
  "puuvillakotid-reklaamkingitusena": "tygpasar-som-profilprodukt",
  "paberkoti-moodud": "papperspasar-storlekar",
  "paberkoti-sangad": "papperspasar-handtag",
  "paberkoti-valimine": "valja-papperspas-med-tryck",
  "paberkotid-kaupluses": "papperspasar-i-butiken",
  "pruun-voi-valge-paberkott": "brun-eller-vit-papperspas",
  "logo-suurus-ja-asukoht": "logo-storlek-och-placering",
  "logo-trykiks": "forbereda-logo-for-tryck",
  "logoga-kottide-hind": "pris-pasar-med-tryck",
  "logoga-kottide-tellimine": "bestalla-pasar-med-tryck",
  "siiditrykk-voi-digitrykk": "screentryck-eller-digitaltryck",
  "arikingituste-kotid": "pasar-foretagsgavor",
  "kaupluse-pakendi-valimine": "butiksforpackning-med-logo",
  "logoga-kotid-turunduses": "pasar-med-logo-i-marknadsforing",
  "messikotid": "massapasar",
  "nooriga-kottide-juhend": "snorpasar-guide",
  "riidest-kingikotid": "presentpasar-i-tyg",
  "logoga-sussikotid": "gympapasar-med-tryck",
  "sussikott-voi-puuvillakott": "gympapas-eller-tygpas",
  "kottide-keskkonnamoju": "papperspas-tygpas-plastpas-miljo",
  "puuvillakoti-keskkonnamoju": "tygpasens-miljopaverkan"
},
  blogEtToLocal: {
  "paberkotid-klassikaline-jatkusuutlik-pakendilahendus": "papperspasar-klassisk-hallbar-forpackning",
  "riidest-kotid-keskkonnasõbralik-valik": "tygpasar-miljovanligt-val"
},
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)',
  ],
}
