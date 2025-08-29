'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@supabase/supabase-js'

interface ProductCategory {
  name: string
  image: string
  link: string
  buttonText: string
}

export default function ProductCategoriesSection() {
  const [categories, setCategories] = useState<ProductCategory[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchCategories() {
      try {
        const supabase = createClient(
          process.env.NEXT_PUBLIC_SUPABASE_URL!,
          process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
        )

        // Fetch the actual category content from your database
        const { data: category1Name } = await supabase
          .from('website_content')
          .select('value')
          .eq('key', 'product_category_1_name')
          .single()

        const { data: category1Image } = await supabase
          .from('website_content')
          .select('value')
          .eq('key', 'product_category_1_image')
          .single()

        const { data: category1Link } = await supabase
          .from('website_content')
          .select('link')
          .eq('key', 'product_category_1_link')
          .single()

        const { data: category1Button } = await supabase
          .from('website_content')
          .select('value')
          .eq('key', 'product_category_1_button')
          .single()

        const { data: category2Name } = await supabase
          .from('website_content')
          .select('value')
          .eq('key', 'product_category_2_name')
          .single()

        const { data: category2Image } = await supabase
          .from('website_content')
          .select('value')
          .eq('key', 'product_category_2_image')
          .single()

        const { data: category2Link } = await supabase
          .from('website_content')
          .select('link')
          .eq('key', 'product_category_2_link')
          .single()

        const { data: category2Button } = await supabase
          .from('website_content')
          .select('value')
          .eq('key', 'product_category_2_button')
          .single()

        const { data: category3Name } = await supabase
          .from('website_content')
          .select('value')
          .eq('key', 'product_category_3_name')
          .single()

        const { data: category3Image } = await supabase
          .from('website_content')
          .select('value')
          .eq('key', 'product_category_3_image')
          .single()

        const { data: category3Link } = await supabase
          .from('website_content')
          .select('link')
          .eq('key', 'product_category_3_link')
          .single()

        const { data: category3Button } = await supabase
          .from('website_content')
          .select('value')
          .eq('key', 'product_category_3_button')
          .single()

        const { data: category4Name } = await supabase
          .from('website_content')
          .select('value')
          .eq('key', 'product_category_4_name')
          .single()

        const { data: category4Image } = await supabase
          .from('website_content')
          .select('value')
          .eq('key', 'product_category_4_image')
          .single()

        const { data: category4Link } = await supabase
          .from('website_content')
          .select('link')
          .eq('key', 'product_category_4_link')
          .single()

        const { data: category4Button } = await supabase
          .from('website_content')
          .select('value')
          .eq('key', 'product_category_4_button')
          .single()

        // Use the real content from your database
        setCategories([
          {
            name: category1Name?.value || 'Riidest kotid',
            image: category1Image?.value || '',
            link: category1Link?.link || '/riidest-kotid',
            buttonText: category1Button?.value || 'Vaata tooteid'
          },
          {
            name: category2Name?.value || 'Paberkotid',
            image: category2Image?.value || '',
            link: category2Link?.link || '/paberkotid',
            buttonText: category2Button?.value || 'Vaata tooteid'
          },
          {
            name: category3Name?.value || 'Nööriga kotid',
            image: category3Image?.value || '',
            link: category3Link?.link || '/nooriga-kotid',
            buttonText: category3Button?.value || 'Vaata tooteid'
          },
          {
            name: category4Name?.value || 'Sussikotid',
            image: category4Image?.value || '',
            link: category4Link?.link || '/sussikotid',
            buttonText: category4Button?.value || 'Vaata tooteid'
          }
        ])
      } catch (error) {
        console.error('Error in categories fetch:', error)
        // Use fallback content in Estonian
        setCategories([
          {
            name: 'Riidest kotid',
            image: '',
            link: '/riidest-kotid',
            buttonText: 'Vaata tooteid'
          },
          {
            name: 'Paberkotid',
            image: '',
            link: '/paberkotid',
            buttonText: 'Vaata tooteid'
          },
          {
            name: 'Nööriga kotid',
            image: '',
            link: '/nooriga-kotid',
            buttonText: 'Vaata tooteid'
          },
          {
            name: 'Sussikotid',
            image: '',
            link: '/sussikotid',
            buttonText: 'Vaata tooteid'
          }
        ])
      } finally {
        setLoading(false)
      }
    }

    fetchCategories()
  }, [])

  const getCategoryIcon = (categoryName: string) => {
    const name = categoryName.toLowerCase()
    if (name.includes('riidest') || name.includes('puuvilla')) {
      return (
        <svg className="h-12 w-12 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
        </svg>
      )
    } else if (name.includes('paber')) {
      return (
        <svg className="h-12 w-12 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      )
    } else if (name.includes('nööriga') || name.includes('nooriga')) {
      return (
        <svg className="h-12 w-12 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      )
    } else {
      return (
        <svg className="h-12 w-12 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
        </svg>
      )
    }
  }

  if (loading) {
    return (
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="animate-pulse">
            <div className="h-12 bg-gray-300 rounded mb-4 max-w-2xl mx-auto"></div>
            <div className="h-6 bg-gray-300 rounded mb-12 max-w-3xl mx-auto"></div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="text-center">
                  <div className="h-32 bg-gray-300 rounded-lg mb-4"></div>
                  <div className="h-6 bg-gray-300 rounded mb-3"></div>
                  <div className="h-4 bg-gray-300 rounded"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="section-padding bg-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-3">
        <div className="absolute top-20 right-10 w-64 h-64 bg-green-200 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-blue-200 rounded-full blur-3xl"></div>
      </div>

      <div className="container-custom relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-medium mb-4">
            <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
            Tootekategooriad
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Meie tooted
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Avasta meie põhjalik valik trükiteenuseid, mis on loodud rahuldama kõiki teie ärivajadusi.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((category, index) => (
            <div key={index} className="group">
              <a href={category.link} className="block">
                <div className="bg-white rounded-3xl p-6 hover:bg-gradient-to-br hover:from-blue-50 hover:to-indigo-50 transition-all duration-500 group-hover:-translate-y-3 shadow-lg hover:shadow-2xl border border-gray-100 relative overflow-hidden">
                  {/* Background accent */}
                  <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-full -translate-y-12 translate-x-12 opacity-60 group-hover:opacity-80 transition-opacity duration-500"></div>
                  
                  <div className="relative z-10">
                    <div className="aspect-square bg-gradient-to-br from-gray-50 to-blue-100 overflow-hidden rounded-2xl mb-6 group-hover:scale-105 transition-transform duration-500 shadow-lg">
                      {category.image ? (
                        <img 
                          src={category.image} 
                          alt={category.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-blue-100 to-indigo-200 flex items-center justify-center">
                          {getCategoryIcon(category.name)}
                        </div>
                      )}
                    </div>
                    
                    <h3 className="text-xl font-semibold text-gray-900 mb-4 text-center group-hover:text-blue-600 transition-colors duration-300">
                      {category.name}
                    </h3>
                    
                    <div className="text-center">
                      <span className="inline-block bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-3 rounded-xl text-sm font-medium hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 transform group-hover:scale-105 shadow-lg">
                        {category.buttonText}
                      </span>
                    </div>
                  </div>

                  {/* Hover effect border */}
                  <div className="absolute inset-0 rounded-3xl border-2 border-transparent group-hover:border-blue-200 transition-all duration-500"></div>
                </div>
              </a>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-green-500 to-blue-600 text-white rounded-2xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300">
            <span className="mr-3">Kas soovid kõiki tooteid näha?</span>
            <a href="/tooted" className="bg-white text-blue-600 px-4 py-2 rounded-lg font-medium hover:bg-gray-50 transition-colors duration-200">
              Vaata kõiki
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
