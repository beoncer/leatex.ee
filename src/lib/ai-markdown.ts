import {
  AI_MARKDOWN_ET_PATHS,
  aiMarkdownPublicPath,
  publicPathForEt,
  type AiMarkdownEtPath,
} from '@/lib/ai-crawlers'
import { knowledgeArticleHref, knowledgeBaseHref } from '@/lib/knowledge-base'
import { getAllArticles } from '@/lib/knowledge-base/server'
import { getContentLocale, getMarket, hrefPath, marketPick } from '@/lib/market'
import { absoluteUrl, SITE_URL } from '@/lib/site'

const OPERATOR = {
  legalName: 'Leatex OÜ',
  email: 'pavel@leatex.ee',
  phone: '+37259197172',
  address: 'Lillemäe tee 1, box 8, 76906 Rannamõisa küla, Harku vald, Estonia',
}

type PageCopy = {
  label: string
  title: string
  summary: string
  body: string[]
}

function t<T>(et: T, fi: T, sv: T, da: T, de: T, fr: T, at: T, nl: T): T {
  return marketPick(et, fi, sv, da, de, fr, at, nl)
}

function originBase(): string {
  return SITE_URL.replace(/\/$/, '')
}

function pageCopy(etPath: AiMarkdownEtPath): PageCopy {
  switch (etPath) {
    case '/':
      return {
        label: t('Avaleht', 'Etusivu', 'Hem', 'Forside', 'Startseite', 'Accueil', 'Startseite', 'Home'),
        title: t(
          'Leatex – kvaliteetsed kotid ja pakendid',
          'Leatex – laadukkaat kassit ja pakkaukset',
          'Leatex – kvalitetspåsar och förpackningar',
          'Leatex – kvalitetsposer og emballage',
          'Leatex – Qualitätstaschen und Verpackungen',
          'Leatex – sacs et emballages de qualité',
          'Leatex – Qualitätstaschen und Verpackungen',
          'Leatex – kwaliteitstassen en verpakkingen'
        ),
        summary: t(
          'Puuvillakotid, paberkotid, nööriga kotid ja sussikotid kohandatud trükiga. Küsi pakkumist.',
          'Puuvillakassit, paperikassit, nyöripussit ja jumppapussit logopainatuksella. Pyydä tarjous.',
          'Bomullspåsar, papperspåsar, snörpåsar och gympapåsar med tryck. Begär offert.',
          'Bomuldsposer, papirsposer, snoreposer og gymnastikposer med tryk. Bed om tilbud.',
          'Baumwolltaschen, Papiertaschen, Kordelzugbeutel und Turnbeutel mit individuellem Druck. Angebot anfordern.',
          'Sacs en coton, sacs en papier, sacs à cordon et sacs de sport avec impression personnalisée. Demandez un devis.',
          'Baumwolltaschen, Papiertaschen, Kordelzugbeutel und Turnbeutel mit individuellem Druck. Angebot anfordern.',
          'Katoenen tassen, papieren tassen, trekkoordtassen en gymtassen met bedrukking op maat. Offerte aanvragen.'
        ),
        body: [
          t(
            'Leatex valmistab ja müüb logoga kotte ja pakendeid ettevõtetele. Hinnad EUR, ilma käibemaksuta.',
            'Leatex valmistaa ja myy logokasseja ja pakkauksia yrityksille. Hinnat EUR, ilman ALV:ta.',
            'Leatex tillverkar och säljer påsar med logga till företag. Priser i EUR, exkl. moms.',
            'Leatex fremstiller og sælger poser med logo til virksomheder. Priser i EUR, ekskl. moms.',
            'Leatex stellt Taschen und Verpackungen mit Logo für Unternehmen her und verkauft sie. Preise in EUR, zzgl. MwSt.',
            'Leatex fabrique et vend des sacs et emballages avec logo pour les entreprises. Prix en EUR, HT.',
            'Leatex stellt Taschen und Verpackungen mit Logo für Unternehmen her und verkauft sie. Preise in EUR, zzgl. MwSt.',
            'Leatex produceert en verkoopt tassen en verpakkingen met logo voor bedrijven. Prijzen in EUR, excl. BTW.'
          ),
          t(
            'Tasuta tarne alates 150 € (üks aadress). Uutele klientidele ettemaks 100 %, püsiklientidele 50 %.',
            'Ilmainen toimitus alkaen 150 € (yksi osoite). Uusille asiakkaille ennakko 100 %, kanta-asiakkaille 50 %.',
            'Fri frakt från 150 € (en adress). Nya kunder 100 % förskott, stamkunder 50 %.',
            'Gratis levering fra 150 € (én adresse). Nye kunder 100 % forudbetaling, faste kunder 50 %.',
            'Kostenloser Versand ab 150 € (eine Adresse). Neue Kunden 100 % Anzahlung, Stammkunden 50 %.',
            'Livraison gratuite à partir de 150 € (une adresse). Nouveaux clients : acompte 100 %, clients réguliers : 50 %.',
            'Kostenloser Versand ab 150 € (eine Adresse). Neue Kunden 100 % Anzahlung, Stammkunden 50 %.',
            'Gratis levering vanaf 150 € (één adres). Nieuwe klanten 100 % vooruitbetaling, vaste klanten 50 %.'
          ),
        ],
      }
    case '/tooted':
      return {
        label: t('Tooted', 'Tuotteet', 'Produkter', 'Produkter', 'Produkte', 'Produits', 'Produkte', 'Producten'),
        title: t(
          'Kõik kotid ja pakendid',
          'Kaikki kassit ja pakkaukset',
          'Alla påsar och förpackningar',
          'Alle poser og emballage',
          'Alle Taschen und Verpackungen',
          'Tous les sacs et emballages',
          'Alle Taschen und Verpackungen',
          'Alle tassen en verpakkingen'
        ),
        summary: t(
          'Tootekataloog: riidest kotid, paberkotid, nööriga kotid, sussikotid.',
          'Tuotekatalogi: kangaskassit, paperikassit, nyöripussit, jumppapussit.',
          'Produktkatalog: tygpåsar, papperspåsar, snörpåsar, gympapåsar.',
          'Produktkatalog: stofposer, papirsposer, snoreposer, gymnastikposer.',
          'Produktkatalog: Stofftaschen, Papiertaschen, Kordelzugbeutel, Turnbeutel.',
          'Catalogue produits : sacs en tissu, sacs en papier, sacs à cordon, sacs de sport.',
          'Produktkatalog: Stofftaschen, Papiertaschen, Kordelzugbeutel, Turnbeutel.',
          'Productcatalogus: stoffen tassen, papieren tassen, tassen met trekkoord, gymtassen.'
        ),
        body: [
          t(
            'Sirvi kogu sortimenti ja küsi pakkumist logoga trükiga.',
            'Selaa koko valikoimaa ja pyydä tarjous logopainatuksella.',
            'Bläddra bland hela sortimentet och begär offert med tryck.',
            'Gennemse hele sortimentet og bed om tilbud med tryk.',
            'Durchsuchen Sie das gesamte Sortiment und fordern Sie ein Angebot mit Logodruck an.',
            'Parcourez toute la gamme et demandez un devis avec impression logo.',
            'Durchsuchen Sie das gesamte Sortiment und fordern Sie ein Angebot mit Logodruck an.',
            'Bekijk het volledige assortiment en vraag een offerte aan met logodruk.'
          ),
        ],
      }
    case '/riidest-kotid':
      return {
        label: t('Riidest kotid', 'Kangaskassit', 'Tygpåsar', 'Stofposer', 'Stofftaschen', 'Sacs en tissu', 'Stofftaschen', 'Stoffen tassen'),
        title: t(
          'Riidest kotid logoga',
          'Kangaskassit logolla',
          'Tygpåsar med logga',
          'Stofposer med logo',
          'Stofftaschen mit Logo',
          'Sacs en tissu avec logo',
          'Stofftaschen mit Logo',
          'Stoffen tassen met logo'
        ),
        summary: t(
          'Puuvillased ja kangast kandekotid ettevõtetele, trükiga.',
          'Puuvillaiset ja kankaiset kantokassit yrityksille painatuksella.',
          'Bomulls- och tygkassar för företag med tryck.',
          'Bomulds- og stofposer til virksomheder med tryk.',
          'Baumwoll- und Stofftragetaschen für Unternehmen mit Druck.',
          'Sacs cabas en coton et tissu pour entreprises, avec impression.',
          'Baumwoll- und Stofftragetaschen für Unternehmen mit Druck.',
          'Katoenen en stoffen draagtassen voor bedrijven, met bedrukking.'
        ),
        body: [
          t(
            'Sobivad reklaamiks, kauplustele ja kinkekottideks. Valik grammkaale ja suurusi.',
            'Sopivat mainontaan, myymälöihin ja lahjakasseiksi. Eri neliöpainoja ja kokoja.',
            'Passar reklam, butik och presentpåsar. Flera gramvikter och storlekar.',
            'Passer til reklame, butik og gaveposer. Flere gramvægte og størrelser.',
            'Geeignet für Werbung, Geschäfte und Geschenktaschen. Verschiedene Grammaturen und Größen.',
            'Idéaux pour la publicité, les boutiques et les sacs cadeaux. Plusieurs grammages et tailles.',
            'Geeignet für Werbung, Geschäfte und Geschenktaschen. Verschiedene Grammaturen und Größen.',
            'Geschikt voor reclame, winkels en cadeautassen. Keuze uit gramgewichten en maten.'
          ),
        ],
      }
    case '/paberkotid':
      return {
        label: t('Paberkotid', 'Paperikassit', 'Papperspåsar', 'Papirsposer', 'Papiertaschen', 'Sacs en papier', 'Papiertaschen', 'Papieren tassen'),
        title: t(
          'Paberkotid logoga',
          'Paperikassit logolla',
          'Papperspåsar med logga',
          'Papirsposer med logo',
          'Papiertaschen mit Logo',
          'Sacs en papier avec logo',
          'Papiertaschen mit Logo',
          'Papieren tassen met logo'
        ),
        summary: t(
          'Kraft- ja valged paberkotid sangadega, trükiga.',
          'Kraft- ja valkoiset paperikassit kahvoilla, painatuksella.',
          'Kraft- och vita papperspåsar med handtag och tryck.',
          'Kraft- og hvide papirsposer med hanke og tryk.',
          'Kraft- und weiße Papiertaschen mit Henkeln und Druck.',
          'Sacs en papier kraft et blancs avec poignées, avec impression.',
          'Kraft- und weiße Papiertaschen mit Henkeln und Druck.',
          'Kraft- en witte papieren tassen met hengsels, met bedrukking.'
        ),
        body: [
          t(
            'Ideaalne jaemüügiks, üritusteks ja bränditud pakendiks.',
            'Ihanteellinen vähittäiskauppaan, tapahtumiin ja brändättyyn pakkaukseen.',
            'Idealiskt för butik, event och varumärkesförpackning.',
            'Ideelt til butik, events og brandet emballage.',
            'Ideal für Einzelhandel, Events und Markenverpackung.',
            'Idéal pour le commerce de détail, les événements et l’emballage de marque.',
            'Ideal für Einzelhandel, Events und Markenverpackung.',
            'Ideaal voor retail, events en merkverpakking.'
          ),
        ],
      }
    case '/nooriga-kotid':
      return {
        label: t('Nööriga kotid', 'Nyöripussit', 'Snörpåsar', 'Snoreposer', 'Kordelzugbeutel', 'Sacs à cordon', 'Kordelzugbeutel', 'Tassen met trekkoord'),
        title: t(
          'Nööriga kotid logoga',
          'Nyöripussit logolla',
          'Snörpåsar med logga',
          'Snoreposer med logo',
          'Kordelzugbeutel mit Logo',
          'Sacs à cordon avec logo',
          'Kordelzugbeutel mit Logo',
          'Tassen met trekkoord met logo'
        ),
        summary: t(
          'Väikesed ja keskmised nööriga kotid toodetele ja kinkepakendiks.',
          'Pienet ja keskikokoiset nyöripussit tuotteille ja lahjapakkaukseen.',
          'Små och medelstora snörpåsar för produkter och presentförpackning.',
          'Små og mellemstore snoreposer til produkter og gaveemballage.',
          'Kleine und mittelgroße Kordelzugbeutel für Produkte und Geschenkverpackung.',
          'Petits et moyens sacs à cordon pour produits et emballage cadeau.',
          'Kleine und mittelgroße Kordelzugbeutel für Produkte und Geschenkverpackung.',
          'Kleine en middelgrote trekkoordtassen voor producten en cadeauverpakking.'
        ),
        body: [
          t(
            'Saadaval puuvillasest riidest ja flanell-/sametmaterjalidest.',
            'Saatavana puuvillasta sekä flanelli-/samettimateriaaleista.',
            'Finns i bomull samt flanell-/sammetsmaterial.',
            'Fås i bomuld samt fløjl-/flannelmaterialer.',
            'Erhältlich aus Baumwolle sowie Flanell-/Samtmaterialien.',
            'Disponibles en coton ainsi qu’en flanelle / velours.',
            'Erhältlich aus Baumwolle sowie Flanell-/Samtmaterialien.',
            'Verkrijgbaar in katoen en flanel-/fluweelmateriaal.'
          ),
        ],
      }
    case '/sussikotid':
      return {
        label: t('Sussikotid', 'Jumppapussit', 'Gympapåsar', 'Gymnastikposer', 'Turnbeutel', 'Sacs de sport', 'Turnbeutel', 'Gymtassen'),
        title: t(
          'Sussikotid / seljakotid logoga',
          'Jumppapussit logolla',
          'Gympapåsar med logga',
          'Gymnastikposer med logo',
          'Turnbeutel / Rucksäcke mit Logo',
          'Sacs de sport / sacs à dos avec logo',
          'Turnbeutel / Rucksäcke mit Logo',
          'Gymtassen / rugzakken met logo'
        ),
        summary: t(
          'Nööriga seljakotid koolidele, spordile ja üritustele.',
          'Nyöriselkäreput kouluille, urheiluun ja tapahtumiin.',
          'Gympapåsar för skola, sport och event.',
          'Gymnastikposer til skole, sport og events.',
          'Turnbeutel für Schulen, Sport und Events.',
          'Sacs à dos à cordon pour écoles, sport et événements.',
          'Turnbeutel für Schulen, Sport und Events.',
          'Trekkoordrugzakken voor scholen, sport en events.'
        ),
        body: [
          t(
            'Kerge ja praktiline reklaamkott suure trükipinnaga.',
            'Kevyt ja käytännöllinen mainoskassi isolla painopinnalla.',
            'Lätt och praktisk reklamväska med stor tryckyta.',
            'Let og praktisk reklampose med stort trykflade.',
            'Leichte und praktische Werbetasche mit großer Druckfläche.',
            'Sac publicitaire léger et pratique avec grande surface d’impression.',
            'Leichte und praktische Werbetasche mit großer Druckfläche.',
            'Lichte en praktische reclames tas met groot drukvlak.'
          ),
        ],
      }
    case '/teadmistebaas':
      return {
        label: t('Teadmistebaas', 'Tietopankki', 'Kunskapsbank', 'Vidensbank', 'Wissensdatenbank', 'Base de connaissances', 'Wissensdatenbank', 'Kennisbank'),
        title: t(
          'Teadmistebaas – juhendid kottide ja trüki kohta',
          'Tietopankki – oppaat kasseista ja painatuksesta',
          'Kunskapsbank – guider om påsar och tryck',
          'Vidensbank – guides om poser og tryk',
          'Wissensdatenbank – Leitfäden zu Taschen und Druck',
          'Base de connaissances – guides sur les sacs et l’impression',
          'Wissensdatenbank – Leitfäden zu Taschen und Druck',
          'Kennisbank – gidsen over tassen en druk'
        ),
        summary: t(
          'SEO-juhendid materjalide, trüki, hinnastamise ja keskkonna teemadel.',
          'SEO-oppaat materiaaleista, painatuksesta, hinnoittelusta ja ympäristöstä.',
          'SEO-guider om material, tryck, priser och miljö.',
          'SEO-guides om materialer, tryk, priser og miljø.',
          'SEO-Leitfäden zu Materialien, Druck, Preisen und Umwelt.',
          'Guides SEO sur les matériaux, l’impression, les tarifs et l’environnement.',
          'SEO-Leitfäden zu Materialien, Druck, Preisen und Umwelt.',
          'SEO-gidsen over materialen, druk, prijzen en milieu.'
        ),
        body: [
          t(
            'Artiklid aitavad valida õige koti, trükitehnika ja pakendi.',
            'Artikkelit auttavat valitsemaan oikean kassin, painotekniikan ja pakkauksen.',
            'Artiklarna hjälper dig välja rätt påse, tryckteknik och förpackning.',
            'Artiklerne hjælper dig med at vælge den rigtige pose, trykteknik og emballage.',
            'Artikel helfen bei der Wahl der richtigen Tasche, Drucktechnik und Verpackung.',
            'Les articles aident à choisir le bon sac, la technique d’impression et l’emballage.',
            'Artikel helfen bei der Wahl der richtigen Tasche, Drucktechnik und Verpackung.',
            'Artikelen helpen u de juiste tas, druktechniek en verpakking te kiezen.'
          ),
        ],
      }
    case '/portfoolio':
      return {
        label: t('Portfoolio', 'Referenssit', 'Referenser', 'Referencer', 'Referenzen', 'Portfolio', 'Referenzen', 'Referenties'),
        title: t(
          'Referentsid ja näidistööd',
          'Referenssit ja esimerkkejä',
          'Referenser och exempel',
          'Referencer og eksempler',
          'Referenzen und Beispielarbeiten',
          'Références et exemples de réalisations',
          'Referenzen und Beispielarbeiten',
          'Referenties en voorbeelduitvoeringen'
        ),
        summary: t(
          'Näited Leatexi valmistatud logoga kottidest.',
          'Esimerkkejä Leatexin valmistamista logokasseista.',
          'Exempel på påsar med logga från Leatex.',
          'Eksempler på poser med logo fra Leatex.',
          'Beispiele für von Leatex hergestellte Taschen mit Logo.',
          'Exemples de sacs avec logo fabriqués par Leatex.',
          'Beispiele für von Leatex hergestellte Taschen mit Logo.',
          'Voorbeelden van door Leatex gemaakte tassen met logo.'
        ),
        body: [
          t(
            'Vaata varasemaid projekte eri materjalide ja trükitehnikatega.',
            'Katso aiempia projekteja eri materiaaleilla ja painotekniikoilla.',
            'Se tidigare projekt med olika material och trycktekniker.',
            'Se tidligere projekter med forskellige materialer og trykteknikker.',
            'Sehen Sie frühere Projekte mit verschiedenen Materialien und Drucktechniken.',
            'Découvrez des projets antérieurs avec différents matériaux et techniques d’impression.',
            'Sehen Sie frühere Projekte mit verschiedenen Materialien und Drucktechniken.',
            'Bekijk eerdere projecten met verschillende materialen en druktechnieken.'
          ),
        ],
      }
    case '/meist':
      return {
        label: t('Meist', 'Meistä', 'Om oss', 'Om os', 'Über uns', 'À propos', 'Über uns', 'Over ons'),
        title: t(
          'Leatex OÜ – meist',
          'Leatex OÜ – meistä',
          'Leatex OÜ – om oss',
          'Leatex OÜ – om os',
          'Leatex OÜ – über uns',
          'Leatex OÜ – à propos',
          'Leatex OÜ – über uns',
          'Leatex OÜ – over ons'
        ),
        summary: t(
          'Eesti ettevõte, mis toodab ja müüb kohandatud kotte ja pakendeid.',
          'Virolainen yritys, joka valmistaa ja myy räätälöityjä kasseja ja pakkauksia.',
          'Estniskt bolag som tillverkar och säljer anpassade påsar och förpackningar.',
          'Estisk virksomhed, der fremstiller og sælger skræddersyede poser og emballage.',
          'Estnisches Unternehmen, das individuelle Taschen und Verpackungen herstellt und verkauft.',
          'Entreprise estonienne qui fabrique et vend des sacs et emballages sur mesure.',
          'Estnisches Unternehmen, das individuelle Taschen und Verpackungen herstellt und verkauft.',
          'Estse onderneming die tassen en verpakkingen op maat produceert en verkoopt.'
        ),
        body: [
          t(
            'Teenindame kliente Eestis ja teistes Euroopa turgudel. Juriidiline isik: Leatex OÜ.',
            'Palvelemme asiakkaita Suomessa, Virossa ja muilla Euroopan markkinoilla. Yhtiö: Leatex OÜ.',
            'Vi betjänar kunder i Sverige, Estland och övriga Europa. Bolag: Leatex OÜ.',
            'Vi betjener kunder i Danmark, Estland og øvrige Europa. Selskab: Leatex OÜ.',
            'Wir betreuen Kunden in Deutschland, Estland und weiteren europäischen Märkten. Unternehmen: Leatex OÜ.',
            'Nous servons des clients en France, en Estonie et sur d’autres marchés européens. Entité juridique : Leatex OÜ.',
            'Wir betreuen Kunden in Österreich, Estland und weiteren europäischen Märkten. Unternehmen: Leatex OÜ.',
            'Wij bedienen klanten in Nederland, Estland en andere Europese markten. Rechtspersoon: Leatex OÜ.'
          ),
        ],
      }
    case '/kontakt':
      return {
        label: t('Kontakt', 'Yhteystiedot', 'Kontakt', 'Kontakt', 'Kontakt', 'Contact', 'Kontakt', 'Contact'),
        title: t(
          'Kontakt ja pakkumise küsimine',
          'Yhteystiedot ja tarjouspyyntö',
          'Kontakt och offertförfrågan',
          'Kontakt og tilbudsforespørgsel',
          'Kontakt und Angebotsanfrage',
          'Contact et demande de devis',
          'Kontakt und Angebotsanfrage',
          'Contact en offerteaanvraag'
        ),
        summary: t(
          'Küsi pakkumist logoga kottidele — kiire vastus.',
          'Pyydä tarjous logokasseista — nopea vastaus.',
          'Begär offert på påsar med logga — snabbt svar.',
          'Bed om tilbud på poser med logo — hurtigt svar.',
          'Angebot für Taschen mit Logo anfordern — schnelle Antwort.',
          'Demandez un devis pour des sacs avec logo — réponse rapide.',
          'Angebot für Taschen mit Logo anfordern — schnelle Antwort.',
          'Offerte aanvragen voor tassen met logo — snelle reactie.'
        ),
        body: [`${OPERATOR.email} · ${OPERATOR.phone}`, OPERATOR.address],
      }
  }
}


