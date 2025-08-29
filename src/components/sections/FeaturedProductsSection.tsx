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
  color_images?: Record<string, string> // Added for new helper function
  main_color?: string // Added for new helper function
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

        // First, get the popular product IDs from popular_products table
        const { data: popularProductIds, error: popularError } = await supabase
          .from('popular_products')
          .select('product_id')
          .limit(4)

        if (popularError) {
          console.error('Error fetching popular product IDs:', popularError)
          // Fallback: try to get products directly
          const { data: fallbackProducts, error: fallbackError } = await supabase
            .from('products')
            .select('*')
            .limit(4)

          if (fallbackError) {
            console.error('Error fetching fallback products:', fallbackError)
            setProducts([])
          } else {
            setProducts(fallbackProducts || [])
          }
        } else if (popularProductIds && popularProductIds.length > 0) {
          // Get the actual product details for the popular product IDs
          const productIds = popularProductIds.map(p => p.product_id)
          
          const { data: productsData, error: productsError } = await supabase
            .from('products')
            .select('*')
            .in('id', productIds)

          if (productsError) {
            console.error('Error fetching product details:', productsError)
            setProducts([])
          } else {
            // Sort products by the order from popular_products table
            const sortedProducts = productIds
              .map(id => productsData?.find(p => p.id === id))
              .filter(Boolean) as Product[]
            
            setProducts(sortedProducts)
          }
        } else {
          // No popular products found, try to get any products
          const { data: anyProducts, error: anyError } = await supabase
            .from('products')
            .select('*')
            .limit(4)

          if (anyError) {
            console.error('Error fetching any products:', anyError)
            setProducts([])
          } else {
            setProducts(anyProducts || [])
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

  // Helper function to get the correct product image from color_images column
  const getProductImage = (product: Product): string | null => {
    // Access the color_images object directly (Supabase converts JSON to object)
    if (product.color_images && product.main_color) {
      try {
        // color_images is already an object, no need to parse
        const colorImages = product.color_images as Record<string, string>
        // Use main_color as the key to get the corresponding image URL
        const imageUrl = colorImages[product.main_color]
        if (imageUrl) {
          return imageUrl
        }
      } catch (error) {
        console.error('Error accessing color_images:', error)
      }
    }
    
    // Fallback to image_url if color_images access fails
    if (product.image_url) {
      return product.image_url
    }
    
    // No image available
    return null
  }

  if (loading) {
    return (
      <section className="section-padding bg-gradient-to-br from-gray-50 to-green-50">
        <div className="container-custom">
          <div className="animate-pulse">
            <div className="h-12 bg-gray-300 rounded mb-4 max-w-2xl mx-auto"></div>
            <div className="h-6 bg-gray-300 rounded mb-12 max-w-3xl mx-auto"></div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="bg-white rounded-3xl p-6 shadow-lg">
                  <div className="h-48 bg-gray-300 rounded-2xl mb-4"></div>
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
    <section className="section-padding bg-gradient-to-br from-gray-50 to-green-50 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-64 h-64 bg-green-400 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-400 rounded-full blur-3xl"></div>
      </div>

      <div className="container-custom relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-medium mb-4">
            <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
            Populaarsed tooted
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Populaarsed tooted
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Vaata meie kõige populaarsemaid tooteid, mis on valitud meie klientide poolt.
          </p>
        </div>

        {products.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map((product) => (
              <div key={product.id} className="group">
                <div className="bg-white rounded-3xl p-6 shadow-lg hover:shadow-2xl transition-all duration-500 group-hover:-translate-y-3 border border-gray-100 relative overflow-hidden">
                  {/* Background accent */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-green-50 to-blue-50 rounded-full -translate-y-16 translate-x-16 opacity-60 group-hover:opacity-80 transition-opacity duration-500"></div>
                  
                  <div className="relative z-10">
                    {/* Product Image */}
                    <div className="aspect-square bg-gradient-to-br from-gray-50 to-green-100 overflow-hidden rounded-2xl mb-6 group-hover:scale-105 transition-transform duration-500 shadow-lg">
                      {getProductImage(product) ? (
                        <>
                          <img 
                            src={getProductImage(product)!} 
                            alt={product.name}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              // Fallback if image fails to load
                              const target = e.target as HTMLImageElement
                              target.style.display = 'none'
                              target.nextElementSibling?.classList.remove('hidden')
                            }}
                          />
                          <div className="w-full h-full bg-gradient-to-br from-green-100 to-blue-200 flex items-center justify-center hidden">
                            <svg className="h-16 w-16 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                            </svg>
                          </div>
                        </>
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-green-100 to-blue-200 flex items-center justify-center">
                          <svg className="h-16 w-16 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                          </svg>
                        </div>
                      )}
                    </div>
                    
                    {/* Product Info */}
                    <div className="mb-6">
                                              <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-green-600 transition-colors duration-300">
                        {product.name}
                      </h3>
                      <p className="text-gray-600 text-sm leading-relaxed line-clamp-2">
                        {product.description}
                      </p>
                    </div>

                    {/* Badges */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {product.badges && product.badges.map((badge, index) => (
                        <span 
                          key={index}
                          className="inline-block bg-gradient-to-r from-green-100 to-blue-100 text-green-800 text-xs px-3 py-1 rounded-full font-medium border border-green-200"
                        >
                          {badge}
                        </span>
                      ))}
                      {product.is_eco && (
                        <span className="inline-block bg-gradient-to-r from-green-100 to-emerald-100 text-green-800 text-xs px-3 py-1 rounded-full font-medium border border-green-200">
                          🌱 Eco
                        </span>
                      )}
                    </div>

                    {/* Colors and CTA */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-gray-500 font-medium">Värvid:</span>
                        <div className="flex gap-1">
                          {product.colors && product.colors.slice(0, 3).map((color, index) => (
                            <div 
                              key={index}
                              className="w-5 h-5 rounded-full border-2 border-white shadow-sm ring-1 ring-gray-200"
                              style={{ backgroundColor: color }}
                              title={color}
                            />
                          ))}
                          {product.colors && product.colors.length > 3 && (
                            <span className="text-xs text-gray-500 ml-1">
                              +{product.colors.length - 3}
                            </span>
                          )}
                        </div>
                      </div>
                      
                      <a 
                        href={`/tooted/${product.slug}`}
                        className="bg-gradient-to-r from-green-600 to-blue-600 text-white px-5 py-2.5 rounded-xl text-sm font-medium hover:from-green-700 hover:to-blue-700 transition-all duration-300 transform group-hover:scale-105 shadow-lg"
                      >
                        Vaata toodet
                      </a>
                    </div>
                  </div>

                  {/* Hover effect border */}
                  <div className="absolute inset-0 rounded-3xl border-2 border-transparent group-hover:border-green-200 transition-all duration-500"></div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="bg-white rounded-3xl p-12 shadow-lg border border-gray-100">
              <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="h-10 w-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Hetkel pole populaarseid tooteid saadaval
              </h3>
              <p className="text-gray-600 mb-6">
                Vaata meie kõiki tooteid või võta meiega ühendust
              </p>
              <div className="flex gap-4 justify-center">
                <a href="/tooted" className="btn-primary">
                  Vaata kõiki tooteid
                </a>
                <a href="/contact" className="btn-secondary">
                  Võta ühendust
                </a>
              </div>
            </div>
          </div>
        )}

        {/* Bottom CTA */}
        {products.length > 0 && (
          <div className="text-center mt-16">
            <div className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-green-500 to-blue-600 text-white rounded-2xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300">
              <span className="mr-3">Kas soovid kõiki tooteid näha?</span>
                              <a href="/tooted" className="bg-white text-green-600 px-4 py-2 rounded-lg font-medium hover:bg-gray-50 transition-colors duration-200">
                Vaata kõiki
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
