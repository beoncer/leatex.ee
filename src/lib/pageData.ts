import { createClient } from '@supabase/supabase-js'
import { getSiteContent } from '@/lib/supabase'
import { CATEGORY_IMAGES } from '@/lib/categoryImages'
import {
  cmsValue,
  getFiUi,
  hrefPath,
  isLocalizedMarket,
  localizeContentRows,
  localizeGuarantees,
  localizePortfolioItems,
  marketPick,
} from '@/lib/market'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

export const DEFAULT_NAP = {
  email: 'pavel@leatex.ee',
  phone: '+37259197172',
  address: 'Lillemäe tee 1, box 8, 76906 Rannamõisa küla, Harku vald',
}

export async function getTootedPageData() {
  const content = await getSiteContent()
  const localized = isLocalizedMarket()
  const pick = (key: string, page: string, marketFallback: string) =>
    (localized ? cmsValue(page, key, '') : content[key]) || marketFallback

  const categories = [
    {
      id: 'cotton_bag',
      name: pick(
        'product_category_1_name',
        'home',
        marketPick(
          'Riidest kotid',
          'Kangaskassit',
          'Tygpåsar',
          'Stofposer',
          'Stofftaschen',
          'Sacs en tissu',
          'Stofftaschen',
          'Stoffen tassen'
        )
      ),
      image: CATEGORY_IMAGES.riidest,
      link: hrefPath('/riidest-kotid'),
      description: pick(
        'product_category_1_description',
        'home',
        marketPick(
          'Kvaliteetsed puuvillakotid sinu brändile',
          'Laadukkaat puuvillakassit brändillesi',
          'Kvalitetsbomullspåsar för ditt varumärke',
          'Kvalitetsbomuldsposer til dit brand',
          'Qualitätsbaumwolltaschen für Ihre Marke',
          'Sacs en coton de qualité pour votre marque',
          'Qualitätsbaumwolltaschen für Ihre Marke',
          'Kwaliteitsvolle katoenen tassen voor uw merk'
        )
      ),
    },
    {
      id: 'paper_bag',
      name: pick(
        'product_category_2_name',
        'home',
        marketPick(
          'Paberkotid',
          'Paperikassit',
          'Papperspåsar',
          'Papirsposer',
          'Papiertaschen',
          'Sacs en papier',
          'Papiertaschen',
          'Papieren tassen'
        )
      ),
      image: CATEGORY_IMAGES.paber,
      link: hrefPath('/paberkotid'),
      description: pick(
        'product_category_2_description',
        'home',
        marketPick(
          'Keskkonnasõbralikud paberkotid',
          'Ympäristöystävälliset paperikassit',
          'Miljövänliga papperspåsar',
          'Miljøvenlige papirsposer',
          'Umweltfreundliche Papiertaschen',
          'Sacs en papier écologiques',
          'Umweltfreundliche Papiertaschen',
          'Milieuvriendelijke papieren tassen'
        )
      ),
    },
    {
      id: 'drawstring_bag',
      name: pick(
        'product_category_3_name',
        'home',
        marketPick(
          'Nööriga kotid',
          'Nyöripussit',
          'Snörpåsar',
          'Snoreposer',
          'Kordelzugbeutel',
          'Sacs à cordon',
          'Kordelzugbeutel',
          'Tassen met trekkoord'
        )
      ),
      image: CATEGORY_IMAGES.nooriga,
      link: hrefPath('/nooriga-kotid'),
      description: pick(
        'product_category_3_description',
        'home',
        marketPick(
          'Mugavad nööriga kotid',
          'Käytännölliset nyöripussit',
          'Praktiska snörpåsar',
          'Praktiske snoreposer',
          'Praktische Kordelzugbeutel',
          'Sacs à cordon pratiques',
          'Praktische Kordelzugbeutel',
          'Praktische tassen met trekkoord'
        )
      ),
    },
    {
      id: 'shoebag',
      name: pick(
        'product_category_4_name',
        'home',
        marketPick(
          'Sussikotid',
          'Jumppapussit',
          'Gympapåsar',
          'Gymnastikposer',
          'Turnbeutel',
          'Sacs de sport',
          'Turnbeutel',
          'Gymtassen'
        )
      ),
      image: CATEGORY_IMAGES.sussi,
      link: hrefPath('/sussikotid'),
      description: pick(
        'product_category_4_description',
        'home',
        marketPick(
          'Elegantsed sussikotid',
          'Kätevät jumppapussit',
          'Praktiska gympapåsar',
          'Praktiske gymnastikposer',
          'Praktische Turnbeutel',
          'Sacs de sport pratiques',
          'Praktische Turnbeutel',
          'Praktische gymtassen'
        )
      ),
    },
  ]

  const { data: guarantees } = await supabase.from('guarantees').select('*').order('id')

  return {
    pageContent: {
      heading: pick(
        'tooted_page_heading',
        'tooted',
        marketPick(
          'Meie tooted',
          'Tuotteemme',
          'Våra produkter',
          'Vores produkter',
          'Unsere Produkte',
          'Nos produits',
          'Unsere Produkte',
          'Onze producten'
        )
      ),
      description: pick(
        'tooted_page_description',
        'tooted',
        marketPick(
          'Vali keskkonnasõbralikud paberkotid ja kvaliteetsed puuvillakotid, mis sobivad ideaalselt ärikingitusteks, poekottideks ja reklaamiks.',
          'Valitse ympäristöystävälliset paperikassit ja laadukkaat puuvillakassit — täydellisiä yrityslahjoiksi, ostoskasseiksi ja mainontaan.',
          'Välj miljövänliga papperspåsar och kvalitetsbomullspåsar — perfekta som företagspresenter, shoppingpåsar och reklam.',
          'Vælg miljøvenlige papirsposer og kvalitetsbomuldsposer — perfekte som firmagaver, shoppingposer og reklame.',
          'Wählen Sie umweltfreundliche Papiertaschen und Qualitätsbaumwolltaschen — ideal als Firmengeschenke, Shoppingtaschen und Werbung.',
          'Choisissez des sacs en papier écologiques et des sacs en coton de qualité — idéaux comme cadeaux d’entreprise, sacs shopping et supports publicitaires.',
          'Wählen Sie umweltfreundliche Papiertaschen und Qualitätsbaumwolltaschen — ideal als Firmengeschenke, Shoppingtaschen und Werbung.',
          'Kies milieuvriendelijke papieren tassen en kwaliteitsvolle katoenen tassen — ideaal als relatiegeschenk, shoppingtas en reclame.'
        )
      ),
    },
    categories,
    guarantees: localizeGuarantees(guarantees || []),
  }
}