function pageHeader(title: string, summary: string, htmlUrl: string): string {
  return [
    `# ${title}`,
    '',
    `> ${summary}`,
    '',
    `HTML: ${htmlUrl}`,
    `Site map for agents: [llms.txt](${originBase()}/llms.txt)`,
    '',
  ].join('\n')
}

function operatorSection(): string {
  return [
    '## Operator',
    '',
    `- Legal name: ${OPERATOR.legalName}`,
    `- Email: ${OPERATOR.email}`,
    `- Phone: ${OPERATOR.phone}`,
    `- Address: ${OPERATOR.address}`,
    `- Currency: EUR (ex-VAT / net prices)`,
    '',
  ].join('\n')
}

function relatedLinks(exclude: AiMarkdownEtPath): string {
  const lines = ['## Related pages', '']
  for (const et of AI_MARKDOWN_ET_PATHS) {
    if (et === exclude) continue
    const copy = pageCopy(et)
    const html = absoluteUrl(publicPathForEt(et))
    const md = `${originBase()}${aiMarkdownPublicPath(et)}`
    lines.push(`- [${copy.label}](${html}) ([markdown](${md}))`)
  }
  lines.push('')
  return lines.join('\n')
}

/** Build LLM-friendly markdown for a cornerstone page. */
export function buildAiMarkdown(etPath: AiMarkdownEtPath): string | null {
  if (!AI_MARKDOWN_ET_PATHS.includes(etPath)) return null
  const copy = pageCopy(etPath)
  const htmlUrl = absoluteUrl(publicPathForEt(etPath))
  const parts = [
    pageHeader(copy.title, copy.summary, htmlUrl),
    ...copy.body.flatMap((p) => [p, '']),
  ]

  if (etPath === '/teadmistebaas') {
    const locale = getContentLocale()
    const articles = getAllArticles({ locale }).slice(0, 25)
    if (articles.length) {
      parts.push(`## ${copy.label}`, '')
      for (const a of articles) {
        parts.push(
          `- [${a.title}](${absoluteUrl(knowledgeArticleHref(a.slug, locale))})`
        )
      }
      parts.push('')
    }
  }

  parts.push(operatorSection(), relatedLinks(etPath))
  return parts.join('\n')
}

