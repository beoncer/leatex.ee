'use client'

import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'
import Link from 'next/link'
import WorkingBreadcrumb from '@/components/ui/WorkingBreadcrumb'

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

export default function TootedClient() {
  const [categories, setCategories] = useState<ProductCategory[]>([])
  const [guarantees, setGuarantees] = useState<Guarantee[]>([])
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([])
  const [pageContent, setPageContent] = useState<PageContent | null>(null)
  const [productPageContent, setProductPageContent] = useState<Record<string, ProductPageContent>>({})
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchPageData() {
      try {
        // Fetch ALL site content (like reference project does)
        const { data: contentData } = await supabase
          .from('website_content')
          .select('*')

        if (contentData) {
          // Convert to object format like reference project
          const contentObj: Record<string, string> = {}
          contentData.forEach((row: any) => {
            contentObj[row.key] = row.value || row.link
          })
          
          // Set page content using the same keys as reference project
          setPageContent({
            heading: contentObj.tooted_page_heading || 'Meie tooted',
            description: contentObj.tooted_page_description || 'Vali keskkonnasõbralikud paberkotid ja kvaliteetsed puuvillakotid, mis sobivad ideaalselt ärikingitusteks, poekottideks ja reklaamiks.',
            blog_section_title: contentObj.tooted_blog_section_title || 'Blogi artiklid'
          })

          // Set product categories using the same images as main page
          const categoriesList: ProductCategory[] = [
            {
              id: 'cotton_bag',
              name: contentObj.product_category_1_name || 'Riidest kotid',
              image: contentObj.product_category_1_image || '/placeholder-cotton.jpg',
              link: '/riidest-kotid',
              description: contentObj.product_category_1_description || 'Kvaliteetsed puuvillakotid sinu brändile'
            },
            {
              id: 'paper_bag',
              name: contentObj.product_category_2_name || 'Paberkotid',
              image: contentObj.product_category_2_image || '/placeholder-paper.jpg',
              link: '/paberkotid',
              description: contentObj.product_category_2_description || 'Keskkonnasõbralikud paberkotid'
            },
            {
              id: 'drawstring_bag',
              name: contentObj.product_category_3_name || 'Nööriga kotid',
              image: contentObj.product_category_3_image || '/placeholder-drawstring.jpg',
              link: '/nooriga-kotid',
              description: contentObj.product_category_3_description || 'Mugavad nööriga kotid'
            },
            {
              id: 'shoebag',
              name: contentObj.product_category_4_name || 'Sussikotid',
              image: contentObj.product_category_4_image || '/placeholder-shoe.jpg',
              link: '/sussikotid',
              description: contentObj.product_category_4_description || 'Elegantsed sussikotid'
            }
          ]
          
          setCategories(categoriesList)
        }

        // Fetch guarantees
        const { data: guaranteesData } = await supabase
          .from('guarantees')
          .select('*')
          .order('id')

        if (guaranteesData) {
          setGuarantees(guaranteesData)
        }

        // Fetch featured blog posts
        const { data: blogData } = await supabase
          .from('featured_blog_posts')
          .select('*')
          .order('created_at', { ascending: false })
          .limit(3)

        if (blogData) {
          setBlogPosts(blogData)
        }

        // Fetch dynamic content for product pages (like design-styles-reference)
        const { data: productPagesData } = await supabase
          .from("website_content")
          .select("key, value")
          .eq("page", "product_pages")
        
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
  }, [])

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
        <svg className="h-6 w-6 text-[#ea384c]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
      'shield': (
        <svg className="h-6 w-6 text-[#ea384c]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
      'smile': (
        <svg className="h-6 w-6 text-[#ea384c]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1m4 0h1m-6 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      'briefcase': (
        <svg className="h-6 w-6 text-[#ea384c]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.608-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2-2v2m8 0H8m8 0a2 2 0 012 2v8a2 2 0 01-2 2H8a2 2 0 01-2-2V8a2 2 0 012-2z" />
        </svg>
      ),
      'gift': (
        <svg className="h-6 w-6 text-[#ea384c]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2.5 2.5 0 110-5h14a2.5 2.5 0 110 5M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
        </svg>
      ),
      'truck': (
        <svg className="h-6 w-6 text-[#ea384c]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
        </svg>
      )
    }

    return iconMap[iconName] || iconMap['shield']
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-screen-2xl mx-auto w-full px-4 md:px-8 xl:px-20 py-16">
          <div className="animate-pulse">
            <div className="h-12 bg-gray-200 rounded w-1/3 mb-6 mx-auto"></div>
            <div className="h-6 bg-gray-200 rounded w-2/3 mb-16 mx-auto"></div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mb-16">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="bg-gray-200 h-80 rounded"></div>
              ))}
            </div>
            <div className="h-12 bg-gray-200 rounded w-1/4 mb-6 mx-auto"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="bg-gray-200 h-20 rounded"></div>
              ))}
            </div>
            <div className="h-12 bg-gray-200 rounded w-1/4 mb-6 mx-auto"></div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="bg-gray-200 h-64 rounded"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-screen-2xl mx-auto w-full px-4 md:px-8 xl:px-20">
        
        {/* Breadcrumb Navigation */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-6">
          <WorkingBreadcrumb 
            items={[
              { name: 'Avaleht', url: 'https://leatex.ee' },
              { name: 'Tooted', url: 'https://leatex.ee/tooted' }
            ]}
          />
        </div>
        
        {/* Hero Section - matching design-styles-reference */}
        <section className="py-8 md:py-16 text-center px-6 sm:px-8 md:px-12">
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-900 mb-6 leading-tight break-words">
            {categoryContent.highlight && categoryContent.title.includes(categoryContent.highlight) ? (
              <>
                {categoryContent.title.split(categoryContent.highlight)[0]}
                <span className="text-[#ea384c]">{categoryContent.highlight}</span>
                {categoryContent.title.split(categoryContent.highlight)[1]}
              </>
            ) : categoryContent.title}
          </h1>
          <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-600 max-w-none sm:max-w-2xl md:max-w-3xl mx-auto leading-relaxed">
            {categoryContent.description}
          </p>
        </section>

        {/* Product Categories Grid */}
        <section className="mb-16 md:mb-20">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {categories.map((category) => (
              <Link 
                key={category.id} 
                href={category.link}
                className="group text-center hover:transform hover:scale-105 transition-all duration-200 block"
              >
                {/* Mobile Layout: Title and Button Above Image */}
                <div className="md:hidden mb-3">
                  <h3 className="text-lg font-semibold mb-1 text-gray-900">
                    {category.name}
                  </h3>
                  {category.description && (
                    <p className="text-sm text-gray-600 mb-2">
                      {category.description}
                    </p>
                  )}
                  <span className="text-sm text-[#ea384c] font-medium">
                    Vaata tooteid →
                  </span>
                </div>

                {/* Image */}
                <div className="h-64 md:h-80 mb-3 overflow-hidden rounded-lg shadow-sm group-hover:shadow-md transition-shadow cursor-pointer">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                  />
                </div>

                {/* Desktop Layout: Title and Button Below Image */}
                <div className="hidden md:block">
                  <h3 className="text-lg md:text-xl font-semibold mb-2 text-gray-900">
                    {category.name}
                  </h3>
                  {category.description && (
                    <p className="text-sm md:text-base text-gray-600 mb-2">
                      {category.description}
                    </p>
                  )}
                  <span className="text-sm md:text-base text-[#ea384c] font-medium">
                    Vaata tooteid →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Guarantees Section */}
        <section className="mb-16 md:mb-20">
          <div className="bg-white rounded-lg shadow-sm p-6 md:p-8">
            <div className="text-center mb-10">
              <h2 className="text-2xl sm:text-3xl font-bold mb-4 text-gray-900">
                Meie garantii
              </h2>
              <p className="text-gray-600 max-w-4xl mx-auto">
                Pakume kõrge kvaliteeti ja usaldusväärset teenindust igale kliendile
              </p>
            </div>
            {guarantees.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                {guarantees.map((guarantee, index) => (
                  <div key={guarantee.id} className="flex items-start gap-4">
                    <div className="bg-[#ea384c]/10 p-3 rounded-full flex-shrink-0">
                      {getIcon(guarantee.icon)}
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-2 text-gray-900">
                        {guarantee.title}
                      </h3>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        {guarantee.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-gray-500">Garantiiandmeid pole veel lisatud.</p>
              </div>
            )}
          </div>
        </section>

        {/* Blog Articles Section - Conditionally rendered */}
        {process.env.NEXT_PUBLIC_SHOW_BLOG === 'true' && (
          <section className="mb-16 md:mb-20">
            <h2 className="text-2xl sm:text-3xl font-bold mb-8 text-gray-900 text-center">
              {pageContent?.blog_section_title || 'Blogi artiklid'}
            </h2>
            {blogPosts.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {blogPosts.map((article) => (
                  <div key={article.id} className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow">
                    <div className="h-48 overflow-hidden">
                      <img 
                        src={article.image_url}
                        alt={article.title}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-6">
                      <h3 className="text-lg font-semibold mb-2 text-gray-900">
                        {article.title}
                      </h3>
                      <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                        {article.excerpt}
                      </p>
                      <div className="flex justify-between items-center">
                        <span className="text-xs text-gray-500">
                          {article.read_time} lugemist
                        </span>
                        <Link 
                          href={`/blog/${article.id}`}
                          className="text-[#ea384c] hover:text-[#d32f3f] text-sm font-medium transition-colors"
                        >
                          Loe edasi →
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-gray-500">Blogi artikleid pole veel lisatud.</p>
              </div>
            )}
          </section>
        )}

      </div>
    </div>
  )
}
