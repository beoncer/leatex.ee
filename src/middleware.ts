import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { aiDiscoveryLinkHeaderValues } from '@/lib/ai-crawlers'

type Market = 'et' | 'fi' | 'se' | 'dk' | 'de' | 'fr' | 'at' | 'nl'

/** Point AI agents at llms.txt + markdown mirrors (no UI impact). */
function stampAiDiscoveryLinks(
  response: NextResponse,
  publicPathname: string
): NextResponse {
  for (const value of aiDiscoveryLinkHeaderValues(publicPathname)) {
    response.headers.append('Link', value)
  }
  return response
}

function isAiDiscoveryPassthrough(pathname: string): boolean {
  if (pathname === '/llms.txt' || pathname === '/llms-full.txt') return true
  if (pathname === '/index.md' || pathname.endsWith('.md')) return true
  if (pathname === '/ai-markdown' || pathname.startsWith('/ai-markdown/')) return true
  return false
}

/**
 * Storefront middleware:
 * - All markets: stamp AI discovery Link headers (LEIPro-style)
 * - Localized markets (fi|se|dk|de|fr|at): trailing-slash 301, ET→local 301, local→ET rewrite
 *
 * Same pattern as LEIPro: same-domain permanent redirects, not cross-domain.
 */
function isRetiredBlogPath(pathname: string, blogHub?: string): boolean {
  if (pathname === '/blogi' || pathname.startsWith('/blogi/')) return true
  if (blogHub && blogHub !== '/blogi' && (pathname === blogHub || pathname.startsWith(`${blogHub}/`))) {
    return true
  }
  return false
}

export function middleware(request: NextRequest) {
  const market = resolveMarket()
  const { pathname } = request.nextUrl

  // Skip redirect/rewrite loops on internal rewrite passes.
  if (request.headers.get('x-leatex-market-rewrite') === '1') {
    return NextResponse.next()
  }

  // AI crawl surfaces: do not market-rewrite; still stamp describedby where useful.
  if (isAiDiscoveryPassthrough(pathname)) {
    const res = NextResponse.next()
    if (pathname === '/llms.txt' || pathname === '/llms-full.txt') {
      return res
    }
    // For HTML we stamp; for .md the route sets Link itself.
    return res
  }

  if (market === 'et') {
    if (isRetiredBlogPath(pathname)) {
      const url = request.nextUrl.clone()
      url.pathname = '/teadmistebaas'
      return NextResponse.redirect(url, 301)
    }
    return stampAiDiscoveryLinks(NextResponse.next(), pathname)
  }

  if (pathname.length > 1 && pathname.endsWith('/')) {
    const url = new URL(request.url)
    url.pathname = pathname.replace(/\/+$/, '') || '/'
    return NextResponse.redirect(url, 301)
  }

  const maps =
    market === 'fi'
      ? FI_MAPS
      : market === 'se'
        ? SE_MAPS
        : market === 'dk'
          ? DK_MAPS
          : market === 'de'
            ? DE_MAPS
            : market === 'fr'
              ? FR_MAPS
              : market === 'at'
                ? AT_MAPS
                : NL_MAPS

  // Blog retired — send old blog URLs to the knowledge base.
  if (isRetiredBlogPath(pathname, maps.blogHub)) {
    const url = request.nextUrl.clone()
    url.pathname = maps.kbHub
    return NextResponse.redirect(url, 301)
  }

  const canonical = redirectEtPathToLocal(pathname, maps)
  if (canonical && canonical !== pathname) {
    const redirectUrl = request.nextUrl.clone()
    redirectUrl.pathname = canonical
    return NextResponse.redirect(redirectUrl, 301)
  }

  const rewritten = rewriteLocalPathToEt(pathname, maps)
  const requestHeaders = new Headers(request.headers)
  requestHeaders.set(
    'x-market-locale',
    market === 'fi'
      ? 'fi'
      : market === 'se'
        ? 'sv'
        : market === 'dk'
          ? 'da'
          : market === 'de'
            ? 'de'
            : market === 'fr'
              ? 'fr'
              : market === 'at'
                ? 'at'
                : 'nl'
  )

  if (!rewritten) {
    return stampAiDiscoveryLinks(
      NextResponse.next({
        request: { headers: requestHeaders },
      }),
      pathname
    )
  }

  requestHeaders.set('x-leatex-market-rewrite', '1')
  // Build rewrite from request.url so host stays 127.0.0.1 (not localhost).
  const rewriteUrl = new URL(rewritten, request.url)
  rewriteUrl.search = request.nextUrl.search
  return stampAiDiscoveryLinks(
    NextResponse.rewrite(rewriteUrl, {
      request: { headers: requestHeaders },
    }),
    pathname
  )
}

