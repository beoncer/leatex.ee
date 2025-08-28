'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@supabase/supabase-js'

interface Product {
  id: string
  name: string
  description: string
  slug: string
  image_url?: string
  colors: string[]
  is_eco: boolean
  badges: string[]
  priority: number
}

export default function FeaturedProductsSection() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchFeaturedProducts() {
      try {
        const supabase = createClient(
          process.env.NEXT_PUBLIC_SUPABASE_URL!,
          process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
        )

        // First get popular products, then fetch their full details
        const { data: popularProducts, error: popularError } = await supabase
          .from('popular_products')
          .select('product_id')
          .order('priority', { ascending: false })
          .limit(6)

        if (popularError) {
          console.error('Error fetching popular products:', popularError)
          // Fallback to regular products if popular_products table fails
          const { data: fallbackProducts, error: fallbackError } = await supabase
            .from('products')
            .select('*')
            .order('priority', { ascending: false })
            .limit(6)

          if (fallbackError) {
            console.error('Error fetching fallback products:', fallbackError)
            setProducts([])
          } else {
            setProducts(fallbackProducts || [])
          }
        } else if (popularProducts && popularProducts.length > 0) {
          // Get the actual product details for popular products
          const productIds = popularProducts.map(p => p.product_id)
          const { data: productDetails, error: productError } = await supabase
            .from('products')
            .select('*')
            .in('id', productIds)
            .order('priority', { ascending: false })

          if (productError) {
            console.error('Error fetching product details:', productError)
            setProducts([])
          } else {
            // Sort by the order from popular_products
            const sortedProducts = productIds
              .map(id => productDetails?.find(p => p.id === id))
              .filter(Boolean) as Product[]
            setProducts(sortedProducts)
          }
        } else {
          // No popular products found, use regular products
          const { data: regularProducts, error: regularError } = await supabase
            .from('products')
            .select('*')
            .order('priority', { ascending: false })
            .limit(6)

          if (regularError) {
            console.error('Error fetching regular products:', regularError)
            setProducts([])
          } else {
            setProducts(regularProducts || [])
          }
        }
      } catch (error) {
        console.error('Error in featured products fetch:', error)
        setProducts([])
      } finally {
        setLoading(false)
      }
    }

    fetchFeaturedProducts()
  }, [])

  if (loading) {
    return (
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="animate-pulse">
            <div className="h-12 bg-gray-300 rounded mb-4 max-w-2xl mx-auto"></div>
            <div className="h-6 bg-gray-300 rounded mb-12 max-w-3xl mx-auto"></div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="bg-white rounded-2xl p-6">
                  <div className="h-48 bg-gray-300 rounded-lg mb-4"></div>
                  <div className="h-6 bg-gray-300 rounded mb-3"></div>
                  <div className="h-4 bg-gray-300 rounded mb-4"></div>
                  <div className="h-10 bg-gray-300 rounded"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="section-padding bg-gray-50">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Populaarsed tooted
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Vaata meie kõige populaarsemaid tooteid, mis on valitud meie klientide poolt.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <div key={product.id} className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 group hover:-translate-y-2">
              <div className="aspect-square bg-gray-200 overflow-hidden rounded-lg mb-4">
                {product.image_url ? (
                  <img 
                    src={product.image_url} 
                    alt={product.name}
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
              
              <div className="mb-4">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {product.name}
                </h3>
                <p className="text-gray-600 text-sm line-clamp-2">
                  {product.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 mb-4">
                {product.badges.map((badge, index) => (
                  <span 
                    key={index}
                    className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full"
                  >
                    {badge}
                  </span>
                ))}
                {product.is_eco && (
                  <span className="inline-block bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
                    Eco
                  </span>
                )}
              </div>

              <div className="flex items-center justify-between">
                <div className="flex gap-1">
                  {product.colors.slice(0, 3).map((color, index) => (
                    <div 
                      key={index}
                      className="w-4 h-4 rounded-full border-2 border-white shadow-sm"
                      style={{ backgroundColor: color }}
                      title={color}
                    />
                  ))}
                  {product.colors.length > 3 && (
                    <span className="text-xs text-gray-500 ml-1">
                      +{product.colors.length - 3}
                    </span>
                  )}
                </div>
                
                <a 
                  href={`/tooted/${product.slug}`}
                  className="btn-primary text-sm px-4 py-2"
                >
                  Vaata toodet
                </a>
              </div>
            </div>
          ))}
        </div>

        {products.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">
              Hetkel pole populaarseid tooteid saadaval.
            </p>
          </div>
        )}
      </div>
    </section>
  )
}
