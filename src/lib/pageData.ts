import { createClient } from '@supabase/supabase-js'
import { getSiteContent } from '@/lib/supabase'
import { getBlogContent, getBlogPosts, getBlogPost } from '@/lib/blog'
import { CATEGORY_IMAGES } from '@/lib/categoryImages'
import { hrefPath, isFiMarket, localizeContentRows, localizeGuarantees } from '@/lib/market'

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
  const fi = isFiMarket()

  const categories = [
    {
      id: 'cotton_bag',
      name: content.product_category_1_name || (fi ? 'Kangaskassit' : 'Riidest kotid'),
      image: CATEGORY_IMAGES.riidest,
      link: hrefPath('/riidest-kotid'),
      description:
        content.product_category_1_description ||
        (fi ? 'Laadukkaat puuvillakassit brändillesi' : 'Kvaliteetsed puuvillakotid sinu brändile'),
    },
    {
      id: 'paper_bag',
      name: content.product_category_2_name || (fi ? 'Paperikassit' : 'Paberkotid'),
      image: CATEGORY_IMAGES.paber,
      link: hrefPath('/paberkotid'),
      description:
        content.product_category_2_description ||
        (fi ? 'Ympäristöystävälliset paperikassit' : 'Keskkonnasõbralikud paberkotid'),
    },
    {
      id: 'drawstring_bag',
      name: content.product_category_3_name || (fi ? 'Nyöripussit' : 'Nööriga kotid'),
      image: CATEGORY_IMAGES.nooriga,
      link: hrefPath('/nooriga-kotid'),
      description:
        content.product_category_3_description ||
        (fi ? 'Käytännölliset nyöripussit' : 'Mugavad nööriga kotid'),
    },
    {
      id: 'shoebag',
      name: content.product_category_4_name || (fi ? 'Jumppapussit' : 'Sussikotid'),
      image: CATEGORY_IMAGES.sussi,
      link: hrefPath('/sussikotid'),
      description:
        content.product_category_4_description ||
        (fi ? 'Kätevät jumppapussit' : 'Elegantsed sussikotid'),
    },
  ]

  const [{ data: guarantees }, { data: blogPosts }] = await Promise.all([
    supabase.from('guarantees').select('*').order('id'),
    supabase.from('featured_blog_posts').select('*').order('created_at', { ascending: false }).limit(3),
  ])

  return {
    pageContent: {
      heading: content.tooted_page_heading || (fi ? 'Tuotteemme' : 'Meie tooted'),
      description:
        content.tooted_page_description ||
        (fi
          ? 'Valitse ympäristöystävälliset paperikassit ja laadukkaat puuvillakassit — täydellisiä yrityslahjoiksi, ostoskasseiksi ja mainontaan.'
          : 'Vali keskkonnasõbralikud paberkotid ja kvaliteetsed puuvillakotid, mis sobivad ideaalselt ärikingitusteks, poekottideks ja reklaamiks.'),
      blog_section_title: content.tooted_blog_section_title || (fi ? 'Blogiartikkelit' : 'Blogi artiklid'),
    },
    categories,
    guarantees: localizeGuarantees(guarantees || []),
    blogPosts: blogPosts || [],
  }
}

export async function getMeistPageData() {
  const { data } = await supabase.from('website_content').select('key, value').eq('page', 'meist')
  const rows = localizeContentRows((data || []).map((row) => ({ ...row, page: 'meist' })))
  const get = (key: string, fallback = '') => rows.find((row) => row.key === key)?.value || fallback
  const fi = isFiMarket()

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
    header: get('meist_header', fi ? 'Meistä' : 'Meist'),
    headerHighlight: get('meist_header_highlight'),
    description: get(
      'meist_description',
      fi
        ? 'Leatex on virolainen yritys, joka tarjoaa brändättäviä ja luontoystävällisiä pakkausratkaisuja.'
        : 'Leatex on Eesti ettevõte, mis pakub bränditavaid ja loodussõbralikke pakendilahendusi.'
    ),
    stats,
    promises,
    promisesTitle: get('meist_promises_title', fi ? 'Lupauksemme' : 'Meie lubadused'),
    promisesSubtitle: get('meist_promises_subtitle'),
    ctaTitle: get('meist_cta_title'),
    ctaText: get('meist_cta_text'),
    ctaButton: get('meist_cta_button', fi ? 'Ota yhteyttä' : 'Võta ühendust'),
    missionTitle: get('meist_mission_title'),
    missionTexts,
  }
}