function resolveMarket(): Market {
  const raw = (process.env.NEXT_PUBLIC_MARKET || 'et').toLowerCase()
  if (raw === 'fi') return 'fi'
  if (raw === 'se' || raw === 'sv') return 'se'
  if (raw === 'dk' || raw === 'da') return 'dk'
  if (raw === 'de') return 'de'
  if (raw === 'fr') return 'fr'
  if (raw === 'at') return 'at'
  if (raw === 'nl') return 'nl'
  return 'et'
}

type PathMaps = {
  pagesEtToLocal: Record<string, string>
  productsEtToLocal: Record<string, string>
  kbEtToLocal: Record<string, string>
  productsHub: string
  kbHub: string
  /** Retired blog hub — kept only so old URLs 301 to kbHub. */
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

  return maps.pagesEtToLocal[pathname] || null
}

function rewriteLocalPathToEt(pathname: string, maps: PathMaps): string | null {
  const pagesLocalToEt = invert(maps.pagesEtToLocal)
  const productsLocalToEt = invert(maps.productsEtToLocal)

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
  }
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
  }
}

/** Keep in sync with src/lib/market/data/dk-routes.json */
const DK_MAPS: PathMaps = {
  productsHub: '/produkter',
  kbHub: '/vidensbank',
  blogHub: '/blog',
  pagesEtToLocal: {
    "/tooted": "/produkter",
    "/riidest-kotid": "/stofposer",
    "/paberkotid": "/papirsposer",
    "/nooriga-kotid": "/snoreposer",
    "/sussikotid": "/gymnastikposer",
    "/teadmistebaas": "/vidensbank",
    "/portfoolio": "/referencer",
    "/meist": "/om-os",
    "/kontakt": "/kontakt",
    "/privaatsus": "/privatliv",
    "/ostutingimused": "/salgsbetingelser",
    "/inquiry": "/inquiry"
  },
  productsEtToLocal: {
    "eritellimusel-paberkotid": "papirsposer-paa-bestilling",
    "keskmised-jutekotid": "mellemstore-snoreposer",
    "velvet-kotid": "floejlposer",
    "laiad-kandekotidd": "brede-stofposer",
    "naturaalsed-puuvillased-kotid": "naturhvide-bomuldsposer",
    "luhikeste-sangadega-kotid": "stofposer-korte-hanke",
    "noorsangaga-paberkotid": "papirsposer-snorehank",
    "taaskasutatud-riidest-kotid": "shoppingposer-genbrugt-polyester",
    "paberkotid-urituseks": "papirsposer-events",
    "reklaam-paberkotid": "papirsposer-pastelfarver",
    "premium-paberkotid-noorsangadega": "premium-papirsposer",
    "promokotid-paberist": "reklamposer-papir",
    "pruunid-paberkotid": "brune-papirsposer",
    "puuvillased-kotidd": "bomuldsposer-180g",
    "puuvillased-seljakotid": "gymnastikposer-bomuld",
    "soodsad-paberkotid": "billige-papirsposer",
    "sussikotid-kooli-lasteaeda": "gymnastikposer-skole-boernehave",
    "suured-puuvillased-kotid": "store-bomuldsposer",
    "suured-nooriga-kotid": "store-snoreposer",
    "suured-riidest-kandekotid": "store-stofposer",
    "sametkotid-logoga-esemetele": "store-floejlposer",
    "suured-riidekotid": "store-stofposer-twill",
    "suured-kangast-kotid": "store-miljoeposer",
    "umbertoodeldud-riidest-kotid": "store-poser-genbrugt-materiale",
    "logoga-paberkotid": "kraftpapirsposer-med-logo",
    "riidest-kotid-220g": "kraftige-stofposer-220g",
    "tugevad-puuvillased-sussikotid": "kraftige-gymnastikposer",
    "paberkotide-muuk": "hvide-papirsposer-110g",
    "puuvillasest-riidest-kotid": "stofposer-twill",
    "valged-paberkotid": "hvide-papirsposer",
    "kraft-paberkotid-muuk": "smaa-kraftpapirsposer",
    "vaiksed-kotid-nooriga": "smaa-snoreposer",
    "logoga-sametkotid-kingutestele": "smaa-floejlposer",
    "varvilised-kraft-paberkotid-logoga": "farvede-kraftpapirsposer",
    "riidest-kotide-muuk": "farvede-shoppingposer",
    "varvilised-paberkotid-uritustele": "farvede-papirsposer",
    "varviliste-sangadega-puuvillased-kotid": "stofposer-farvede-hanke",
    "umbertoodeldud-plastikust-kotid": "poser-genbrugt-plast"
  },
  kbEtToLocal: {
    "puuvill-ja-canvas": "bomuld-eller-canvas",
    "puuvillakoti-grammkaal": "stofpose-gramvaegt",
    "puuvillakoti-hooldus": "vaske-stofpose-med-tryk",
    "puuvillakoti-valimine": "vaelge-stofpose-med-tryk",
    "puuvillakotid-reklaamkingitusena": "stofposer-som-profilprodukt",
    "paberkoti-moodud": "papirsposer-stoerrelser",
    "paberkoti-sangad": "papirsposer-hanke",
    "paberkoti-valimine": "vaelge-papirspose-med-tryk",
    "paberkotid-kaupluses": "papirsposer-i-butikken",
    "pruun-voi-valge-paberkott": "brun-eller-hvid-papirspose",
    "logo-suurus-ja-asukoht": "logo-stoerrelse-og-placering",
    "logo-trykiks": "forberede-logo-til-tryk",
    "logoga-kottide-hind": "pris-poser-med-tryk",
    "logoga-kottide-tellimine": "bestille-poser-med-tryk",
    "siiditrykk-voi-digitrykk": "silketryk-eller-digitaltryk",
    "arikingituste-kotid": "poser-firmagaver",
    "kaupluse-pakendi-valimine": "butikemballage-med-logo",
    "logoga-kotid-turunduses": "poser-med-logo-i-markedsfoering",
    "messikotid": "messeposer",
    "nooriga-kottide-juhend": "snoreposer-guide",
    "riidest-kingikotid": "gaveposer-i-stof",
    "logoga-sussikotid": "gymnastikposer-med-tryk",
    "sussikott-voi-puuvillakott": "gymnastikpose-eller-stofpose",
    "kottide-keskkonnamoju": "papirspose-stofpose-plastpose-miljoe",
    "puuvillakoti-keskkonnamoju": "stofposens-miljoepaavirkning"
  },
}

