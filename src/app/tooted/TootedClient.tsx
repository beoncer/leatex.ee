'use client'

import { useState, useEffect } from 'react'
import { SITE_URL, absolutePageUrl } from '@/lib/site'
import { supabase } from '@/lib/supabase'
import Link from 'next/link'
import WorkingBreadcrumb from '@/components/ui/WorkingBreadcrumb'
import SmartImage from '@/components/ui/SmartImage'
import { cmsValue, getFiUi, hrefPath, isLocalizedMarket, localizeContentRows, localizeGuarantees, marketPick } from '@/lib/market'

interface ProductCategory {
  id: string
  name: string
  image: string
  link: string
  description?: string
}

interface Guarantee {
  id: string
  title: string
  description: string
  icon: string
}

interface PageContent {
  heading: string
  description: string
}

interface ProductPageContent {
  title: string
  description: string
  highlight: string
  seo_title: string
  seo_description: string
}

type TootedClientProps = {
  initialPageContent?: PageContent
  initialCategories?: ProductCategory[]
  initialGuarantees?: Guarantee[]
}

export default function TootedClient({
  initialPageContent,
  initialCategories = [],
  initialGuarantees = [],
}: TootedClientProps) {
  const [categories, setCategories] = useState<ProductCategory[]>(initialCategories)
  const [guarantees, setGuarantees] = useState<Guarantee[]>(initialGuarantees)
  const [pageContent, setPageContent] = useState<PageContent | null>(initialPageContent || null)
  const [productPageContent, setProductPageContent] = useState<Record<string, ProductPageContent>>({})
  const [loading, setLoading] = useState(!initialPageContent)

  useEffect(() => {
    if (initialPageContent) {
      setLoading(false)
      return
    }

    async function fetchPageData() {
      try {
        const localized = isLocalizedMarket()
        const { data: contentData } = await supabase.from('website_content').select('*')

        if (contentData) {
          const rows = localizeContentRows(
            contentData.map((row: { key: string; value?: string; link?: string; page?: string }) => ({
              ...row,
              page: row.page || '',
            }))
          )
          const contentObj: Record<string, string> = {}
          rows.forEach((row) => {
            contentObj[row.key] = row.value || row.link || ''
          })

          const pick = (key: string, page: string, marketFallback: string) =>
            (localized ? cmsValue(page, key, '') : contentObj[key]) || marketFallback

          setPageContent({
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
          })

          setCategories([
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
              image: '/categories/riidest-kotid.png',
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
              image: '/categories/paberkotid.png',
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
              image: '/categories/nooriga-kotid.png',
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
              image: '/categories/sussikotid.png',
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
          ])
        }

        const { data: guaranteesData } = await supabase.from('guarantees').select('*').order('id')
        if (guaranteesData) setGuarantees(localizeGuarantees(guaranteesData))

        const { data: productPagesData } = await supabase
          .from('website_content')
          .select('key, value')
          .eq('page', 'product_pages')

        if (productPagesData) {
          const localizedRows = localizeContentRows(
            productPagesData.map((row: { key: string; value?: string }) => ({
              ...row,
              page: 'product_pages',
            }))
          )
          const content: Record<string, ProductPageContent> = {}
          localizedRows.forEach((row) => {
            const keyParts = row.key.split('_')
            const field = keyParts.pop()
            const categoryId = keyParts.join('_')
            if (!content[categoryId]) content[categoryId] = {} as ProductPageContent
            content[categoryId][field as keyof ProductPageContent] = row.value || ''
          })
          setProductPageContent(content)
        }
      } catch (error) {
        console.error('Error fetching page data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchPageData()
  }, [initialPageContent])

  const tootedFallbackHeading = isLocalizedMarket()
    ? marketPick(
        'Meie tooted',
        'Tuotteemme',
        'Våra produkter',
        'Vores produkter',
        'Unsere Produkte',
        'Nos produits',
        'Unsere Produkte',
        'Onze producten'
      )
    : 'Meie tooted'
  const tootedFallbackDescription = isLocalizedMarket()
    ? marketPick(
        '',
        'Valitse ympäristöystävälliset paperikassit ja laadukkaat puuvillakassit — täydellisiä yrityslahjoiksi, ostoskasseiksi ja mainontaan.',
        'Välj miljövänliga papperspåsar och kvalitetsbomullspåsar — perfekta som företagspresenter, shoppingpåsar och reklam.',
        'Vælg miljøvenlige papirsposer og kvalitetsbomuldsposer — perfekte som firmagaver, shoppingposer og reklame.',
        'Wählen Sie umweltfreundliche Papiertaschen und Qualitätsbaumwolltaschen — ideal als Firmengeschenke, Shoppingtaschen und Werbung.',
        'Choisissez des sacs en papier écologiques et des sacs en coton de qualité — idéaux comme cadeaux d’entreprise, sacs shopping et supports publicitaires.',
        'Wählen Sie umweltfreundliche Papiertaschen und Qualitätsbaumwolltaschen — ideal als Firmengeschenke, Shoppingtaschen und Werbung.',
        'Kies milieuvriendelijke papieren tassen en kwaliteitsvolle katoenen tassen — ideaal als relatiegeschenk, shoppingtas en reclame.'
      )
    : 'Vali keskkonnasõbralikud paberkotid ja kvaliteetsed puuvillakotid, mis sobivad ideaalselt ärikingitusteks, poekottideks ja reklaamiks.'

  // For the main /tooted page, use the main site content (like design-styles-reference)
  const categoryContent = pageContent
    ? {
        title: pageContent.heading,
        description: pageContent.description,
        highlight: '',
        seoTitle: '',
        seoDescription: '',
      }
    : {
        title: tootedFallbackHeading,
        description: tootedFallbackDescription,
        highlight: '',
        seoTitle: '',
        seoDescription: '',
      }

  const getIcon = (iconName: string) => {
    const iconMap: Record<string, JSX.Element> = {
      'camera': (
        <svg className="h-6 w-6 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
      'shield': (
        <svg className="h-6 w-6 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
      'smile': (
        <svg className="h-6 w-6 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1m4 0h1m-6 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      'briefcase': (
        <svg className="h-6 w-6 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.608-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2-2v2m8 0H8m8 0a2 2 0 012 2v8a2 2 0 01-2 2H8a2 2 0 01-2-2V8a2 2 0 012-2z" />
        </svg>
      ),
      'gift': (
        <svg className="h-6 w-6 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2.5 2.5 0 110-5h14a2.5 2.5 0 110 5M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
        </svg>
      ),
      'truck': (
        <svg className="h-6 w-6 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
        </svg>
      )
    }

    return iconMap[iconName] || iconMap['shield']
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-white">
        <div className="container-custom py-16">
          <div className="animate-pulse space-y-6">
            <div className="h-8 w-40 rounded bg-line" />
            <div className="h-12 w-2/3 rounded bg-line" />
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="h-72 rounded-2xl bg-canvas" />
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="container-custom pb-14 pt-6 md:pb-16 md:pt-8">
        <WorkingBreadcrumb
          items={[
            { name: isLocalizedMarket() ? getFiUi().common.breadcrumbHome : 'Avaleht', url: SITE_URL },
            { name: isLocalizedMarket() ? getFiUi().common.breadcrumbProducts : 'Tooted', url: absolutePageUrl('/tooted') },
          ]}
        />

        <header className="mb-8 max-w-3xl md:mb-10">
          <p className="section-eyebrow">{isLocalizedMarket() ? getFiUi().catalog.catalogEyebrow : 'Kataloog'}</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-ink sm:text-4xl md:text-[2.5rem] md:leading-[1.1]">
            {categoryContent.highlight && categoryContent.title.includes(categoryContent.highlight) ? (
              <>
                {categoryContent.title.split(categoryContent.highlight)[0]}
                <span className="text-accent">{categoryContent.highlight}</span>
                {categoryContent.title.split(categoryContent.highlight)[1]}
              </>
            ) : (
              categoryContent.title
            )}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-ink-soft sm:text-lg">
            {categoryContent.description}
          </p>
        </header>

        <section className="mb-12 md:mb-14">
          <h2 className="mb-5 text-xl font-semibold tracking-tight text-ink sm:text-2xl">
            {isLocalizedMarket() ? getFiUi().catalog.categoriesHeading : 'Tootekategooriad'}
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4 md:gap-5">
            {categories.map((category) => (
              <Link
                key={category.id}
                href={category.link}
                className="card-lift group overflow-hidden rounded-2xl border border-line bg-canvas"
              >
                <div className="relative aspect-square overflow-hidden bg-[#f4f1ec]">
                  <SmartImage
                    src={category.image}
                    alt={category.name}
                    fill
                    sizes="(max-width: 640px) 50vw, 25vw"
                    quality={70}
                    objectFit="contain"
                    className="p-5 transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="border-t border-line px-4 py-4">
                  <h3 className="text-base font-semibold text-ink">{category.name}</h3>
                  {category.description ? (
                    <p className="mt-1 line-clamp-2 text-sm text-ink-soft">{category.description}</p>
                  ) : null}
                  <span className="mt-2 inline-block text-sm font-semibold text-accent">
                    {isLocalizedMarket() ? getFiUi().common.viewProductsArrow : 'Vaata tooteid →'}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className="mb-12 rounded-3xl border border-line bg-canvas px-5 py-8 md:mb-14 md:px-8 md:py-10">
          <p className="section-eyebrow">{isLocalizedMarket() ? getFiUi().catalog.guaranteesEyebrow : 'Usaldus'}</p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            {isLocalizedMarket() ? getFiUi().catalog.guaranteesHeading : 'Meie garantii'}
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-soft sm:text-base">
            {isLocalizedMarket()
              ? getFiUi().catalog.guaranteesDescription
              : 'Pakume kõrge kvaliteeti ja usaldusväärset teenindust igale kliendile.'}
          </p>
          {guarantees.length > 0 ? (
            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5">
              {guarantees.map((guarantee) => (
                <div key={guarantee.id} className="flex items-start gap-4 rounded-2xl border border-line bg-white/70 p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent">
                    {getIcon(guarantee.icon)}
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-ink">{guarantee.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-ink-soft">{guarantee.description}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="mt-6 text-sm text-muted">
              {isLocalizedMarket() ? getFiUi().catalog.guaranteesEmpty : 'Garantiiandmeid pole veel lisatud.'}
            </p>
          )}
        </section>
      </div>
    </div>
  )
}
