import { createClient } from '@supabase/supabase-js'
import { getSiteContent } from '@/lib/supabase'
import { getBlogContent, getBlogPosts, getBlogPost } from '@/lib/blog'
import { CATEGORY_IMAGES } from '@/lib/categoryImages'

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

  const categories = [
    {
      id: 'cotton_bag',
      name: content.product_category_1_name || 'Riidest kotid',
      image: CATEGORY_IMAGES.riidest,
      link: '/riidest-kotid',
      description: content.product_category_1_description || 'Kvaliteetsed puuvillakotid sinu brändile',
    },
    {
      id: 'paper_bag',
      name: content.product_category_2_name || 'Paberkotid',
      image: CATEGORY_IMAGES.paber,
      link: '/paberkotid',
      description: content.product_category_2_description || 'Keskkonnasõbralikud paberkotid',
    },
    {
      id: 'drawstring_bag',
      name: content.product_category_3_name || 'Nööriga kotid',
      image: CATEGORY_IMAGES.nooriga,
      link: '/nooriga-kotid',
      description: content.product_category_3_description || 'Mugavad nööriga kotid',
    },
    {
      id: 'shoebag',
      name: content.product_category_4_name || 'Sussikotid',
      image: CATEGORY_IMAGES.sussi,
      link: '/sussikotid',
      description: content.product_category_4_description || 'Elegantsed sussikotid',
    },
  ]

  const [{ data: guarantees }, { data: blogPosts }] = await Promise.all([
    supabase.from('guarantees').select('*').order('id'),
    supabase.from('featured_blog_posts').select('*').order('created_at', { ascending: false }).limit(3),
  ])

  return {
    pageContent: {
      heading: content.tooted_page_heading || 'Meie tooted',
      description:
        content.tooted_page_description ||
        'Vali keskkonnasõbralikud paberkotid ja kvaliteetsed puuvillakotid, mis sobivad ideaalselt ärikingitusteks, poekottideks ja reklaamiks.',
      blog_section_title: content.tooted_blog_section_title || 'Blogi artiklid',
    },
    categories,
    guarantees: guarantees || [],
    blogPosts: blogPosts || [],
  }
}

export async function getMeistPageData() {
  const { data } = await supabase.from('website_content').select('key, value').eq('page', 'meist')
  const get = (key: string, fallback = '') => data?.find((row) => row.key === key)?.value || fallback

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
    header: get('meist_header', 'Meist'),
    headerHighlight: get('meist_header_highlight'),
    description: get(
      'meist_description',
      'Leatex on Eesti ettevõte, mis pakub bränditavaid ja loodussõbralikke pakendilahendusi.'
    ),
    stats,
    promises,
    promisesTitle: get('meist_promises_title', 'Meie lubadused'),
    promisesSubtitle: get('meist_promises_subtitle'),
    ctaTitle: get('meist_cta_title'),
    ctaText: get('meist_cta_text'),
    ctaButton: get('meist_cta_button', 'Võta ühendust'),
    missionTitle: get('meist_mission_title'),
    missionTexts,
  }
}

export async function getContactPageData() {
  const { data } = await supabase.from('website_content').select('key, value').eq('page', 'contact')
  const get = (key: string, fallback = '') => data?.find((row) => row.key === key)?.value || fallback

  return {
    header: get('contact_header', 'Kontakt'),
    headerHighlight: get('contact_header_highlight'),
    description: get(
      'contact_description',
      'Võta meiega ühendust ja küsi pakkumist kvaliteetsetele kottidele ja pakenditele.'
    ),
    email: get('contact_email', DEFAULT_NAP.email),
    phone: get('contact_phone', DEFAULT_NAP.phone),
    address: get('contact_address', DEFAULT_NAP.address),
    formTitle: get('contact_form_title', 'Saada sõnum'),
    mapUrl: get('contact_map_url'),
  }
}

export async function getPortfolioPageData() {
  const [{ data: portfolioData }, { data: contentData }] = await Promise.all([
    supabase.from('portfolio').select('*').eq('visible', true).order('order', { ascending: true }),
    supabase.from('website_content').select('*').eq('page', 'portfolio'),
  ])

  const contentObj: Record<string, string> = {}
  contentData?.forEach((row: { key: string; value?: string; link?: string }) => {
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