/** Keep in sync with src/lib/market/data/de-routes.json */
const DE_MAPS: PathMaps = {
  productsHub: '/produkte',
  kbHub: '/wissensdatenbank',
  blogHub: '/blog',
  pagesEtToLocal: {
    "/tooted": "/produkte",
    "/riidest-kotid": "/stofftaschen",
    "/paberkotid": "/papiertaschen",
    "/nooriga-kotid": "/kordelzugbeutel",
    "/sussikotid": "/turnbeutel",
    "/teadmistebaas": "/wissensdatenbank",
    "/portfoolio": "/referenzen",
    "/meist": "/ueber-uns",
    "/kontakt": "/kontakt",
    "/privaatsus": "/datenschutz",
    "/ostutingimused": "/agb",
    "/inquiry": "/inquiry"
  },
  productsEtToLocal: {
    "eritellimusel-paberkotid": "papiertaschen-auf-bestellung",
    "keskmised-jutekotid": "mittelgrosse-kordelzugbeutel",
    "velvet-kotid": "samtbeutel",
    "laiad-kandekotidd": "breite-stofftaschen",
    "naturaalsed-puuvillased-kotid": "naturweisse-baumwolltaschen",
    "luhikeste-sangadega-kotid": "stofftaschen-kurze-henkel",
    "noorsangaga-paberkotid": "papiertaschen-kordelhenkel",
    "taaskasutatud-riidest-kotid": "shoppingtaschen-recyceltes-polyester",
    "paberkotid-urituseks": "papiertaschen-events",
    "reklaam-paberkotid": "papiertaschen-pastellfarben",
    "premium-paberkotid-noorsangadega": "premium-papiertaschen",
    "promokotid-paberist": "werbetaschen-papier",
    "pruunid-paberkotid": "braune-papiertaschen",
    "puuvillased-kotidd": "baumwolltaschen-180g",
    "puuvillased-seljakotid": "turnbeutel-baumwolle",
    "soodsad-paberkotid": "guenstige-papiertaschen",
    "sussikotid-kooli-lasteaeda": "turnbeutel-schule-kindergarten",
    "suured-puuvillased-kotid": "grosse-baumwolltaschen",
    "suured-nooriga-kotid": "grosse-kordelzugbeutel",
    "suured-riidest-kandekotid": "grosse-stofftaschen",
    "sametkotid-logoga-esemetele": "grosse-samtbeutel",
    "suured-riidekotid": "grosse-stofftaschen-twill",
    "suured-kangast-kotid": "grosse-oekotaschen",
    "umbertoodeldud-riidest-kotid": "grosse-taschen-recyceltes-material",
    "logoga-paberkotid": "kraftpapiertaschen-mit-logo",
    "riidest-kotid-220g": "starke-stofftaschen-220g",
    "tugevad-puuvillased-sussikotid": "starke-turnbeutel",
    "paberkotide-muuk": "weisse-papiertaschen-110g",
    "puuvillasest-riidest-kotid": "stofftaschen-twill",
    "valged-paberkotid": "weisse-papiertaschen",
    "kraft-paberkotid-muuk": "kleine-kraftpapiertaschen",
    "vaiksed-kotid-nooriga": "kleine-kordelzugbeutel",
    "logoga-sametkotid-kingutestele": "kleine-samtbeutel",
    "varvilised-kraft-paberkotid-logoga": "farbige-kraftpapiertaschen",
    "riidest-kotide-muuk": "farbige-shoppingtaschen",
    "varvilised-paberkotid-uritustele": "farbige-papiertaschen",
    "varviliste-sangadega-puuvillased-kotid": "stofftaschen-farbige-henkel",
    "umbertoodeldud-plastikust-kotid": "taschen-recycelter-kunststoff"
  },
  kbEtToLocal: {
    "puuvill-ja-canvas": "baumwolle-oder-canvas",
    "puuvillakoti-grammkaal": "stofftasche-grammatur",
    "puuvillakoti-hooldus": "stofftasche-mit-druck-waschen",
    "puuvillakoti-valimine": "stofftasche-mit-druck-waehlen",
    "puuvillakotid-reklaamkingitusena": "stofftaschen-als-werbeartikel",
    "paberkoti-moodud": "papiertaschen-groessen",
    "paberkoti-sangad": "papiertaschen-henkel",
    "paberkoti-valimine": "papiertasche-mit-druck-waehlen",
    "paberkotid-kaupluses": "papiertaschen-im-geschaeft",
    "pruun-voi-valge-paberkott": "braune-oder-weisse-papiertasche",
    "logo-suurus-ja-asukoht": "logo-groesse-und-platzierung",
    "logo-trykiks": "logo-fuer-druck-vorbereiten",
    "logoga-kottide-hind": "preis-taschen-mit-druck",
    "logoga-kottide-tellimine": "taschen-mit-druck-bestellen",
    "siiditrykk-voi-digitrykk": "siebdruck-oder-digitaldruck",
    "arikingituste-kotid": "taschen-fuer-firmenpraesente",
    "kaupluse-pakendi-valimine": "ladenverpackung-mit-logo",
    "logoga-kotid-turunduses": "taschen-mit-logo-im-marketing",
    "messikotid": "messetaschen",
    "nooriga-kottide-juhend": "kordelzugbeutel-guide",
    "riidest-kingikotid": "geschenkbeutel-aus-stoff",
    "logoga-sussikotid": "turnbeutel-mit-druck",
    "sussikott-voi-puuvillakott": "turnbeutel-oder-stofftasche",
    "kottide-keskkonnamoju": "papiertasche-stofftasche-plastiktuete-umwelt",
    "puuvillakoti-keskkonnamoju": "stofftasche-umweltwirkung"
  }
}

