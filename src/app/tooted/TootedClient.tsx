'use client'

import { useState, useEffect } from 'react'
import { SITE_URL, absolutePageUrl } from '@/lib/site'
import { supabase } from '@/lib/supabase'
import Link from 'next/link'
import WorkingBreadcrumb from '@/components/ui/WorkingBreadcrumb'
import SmartImage from '@/components/ui/SmartImage'
import { getFiUi, isLocalizedMarket } from '@/lib/market'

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

interface BlogPost {
  id: string
  title: string
  excerpt: string
  image_url: string
  read_time: string
  created_at: string
}

interface PageContent {
  heading: string
  description: string
  blog_section_title: string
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
  initialBlogPosts?: BlogPost[]
}

export default function TootedClient({
  initialPageContent,
  initialCategories = [],
  initialGuarantees = [],
  initialBlogPosts = [],
}: TootedClientProps) {
  const [categories, setCategories] = useState<ProductCategory[]>(initialCategories)
  const [guarantees, setGuarantees] = useState<Guarantee[]>(initialGuarantees)
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>(initialBlogPosts)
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
        const { data: contentData } = await supabase.from('website_content').select('*')

        if (contentData) {
          const contentObj: Record<string, string> = {}
          contentData.forEach((row: any) => {
            contentObj[row.key] = row.value || row.link
          })

          setPageContent({
            heading: contentObj.tooted_page_heading || 'Meie tooted',
            description:
              contentObj.tooted_page_description ||
              'Vali keskkonnasõbralikud paberkotid ja kvaliteetsed puuvillakotid, mis sobivad ideaalselt ärikingitusteks, poekottideks ja reklaamiks.',
            blog_section_title: contentObj.tooted_blog_section_title || 'Blogi artiklid',
          })

          setCategories([
            {
              id: 'cotton_bag',
              name: contentObj.product_category_1_name || 'Riidest kotid',
              image: '/categories/riidest-kotid.png',
              link: '/riidest-kotid',
              description: contentObj.product_category_1_description || 'Kvaliteetsed puuvillakotid sinu brändile',
            },
            {
              id: 'paper_bag',
              name: contentObj.product_category_2_name || 'Paberkotid',
              image: '/categories/paberkotid.png',
              link: '/paberkotid',
              description: contentObj.product_category_2_description || 'Keskkonnasõbralikud paberkotid',
            },
            {
              id: 'drawstring_bag',
              name: contentObj.product_category_3_name || 'Nööriga kotid',
              image: '/categories/nooriga-kotid.png',
              link: '/nooriga-kotid',
              description: contentObj.product_category_3_description || 'Mugavad nööriga kotid',
            },
            {
              id: 'shoebag',
              name: contentObj.product_category_4_name || 'Sussikotid',
              image: '/categories/sussikotid.png',
              link: '/sussikotid',
              description: contentObj.product_category_4_description || 'Elegantsed sussikotid',
            },
          ])
        }

        const { data: guaranteesData } = await supabase.from('guarantees').select('*').order('id')
        if (guaranteesData) setGuarantees(guaranteesData)

        const { data: blogData } = await supabase
          .from('featured_blog_posts')
          .select('*')
          .order('created_at', { ascending: false })
          .limit(3)
        if (blogData) setBlogPosts(blogData)

        const { data: productPagesData } = await supabase
          .from('website_content')
          .select('key, value')
          .eq('page', 'product_pages')

        if (productPagesData) {
          const content: Record<string, ProductPageContent> = {}
          productPagesData.forEach((row: any) => {
            const keyParts = row.key.split('_')
            const field = keyParts.pop()
            const categoryId = keyParts.join('_')
            if (!content[categoryId]) content[categoryId] = {} as ProductPageContent
            content[categoryId][field as keyof ProductPageContent] = row.value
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

  // Helper function to get category content (like design-styles-reference)
  const getCategoryContent = (categoryId: string) => {
    const content = productPageContent[categoryId] || {}
    return {
      title: content.title || 'Meie tooted',
      description: content.description || 'Vali keskkonnasõbralikud paberkotid ja kvaliteetsed puuvillakotid, mis sobivad ideaalselt ärikingitusteks, poekottideks ja reklaamiks.',
      highlight: content.highlight || '',
      seoTitle: content.seo_title || '',
      seoDescription: content.seo_description || ''
    }
  }

  // For the main /tooted page, use the main site content (like design-styles-reference)
  const categoryContent = pageContent ? {
    title: pageContent.heading,
    description: pageContent.description,
    highlight: '',
    seoTitle: '',
    seoDescription: ''
  } : {
    title: 'Meie tooted',
    description: 'Vali keskkonnasõbralikud paberkotid ja kvaliteetsed puuvillakotid, mis sobivad ideaalselt ärikingitusteks, poekottideks ja reklaamiks.',
    highlight: '',
    seoTitle: '',
    seoDescription: ''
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

        {process.env.NEXT_PUBLIC_SHOW_BLOG === 'true' && (
          <section>
            <p className="section-eyebrow">Blogi</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
              {pageContent?.blog_section_title || 'Blogi artiklid'}
            </h2>
            {blogPosts.length > 0 ? (
              <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
                {blogPosts.map((article) => (
                  <article key={article.id} className="card-lift overflow-hidden rounded-2xl border border-line bg-white">
                    <div className="aspect-[16/10] overflow-hidden bg-canvas">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={article.image_url} alt={article.title} className="h-full w-full object-cover" />
                    </div>
                    <div className="p-5">
                      <h3 className="text-base font-semibold text-ink">{article.title}</h3>
                      <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-ink-soft">{article.excerpt}</p>
                      <div className="mt-4 flex items-center justify-between">
                        <span className="text-xs text-muted">{article.read_time} lugemist</span>
                        <Link href={`/blogi/${article.id}`} className="text-sm font-semibold text-accent hover:text-accent-hover">
                          Loe edasi →
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <p className="mt-6 text-sm text-muted">Blogi artikleid pole veel lisatud.</p>
            )}
          </section>
        )}
      </div>
    </div>
  )
}
