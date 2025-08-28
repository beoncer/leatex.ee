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
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Meie tooted
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Avasta meie põhjalik valik trükiteenuseid, mis on loodud rahuldama kõiki teie ärivajadusi.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((category, index) => (
            <div key={index} className="text-center group">
              <a href={category.link} className="block">
                <div className="bg-gray-50 rounded-2xl p-6 hover:bg-gray-100 transition-all duration-300 group-hover:-translate-y-2">
                  <div className="aspect-square bg-gray-200 overflow-hidden rounded-lg mb-4">
                    {category.image ? (
                      <img 
                        src={category.image} 
                        alt={category.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-blue-100 to-indigo-200 flex items-center justify-center">
                        <svg className="h-16 w-16 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                        </svg>
                      </div>
                    )}
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    {category.name}
                  </h3>
                  <span className="inline-block bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors duration-200">
                    {category.buttonText}
                  </span>
                </div>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