export async function getMeistPageData() {
  const localized = isLocalizedMarket()
  const ui = localized ? getFiUi() : null
  const { data } = await supabase.from('website_content').select('key, value').eq('page', 'meist')
  const rows = localizeContentRows((data || []).map((row) => ({ ...row, page: 'meist' })))
  const get = (key: string, fallback = '') =>
    localized
      ? cmsValue('meist', key, '') || fallback
      : rows.find((row) => row.key === key)?.value || fallback

  const stats = []
  for (let i = 1; i <= 6; i++) {
    const value = get(`meist_stat_${i}_value`)
    const label = get(`meist_stat_${i}_label`)
    if (value || label) stats.push({ value, label })
  }

  const promises = []
  for (let i = 1; i <= 6; i++) {
    const icon = get(`meist_promise_${i}_icon`, 'check')
    const title = get(`meist_promise_${i}_title`)
    const text = get(`meist_promise_${i}_text`)
    if (title || text) promises.push({ icon, title, text })
  }

  const missionTexts = []
  for (let i = 1; i <= 3; i++) {
    const text = get(`meist_mission_text_${i}`)
    if (text) missionTexts.push(text)
  }

  return {
    header: get(
      'meist_header',
      ui?.aboutPage.headerFallback ||
        marketPick('Meist', 'Meistä', 'Om oss', 'Om os', 'Über uns', 'À propos', 'Über uns', 'Over ons')
    ),
    headerHighlight: get('meist_header_highlight'),
    description: get(
      'meist_description',
      ui?.aboutPage.descriptionFallback ||
        marketPick(
          'Leatex on Eesti ettevõte, mis pakub bränditavaid ja loodussõbralikke pakendilahendusi.',
          'Leatex on virolainen yritys, joka tarjoaa brändättäviä ja luontoystävällisiä pakkausratkaisuja.',
          'Leatex är ett estniskt företag som erbjuder brandbara och miljövänliga förpackningslösningar.',
          'Leatex er en estisk virksomhed, der tilbyder brandbare og miljøvenlige emballageløsninger.',
          'Leatex ist ein estnisches Unternehmen, das brandfähige und umweltfreundliche Verpackungslösungen anbietet.',
          'Leatex est une entreprise estonienne qui propose des solutions d’emballage personnalisables et respectueuses de l’environnement.',
          'Leatex ist ein estnisches Unternehmen, das brandfähige und umweltfreundliche Verpackungslösungen anbietet.',
          'Leatex is een Estse onderneming die personaliseerbare en milieuvriendelijke verpakkingsoplossingen biedt.'
        )
    ),
    stats,
    promises,
    promisesTitle: get(
      'meist_promises_title',
      ui?.aboutPage.promisesTitleFallback ||
        marketPick(
          'Meie lubadused',
          'Lupauksemme',
          'Våra löften',
          'Vores løfter',
          'Unsere Versprechen',
          'Nos engagements',
          'Unsere Versprechen',
          'Onze beloften'
        )
    ),
    promisesSubtitle: get('meist_promises_subtitle'),
    ctaTitle: get('meist_cta_title'),
    ctaText: get('meist_cta_text'),
    ctaButton: get(
      'meist_cta_button',
      ui?.aboutPage.ctaButtonFallback ||
        marketPick(
          'Võta ühendust',
          'Ota yhteyttä',
          'Kontakta oss',
          'Kontakt os',
          'Kontakt aufnehmen',
          'Nous contacter',
          'Kontakt aufnehmen',
          'Neem contact op'
        )
    ),
    missionTitle: get('meist_mission_title'),
    missionTexts,
  }
}