export async function getContactPageData() {
  const { data } = await supabase.from('website_content').select('key, value').eq('page', 'contact')
  const rows = localizeContentRows((data || []).map((row) => ({ ...row, page: 'contact' })))
  const get = (key: string, fallback = '') => rows.find((row) => row.key === key)?.value || fallback
  const fi = isFiMarket()

  return {
    header: get('contact_header', fi ? 'Ota meihin yhteyttä' : 'Kontakt'),
    headerHighlight: get('contact_header_highlight'),
    description: get(
      'contact_description',
      fi
        ? 'Tarvitsetko hintatarjouksen, lisätietoja tuotteista tai yksilöllisen ratkaisun? Tiimimme vastaa nopeasti ja auttaa mielellään.'
        : 'Võta meiega ühendust ja küsi pakkumist kvaliteetsetele kottidele ja pakenditele.'
    ),
    email: get('contact_email', DEFAULT_NAP.email),
    phone: get('contact_phone', DEFAULT_NAP.phone),
    address: get('contact_address', DEFAULT_NAP.address),
    formTitle: get('contact_form_title', fi ? 'Lähetä meille viesti' : 'Saada sõnum'),
    mapUrl: get('contact_map_url'),
  }
}

export async function getPortfolioPageData() {
  const [{ data: portfolioData }, { data: contentData }] = await Promise.all([
    supabase.from('portfolio').select('*').eq('visible', true).order('order', { ascending: true }),
    supabase.from('website_content').select('*').eq('page', 'portfolio'),
  ])

  const localized = localizeContentRows(
    (contentData || []).map((row: { key: string; value?: string; link?: string; page?: string }) => ({
      ...row,
      page: row.page || 'portfolio',
    }))
  )
  const contentObj: Record<string, string> = {}
  localized.forEach((row: { key: string; value?: string | null; link?: string }) => {
    contentObj[row.key] = row.value || row.link || ''
  })

  const achievements = []
  for (let i = 1; i <= 6; i++) {
    const value = contentObj[`portfolio_achievement_${i}_value`] || ''
    const label = contentObj[`portfolio_achievement_${i}_label`] || ''
    if (value || label) achievements.push({ value, label })
  }

  return {
    items: portfolioData || [],
    pageContent: {
      header: contentObj.portfolio_header || 'Meie portfoolio',
      headerHighlight: contentObj.portfolio_header_highlight || 'portfoolio',
      description: contentObj.portfolio_description || 'Vaadake meie tehtud töid ja projekte',
      achievementsTitle: contentObj.portfolio_achievements_title || 'Meie saavutused',
      achievementsDescription:
        contentObj.portfolio_achievements_description || 'Numbrid, mis räägivad meie edukusest',
      achievements,
      ctaTitle: contentObj.portfolio_cta_title || 'Kas soovid oma projekti näha siin?',
      ctaSubtitle: contentObj.portfolio_cta_text || 'Võta meiega ühendust ja räägime sinu projektist',
      ctaButton: contentObj.portfolio_cta_button || 'Alusta projektiga',
    },
  }
}

export async function getBlogListPageData() {
  const [posts, content] = await Promise.all([getBlogPosts(), getBlogContent()])
  return { posts, content }
}

export async function getBlogPostPageData(slug: string) {
  return getBlogPost(slug)
}