/** Keep in sync with src/lib/market/data/fr-routes.json */
const FR_MAPS: PathMaps = {
  productsHub: '/produits',
  kbHub: '/base-de-connaissances',
  blogHub: '/blog',
  pagesEtToLocal: {
    "/tooted": "/produits",
    "/riidest-kotid": "/sacs-en-tissu",
    "/paberkotid": "/sacs-en-papier",
    "/nooriga-kotid": "/sacs-a-cordon",
    "/sussikotid": "/sacs-de-sport",
    "/teadmistebaas": "/base-de-connaissances",
    "/portfoolio": "/references",
    "/meist": "/a-propos",
    "/kontakt": "/contact",
    "/privaatsus": "/confidentialite",
    "/ostutingimused": "/cgv",
    "/inquiry": "/inquiry"
  },
  productsEtToLocal: {
    "eritellimusel-paberkotid": "sacs-papier-sur-mesure",
    "keskmised-jutekotid": "sacs-a-cordon-moyens",
    "velvet-kotid": "pochons-en-velours",
    "laiad-kandekotidd": "sacs-tissu-larges",
    "naturaalsed-puuvillased-kotid": "sacs-coton-naturel",
    "luhikeste-sangadega-kotid": "sacs-tissu-anses-courtes",
    "noorsangaga-paberkotid": "sacs-papier-corde",
    "taaskasutatud-riidest-kotid": "sacs-shopping-polyester-recycle",
    "paberkotid-urituseks": "sacs-papier-evenements",
    "reklaam-paberkotid": "sacs-papier-pastel",
    "premium-paberkotid-noorsangadega": "sacs-papier-premium",
    "promokotid-paberist": "sacs-promo-papier",
    "pruunid-paberkotid": "sacs-papier-marron",
    "puuvillased-kotidd": "sacs-coton-180g",
    "puuvillased-seljakotid": "sacs-de-sport-coton",
    "soodsad-paberkotid": "sacs-papier-economiques",
    "sussikotid-kooli-lasteaeda": "sacs-de-sport-ecole-creche",
    "suured-puuvillased-kotid": "grands-sacs-coton",
    "suured-nooriga-kotid": "grands-sacs-a-cordon",
    "suured-riidest-kandekotid": "grands-sacs-tissu",
    "sametkotid-logoga-esemetele": "grands-pochons-velours",
    "suured-riidekotid": "grands-sacs-tissu-twill",
    "suured-kangast-kotid": "grands-sacs-eco",
    "umbertoodeldud-riidest-kotid": "grands-sacs-matiere-recyclee",
    "logoga-paberkotid": "sacs-kraft-avec-logo",
    "riidest-kotid-220g": "sacs-tissu-robustes-220g",
    "tugevad-puuvillased-sussikotid": "sacs-de-sport-robustes",
    "paberkotide-muuk": "sacs-papier-blancs-110g",
    "puuvillasest-riidest-kotid": "sacs-tissu-twill",
    "valged-paberkotid": "sacs-papier-blancs",
    "kraft-paberkotid-muuk": "petits-sacs-kraft",
    "vaiksed-kotid-nooriga": "petits-sacs-a-cordon",
    "logoga-sametkotid-kingutestele": "petits-pochons-velours",
    "varvilised-kraft-paberkotid-logoga": "sacs-kraft-colores",
    "riidest-kotide-muuk": "sacs-shopping-colores",
    "varvilised-paberkotid-uritustele": "sacs-papier-colores",
    "varviliste-sangadega-puuvillased-kotid": "sacs-tissu-anses-colorees",
    "umbertoodeldud-plastikust-kotid": "sacs-plastique-recycle"
  },
  kbEtToLocal: {
    "puuvill-ja-canvas": "coton-ou-canvas",
    "puuvillakoti-grammkaal": "grammage-sac-tissu",
    "puuvillakoti-hooldus": "laver-sac-tissu-imprime",
    "puuvillakoti-valimine": "choisir-sac-tissu-imprime",
    "puuvillakotid-reklaamkingitusena": "sacs-tissu-objet-pub",
    "paberkoti-moodud": "dimensions-sacs-papier",
    "paberkoti-sangad": "anses-sacs-papier",
    "paberkoti-valimine": "choisir-sac-papier-imprime",
    "paberkotid-kaupluses": "sacs-papier-en-magasin",
    "pruun-voi-valge-paberkott": "sac-papier-marron-ou-blanc",
    "logo-suurus-ja-asukoht": "taille-et-placement-logo",
    "logo-trykiks": "preparer-logo-pour-impression",
    "logoga-kottide-hind": "prix-sacs-imprimes",
    "logoga-kottide-tellimine": "commander-sacs-imprimes",
    "siiditrykk-voi-digitrykk": "serigraphie-ou-impression-numerique",
    "arikingituste-kotid": "sacs-cadeaux-entreprise",
    "kaupluse-pakendi-valimine": "emballage-magasin-avec-logo",
    "logoga-kotid-turunduses": "sacs-logo-marketing",
    "messikotid": "sacs-salon",
    "nooriga-kottide-juhend": "guide-sacs-a-cordon",
    "riidest-kingikotid": "pochons-cadeau-tissu",
    "logoga-sussikotid": "sacs-de-sport-imprimes",
    "sussikott-voi-puuvillakott": "sac-de-sport-ou-sac-coton",
    "kottide-keskkonnamoju": "sac-papier-tissu-plastique-environnement",
    "puuvillakoti-keskkonnamoju": "impact-environnemental-sac-tissu"
  }
}