export async function getContactPageData() {
  const localized = isLocalizedMarket()
  const ui = localized ? getFiUi() : null
  const { data } = await supabase.from('website_content').select('key, value').eq('page', 'contact')
  const rows = localizeContentRows((data || []).map((row) => ({ ...row, page: 'contact' })))
  const get = (key: string, fallback = '') =>
    localized
      ? cmsValue('contact', key, '') || fallback
      : rows.find((row) => row.key === key)?.value || fallback
  return {
    header: get(
      'contact_header',
      ui?.nav.contact ||
        marketPick(
          'Kontakt',
          'Ota meihin yhteyttä',
          'Kontakta oss',
          'Kontakt os',
          'Kontaktieren Sie uns',
          'Contact',
          'Kontaktieren Sie uns',
          'Contact'
        )
    ),
    headerHighlight: get('contact_header_highlight'),
    description: get(
      'contact_description',
      marketPick(
        'Võta meiega ühendust ja küsi pakkumist kvaliteetsetele kottidele ja pakenditele.',
        'Tarvitsetko hintatarjouksen, lisätietoja tuotteista tai yksilöllisen ratkaisun? Tiimimme vastaa nopeasti ja auttaa mielellään.',
        'Behöver du en offert, mer information om produkterna eller en skräddarsydd lösning? Vårt team svarar snabbt och hjälper gärna.',
        'Har du brug for et tilbud, flere oplysninger om produkterne eller en skræddersyet løsning? Vores team svarer hurtigt og hjælper gerne.',
        'Brauchen Sie ein Angebot, mehr Informationen zu den Produkten oder eine individuelle Lösung? Unser Team antwortet schnell und hilft gerne.',
        'Besoin d’un devis, de plus d’informations sur les produits ou d’une solution sur mesure ? Notre équipe répond rapidement et vous aide volontiers.',
        'Brauchen Sie ein Angebot, mehr Informationen zu den Produkten oder eine individuelle Lösung? Unser Team antwortet schnell und hilft gerne.',
        'Heeft u een offerte, meer productinformatie of een oplossing op maat nodig? Ons team reageert snel en helpt u graag.'
      )
    ),
    email: get('contact_email', DEFAULT_NAP.email),
    phone: get('contact_phone', DEFAULT_NAP.phone),
    address: get('contact_address', DEFAULT_NAP.address),
    formTitle: get(
      'contact_form_title',
      ui?.contactForm.sendMessage ||
        marketPick(
          'Saada sõnum',
          'Lähetä meille viesti',
          'Skicka meddelande',
          'Send en besked',
          'Nachricht senden',
          'Envoyer un message',
          'Nachricht senden',
          'Bericht versturen'
        )
    ),
    mapUrl: get('contact_map_url'),
  }
}