function knowledgeCentreLlmsSection(): string {
  const locale = getContentLocale()
  const hub = knowledgeBaseHref(locale)
  const articles = getAllArticles({ locale }).slice(0, 12)
  if (!articles.length) return ''

  const lines = [
    '## Knowledge base',
    '',
    `- [${pageCopy('/teadmistebaas').label}](${absoluteUrl(hub)}) ([markdown](${originBase()}${aiMarkdownPublicPath('/teadmistebaas')}))`,
    '',
  ]
  for (const a of articles) {
    lines.push(`- [${a.title}](${absoluteUrl(knowledgeArticleHref(a.slug, locale))})`)
  }
  lines.push('')
  return lines.join('\n')
}

/** Storefront-aware llms.txt (llmstxt.org). */
export function buildLlmsTxt(): string {
  const market = getMarket()
  const origin = originBase()
  const locale = getContentLocale()
  const home = pageCopy('/')
  const langLine =
    market === 'fi'
      ? 'Language: Finnish (fi). Market: Finland (leatex.fi).'
      : market === 'se'
        ? 'Language: Swedish (sv). Market: Sweden (leatex.se).'
        : market === 'dk'
          ? 'Language: Danish (da). Market: Denmark (leatex.dk).'
          : market === 'de'
            ? 'Language: German (de). Market: Germany (leatex.de).'
            : market === 'fr'
              ? 'Language: French (fr). Market: France (leatex.fr).'
              : market === 'at'
                ? 'Language: German (de-AT). Market: Austria (leatex.at).'
                : market === 'nl'
                  ? 'Language: Dutch (nl). Market: Netherlands (leatex.nl).'
                  : 'Language: Estonian (et). Market: Estonia (leatex.ee).'

  const main = AI_MARKDOWN_ET_PATHS.map((et) => {
    const copy = pageCopy(et)
    const html = absoluteUrl(publicPathForEt(et))
    const md = `${origin}${aiMarkdownPublicPath(et)}`
    return `- [${copy.label}](${html}): ${copy.summary} · [markdown](${md})`
  }).join('\n')

  return `# Leatex

> ${home.summary}

${langLine}

Key facts: custom bags and packaging with logo print for businesses. Prices in EUR, ex-VAT. Free delivery from 150 € to one address (market-dependent). Home: ${origin}/. Prefer markdown (\`.md\`) links for clean extraction; HTML pages remain canonical for users and classic search.

## Main pages

${main}
${knowledgeCentreLlmsSection()}
## Optional

- [Full LLM digest](${origin}/llms-full.txt): Longer page digest for agents that want more context in one fetch
- [Sitemap](${origin}/sitemap.xml): Indexable marketing and product URLs
- [Privacy](${absoluteUrl(hrefPath('/privaatsus'))})
- [Terms](${absoluteUrl(hrefPath('/ostutingimused'))})

## Operator

- Legal name: ${OPERATOR.legalName}
- Email: ${OPERATOR.email}
- Phone: ${OPERATOR.phone}
- Address: ${OPERATOR.address}
- Content locale: ${locale}
`
}

/** Fuller digest: llms.txt + all cornerstone markdown bodies. */
export function buildLlmsFullTxt(): string {
  const origin = originBase()
  const parts = [
    buildLlmsTxt(),
    '',
    '---',
    '',
    '# Leatex — full digest',
    '',
    'This file duplicates cornerstone facts for agents that prefer one large context document. Canonical user URLs remain the HTML pages listed in llms.txt.',
    '',
  ]

  for (const et of AI_MARKDOWN_ET_PATHS) {
    const md = buildAiMarkdown(et)
    if (!md) continue
    parts.push(
      `<!-- ${origin}${aiMarkdownPublicPath(et)} -->`,
      '',
      md,
      '',
      '---',
      ''
    )
  }

  return parts.join('\n')
}