/** Keep in sync with src/lib/market/data/at-routes.json (German SEO slugs for Austria). */
const AT_MAPS: PathMaps = {
  productsHub: '/produkte',
  kbHub: '/wissensdatenbank',
  blogHub: '/blog',
  pagesEtToLocal: {
    "/tooted": "/produkte",
    "/riidest-kotid": "/stofftaschen",
    "/paberkotid": "/papiertaschen",
    "/nooriga-kotid": "/kordelzugbeutel",
    "/sussikotid": "/turnbeutel",
    "/teadmistebaas": "/wissensdatenbank",
    "/portfoolio": "/referenzen",
    "/meist": "/ueber-uns",
    "/kontakt": "/kontakt",
    "/privaatsus": "/datenschutz",
    "/ostutingimused": "/agb",
    "/inquiry": "/inquiry"
  },
  productsEtToLocal: {
    "eritellimusel-paberkotid": "papiertaschen-auf-bestellung",
    "keskmised-jutekotid": "mittelgrosse-kordelzugbeutel",
    "velvet-kotid": "samtbeutel",
    "laiad-kandekotidd": "breite-stofftaschen",
    "naturaalsed-puuvillased-kotid": "naturweisse-baumwolltaschen",
    "luhikeste-sangadega-kotid": "stofftaschen-kurze-henkel",
    "noorsangaga-paberkotid": "papiertaschen-kordelhenkel",
    "taaskasutatud-riidest-kotid": "shoppingtaschen-recyceltes-polyester",
    "paberkotid-urituseks": "papiertaschen-events",
    "reklaam-paberkotid": "papiertaschen-pastellfarben",
    "premium-paberkotid-noorsangadega": "premium-papiertaschen",
    "promokotid-paberist": "werbetaschen-papier",
    "pruunid-paberkotid": "braune-papiertaschen",
    "puuvillased-kotidd": "baumwolltaschen-180g",
    "puuvillased-seljakotid": "turnbeutel-baumwolle",
    "soodsad-paberkotid": "guenstige-papiertaschen",
    "sussikotid-kooli-lasteaeda": "turnbeutel-schule-kindergarten",
    "suured-puuvillased-kotid": "grosse-baumwolltaschen",
    "suured-nooriga-kotid": "grosse-kordelzugbeutel",
    "suured-riidest-kandekotid": "grosse-stofftaschen",
    "sametkotid-logoga-esemetele": "grosse-samtbeutel",
    "suured-riidekotid": "grosse-stofftaschen-twill",
    "suured-kangast-kotid": "grosse-oekotaschen",
    "umbertoodeldud-riidest-kotid": "grosse-taschen-recyceltes-material",
    "logoga-paberkotid": "kraftpapiertaschen-mit-logo",
    "riidest-kotid-220g": "starke-stofftaschen-220g",
    "tugevad-puuvillased-sussikotid": "starke-turnbeutel",
    "paberkotide-muuk": "weisse-papiertaschen-110g",
    "puuvillasest-riidest-kotid": "stofftaschen-twill",
    "valged-paberkotid": "weisse-papiertaschen",
    "kraft-paberkotid-muuk": "kleine-kraftpapiertaschen",
    "vaiksed-kotid-nooriga": "kleine-kordelzugbeutel",
    "logoga-sametkotid-kingutestele": "kleine-samtbeutel",
    "varvilised-kraft-paberkotid-logoga": "farbige-kraftpapiertaschen",
    "riidest-kotide-muuk": "farbige-shoppingtaschen",
    "varvilised-paberkotid-uritustele": "farbige-papiertaschen",
    "varviliste-sangadega-puuvillased-kotid": "stofftaschen-farbige-henkel",
    "umbertoodeldud-plastikust-kotid": "taschen-recycelter-kunststoff"
  },
  kbEtToLocal: {
    "puuvill-ja-canvas": "baumwolle-oder-canvas",
    "puuvillakoti-grammkaal": "stofftasche-grammatur",
    "puuvillakoti-hooldus": "stofftasche-mit-druck-waschen",
    "puuvillakoti-valimine": "stofftasche-mit-druck-waehlen",
    "puuvillakotid-reklaamkingitusena": "stofftaschen-als-werbeartikel",
    "paberkoti-moodud": "papiertaschen-groessen",
    "paberkoti-sangad": "papiertaschen-henkel",
    "paberkoti-valimine": "papiertasche-mit-druck-waehlen",
    "paberkotid-kaupluses": "papiertaschen-im-geschaeft",
    "pruun-voi-valge-paberkott": "braune-oder-weisse-papiertasche",
    "logo-suurus-ja-asukoht": "logo-groesse-und-platzierung",
    "logo-trykiks": "logo-fuer-druck-vorbereiten",
    "logoga-kottide-hind": "preis-taschen-mit-druck",
    "logoga-kottide-tellimine": "taschen-mit-druck-bestellen",
    "siiditrykk-voi-digitrykk": "siebdruck-oder-digitaldruck",
    "arikingituste-kotid": "taschen-fuer-firmenpraesente",
    "kaupluse-pakendi-valimine": "ladenverpackung-mit-logo",
    "logoga-kotid-turunduses": "taschen-mit-logo-im-marketing",
    "messikotid": "messetaschen",
    "nooriga-kottide-juhend": "kordelzugbeutel-guide",
    "riidest-kingikotid": "geschenkbeutel-aus-stoff",
    "logoga-sussikotid": "turnbeutel-mit-druck",
    "sussikott-voi-puuvillakott": "turnbeutel-oder-stofftasche",
    "kottide-keskkonnamoju": "papiertasche-stofftasche-plastiktuete-umwelt",
    "puuvillakoti-keskkonnamoju": "stofftasche-umweltwirkung"
  }
}