export async function getPortfolioPageData() {
  const localized = isLocalizedMarket()
  const ui = localized ? getFiUi() : null
  const [{ data: portfolioData }, { data: contentData }] = await Promise.all([
    supabase.from('portfolio').select('*').eq('visible', true).order('order', { ascending: true }),
    supabase.from('website_content').select('*').eq('page', 'portfolio'),
  ])

  const localizedRows = localizeContentRows(
    (contentData || []).map((row: { key: string; value?: string; link?: string; page?: string }) => ({
      ...row,
      page: row.page || 'portfolio',
    }))
  )
  const contentObj: Record<string, string> = {}
  localizedRows.forEach((row: { key: string; value?: string | null; link?: string }) => {
    contentObj[row.key] = row.value || row.link || ''
  })

  const pick = (key: string, marketFallback: string) =>
    (localized ? cmsValue('portfolio', key, '') : contentObj[key]) || marketFallback

  const achievements = []
  for (let i = 1; i <= 6; i++) {
    const value = pick(`portfolio_achievement_${i}_value`, '')
    const label = pick(`portfolio_achievement_${i}_label`, '')
    if (value || label) achievements.push({ value, label })
  }

  return {
    items: localizePortfolioItems(portfolioData || []),
    pageContent: {
      header: pick(
        'portfolio_header',
        ui?.portfolioPage.headerFallback ||
          marketPick(
            'Meie portfoolio',
            'Portfolio',
            'Portfolio',
            'Portfolio',
            'Portfolio',
            'Portfolio',
            'Portfolio',
            'Portfolio'
          )
      ),
      headerHighlight: pick(
        'portfolio_header_highlight',
        marketPick('portfoolio', 'portfolio', 'portfolio', 'portfolio', 'Portfolio', 'portfolio', 'Portfolio', 'portfolio')
      ),
      description: pick(
        'portfolio_description',
        marketPick(
          'Vaadake meie tehtud töid ja projekte',
          'Tutustu valmistamiimme töihin ja projekteihin',
          'Se våra utförda arbeten och projekt',
          'Se vores udførte arbejder og projekter',
          'Sehen Sie unsere ausgeführten Arbeiten und Projekte',
          'Découvrez nos réalisations et projets',
          'Sehen Sie unsere ausgeführten Arbeiten und Projekte',
          'Bekijk onze uitgevoerde werken en projecten'
        )
      ),
      achievementsTitle: pick(
        'portfolio_achievements_title',
        marketPick(
          'Meie saavutused',
          'Saavutuksemme',
          'Våra resultat',
          'Vores resultater',
          'Unsere Ergebnisse',
          'Nos résultats',
          'Unsere Ergebnisse',
          'Onze resultaten'
        )
      ),
      achievementsDescription: pick(
        'portfolio_achievements_description',
        marketPick(
          'Numbrid, mis räägivad meie edukusest',
          'Numerot, jotka kertovat menestyksestämme',
          'Siffror som visar vår framgång',
          'Tal der viser vores succes',
          'Zahlen, die von unserem Erfolg sprechen',
          'Des chiffres qui parlent de notre réussite',
          'Zahlen, die von unserem Erfolg sprechen',
          'Cijfers die ons succes laten zien'
        )
      ),
      achievements,
      ctaTitle: pick(
        'portfolio_cta_title',
        marketPick(
          'Kas soovid oma projekti näha siin?',
          'Haluatko nähdä projektisi täällä?',
          'Vill du se ditt projekt här?',
          'Vil du se dit projekt her?',
          'Möchten Sie Ihr Projekt hier sehen?',
          'Envie de voir votre projet ici ?',
          'Möchten Sie Ihr Projekt hier sehen?',
          'Wilt u hier uw project zien?'
        )
      ),
      ctaSubtitle: pick(
        'portfolio_cta_text',
        marketPick(
          'Võta meiega ühendust ja räägime sinu projektist',
          'Ota meihin yhteyttä, niin keskustellaan projektistasi',
          'Kontakta oss så pratar vi om ditt projekt',
          'Kontakt os, så taler vi om dit projekt',
          'Kontaktieren Sie uns und sprechen wir über Ihr Projekt',
          'Contactez-nous et parlons de votre projet',
          'Kontaktieren Sie uns und sprechen wir über Ihr Projekt',
          'Neem contact met ons op en bespreek uw project'
        )
      ),
      ctaButton: pick(
        'portfolio_cta_button',
        marketPick(
          'Alusta projektiga',
          'Aloita projekti',
          'Starta projektet',
          'Start projektet',
          'Projekt starten',
          'Démarrer le projet',
          'Projekt starten',
          'Project starten'
        )
      ),
    },
  }
}
