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
      <section className="bg-gray-50 py-12 md:py-16">
        <div className="max-w-screen-2xl mx-auto w-full px-4 md:px-8 xl:px-20">
          <div className="animate-pulse">
            <div className="h-12 bg-gray-300 rounded mb-4 max-w-2xl mx-auto"></div>
            <div className="h-6 bg-gray-300 rounded mb-12 max-w-3xl mx-auto"></div>
                         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
               {[...Array(4)].map((_, i) => (
                 <div key={i} className="bg-gray-200 h-80 rounded"></div>
               ))}
             </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="bg-gray-50 py-12 md:py-16 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-64 h-64 bg-[#ea384c] rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#d32f3f] rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-screen-2xl mx-auto w-full px-4 md:px-8 xl:px-20 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-[#ea384c]/10 text-[#ea384c] rounded-full text-sm font-medium mb-4">
            <span className="w-2 h-2 bg-[#ea384c] rounded-full mr-2"></span>
            Populaarsed tooted
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-left mb-8 md:mb-12">
            Populaarsed tooted
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Vaata meie kõige populaarsemaid tooteid, mis on valitud meie klientide poolt.
          </p>
        </div>

        {products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
            {products.map((product) => (
              <div key={product.id} className="group">
                                                 <div className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200 h-full flex flex-col">
                   <div className="p-4 flex-1 flex flex-col">
                                         {/* Product Image */}
                     <div className="aspect-square w-full relative overflow-hidden bg-gray-100 block mb-3">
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
                          <div className="w-full h-full bg-gradient-to-br from-[#ea384c]/10 to-[#d32f3f]/10 flex items-center justify-center hidden">
                            <svg className="h-16 w-16 text-[#ea384c]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                            </svg>
                          </div>
                        </>
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-[#ea384c]/10 to-[#d32f3f]/10 flex items-center justify-center">
                          <svg className="h-16 w-16 text-[#ea384c]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                          </svg>
                        </div>
                      )}
                    </div>
                    
                                                             {/* Product Info */}
                     <div className="mb-3">
                       <h3 className="text-lg font-semibold mb-2 line-clamp-2">{product.name}</h3>
                       <p className="text-gray-600 text-sm mb-3 flex-grow">
                         {product.description 
                           ? product.description.split(' ').slice(0, 8).join(' ') + (product.description.split(' ').length > 8 ? '...' : '')
                           : ''
                         }
                       </p>
                     </div>

                                         {/* Colors */}
                     {product.colors && product.colors.length > 0 && (
                       <div className="flex gap-1 mb-2 flex-wrap mt-auto">
                         {product.colors.slice(0, 5).map((color, index) => (
                           <div
                             key={index}
                             className="w-4 h-4 rounded-full border border-gray-300 shadow-sm"
                             style={{ backgroundColor: color }}
                             title={color}
                           />
                         ))}
                         {product.colors.length > 5 && (
                           <div className="w-4 h-4 rounded-full bg-gray-200 border border-gray-300 flex items-center justify-center text-xs text-gray-600">
                             +{product.colors.length - 5}
                           </div>
                         )}
                       </div>
                     )}

                     {/* Price */}
                     <div className="mb-3">
                       <p className="text-[#ea384c] font-medium">
                         Alates €{(Math.random() * 0.5 + 0.2).toFixed(2)}
                       </p>
                     </div>

                                                             {/* CTA */}
                     <div className="flex gap-2 mt-auto pt-2">
                      <a 
                        href={`/tooted/${product.slug}`}
                        className="border border-gray-300 text-gray-700 hover:bg-gray-50 px-3 py-2 rounded text-sm flex-1 text-center"
                      >
                        Vaata lähemalt
                      </a>
                      <a 
                        href={`/inquiry?product=${product.id}`}
                        className="bg-[#ea384c] text-white px-3 py-2 rounded text-sm flex-1 text-center hover:bg-[#d32f3f]"
                      >
                        Küsi pakkumist
                      </a>
                    </div>
                  </div>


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
                         <div className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-[#ea384c] to-[#d32f3f] text-white rounded-2xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300">
              <span className="mr-3">Kas soovid kõiki tooteid näha?</span>
                              <a href="/tooted" className="bg-white text-[#ea384c] px-4 py-2 rounded-lg font-medium hover:bg-gray-50 transition-colors duration-200">
                Vaata kõiki
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