/** Keep in sync with src/lib/market/data/nl-routes.json */
const NL_MAPS: PathMaps = {
  productsHub: '/producten',
  kbHub: '/kennisbank',
  blogHub: '/blog',
  pagesEtToLocal: {
    "/tooted": "/producten",
    "/riidest-kotid": "/stoffen-tassen",
    "/paberkotid": "/papieren-tassen",
    "/nooriga-kotid": "/tassen-met-trekkoord",
    "/sussikotid": "/gymtassen",
    "/teadmistebaas": "/kennisbank",
    "/portfoolio": "/referenties",
    "/meist": "/over-ons",
    "/kontakt": "/contact",
    "/privaatsus": "/privacy",
    "/ostutingimused": "/algemene-voorwaarden",
    "/inquiry": "/inquiry"
  },
  productsEtToLocal: {
    "eritellimusel-paberkotid": "papieren-tassen-op-maat",
    "keskmised-jutekotid": "middelgrote-trekkoordtassen",
    "velvet-kotid": "fluwelen-zakjes",
    "laiad-kandekotidd": "brede-stoffen-tassen",
    "naturaalsed-puuvillased-kotid": "natuurlijke-katoenen-tassen",
    "luhikeste-sangadega-kotid": "stoffen-tassen-korte-hengsels",
    "noorsangaga-paberkotid": "papieren-tassen-koordhengsels",
    "taaskasutatud-riidest-kotid": "shoppingtassen-gerecycled-polyester",
    "paberkotid-urituseks": "papieren-tassen-evenementen",
    "reklaam-paberkotid": "papieren-tassen-pastel",
    "premium-paberkotid-noorsangadega": "premium-papieren-tassen",
    "promokotid-paberist": "promo-papieren-tassen",
    "pruunid-paberkotid": "bruine-papieren-tassen",
    "puuvillased-kotidd": "katoenen-tassen-180g",
    "puuvillased-seljakotid": "gymtassen-katoen",
    "soodsad-paberkotid": "voordelige-papieren-tassen",
    "sussikotid-kooli-lasteaeda": "gymtassen-school-kinderdagverblijf",
    "suured-puuvillased-kotid": "grote-katoenen-tassen",
    "suured-nooriga-kotid": "grote-trekkoordtassen",
    "suured-riidest-kandekotid": "grote-stoffen-tassen",
    "sametkotid-logoga-esemetele": "grote-fluwelen-zakjes",
    "suured-riidekotid": "grote-stoffen-tassen-twill",
    "suured-kangast-kotid": "grote-eco-tassen",
    "umbertoodeldud-riidest-kotid": "grote-tassen-gerecycled-materiaal",
    "logoga-paberkotid": "kraft-papieren-tassen-met-logo",
    "riidest-kotid-220g": "stevige-stoffen-tassen-220g",
    "tugevad-puuvillased-sussikotid": "stevige-gymtassen",
    "paberkotide-muuk": "witte-papieren-tassen-110g",
    "puuvillasest-riidest-kotid": "stoffen-tassen-twill",
    "valged-paberkotid": "witte-papieren-tassen",
    "kraft-paberkotid-muuk": "kleine-kraft-papieren-tassen",
    "vaiksed-kotid-nooriga": "kleine-trekkoordtassen",
    "logoga-sametkotid-kingutestele": "kleine-fluwelen-zakjes",
    "varvilised-kraft-paberkotid-logoga": "gekleurde-kraft-papieren-tassen",
    "riidest-kotide-muuk": "gekleurde-shoppingtassen",
    "varvilised-paberkotid-uritustele": "gekleurde-papieren-tassen",
    "varviliste-sangadega-puuvillased-kotid": "stoffen-tassen-gekleurde-hengsels",
    "umbertoodeldud-plastikust-kotid": "tassen-gerecycled-plastic"
  },
  kbEtToLocal: {
    "puuvill-ja-canvas": "katoen-of-canvas",
    "puuvillakoti-grammkaal": "gramgewicht-stoffentas",
    "puuvillakoti-hooldus": "bedrukte-stoffentas-wassen",
    "puuvillakoti-valimine": "bedrukte-stoffentas-kiezen",
    "puuvillakotid-reklaamkingitusena": "stoffen-tassen-als-relatiegeschenk",
    "paberkoti-moodud": "afmetingen-papieren-tassen",
    "paberkoti-sangad": "hengsels-papieren-tassen",
    "paberkoti-valimine": "bedrukte-papieren-tas-kiezen",
    "paberkotid-kaupluses": "papieren-tassen-in-de-winkel",
    "pruun-voi-valge-paberkott": "bruine-of-witte-papieren-tas",
    "logo-suurus-ja-asukoht": "logoformaat-en-plaatsing",
    "logo-trykiks": "logo-voorbereiden-voor-druk",
    "logoga-kottide-hind": "prijs-bedrukte-tassen",
    "logoga-kottide-tellimine": "bedrukte-tassen-bestellen",
    "siiditrykk-voi-digitrykk": "zeefdruk-of-digitaal-drukken",
    "arikingituste-kotid": "tassen-bedrijfsgeschenken",
    "kaupluse-pakendi-valimine": "winkelverpakking-met-logo",
    "logoga-kotid-turunduses": "tassen-met-logo-in-marketing",
    "messikotid": "beurstassen",
    "nooriga-kottide-juhend": "gids-tassen-met-trekkoord",
    "riidest-kingikotid": "stoffen-cadeauzakjes",
    "logoga-sussikotid": "bedrukte-gymtassen",
    "sussikott-voi-puuvillakott": "gymtas-of-katoenen-tas",
    "kottide-keskkonnamoju": "papieren-stoffen-plastic-tas-milieu",
    "puuvillakoti-keskkonnamoju": "milieu-impact-stoffentas"
  }
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)',
  ],
}
