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
  color_images?: Record<string, string>
  main_color?: string
  base_price?: number
  type?: string
}

export default function FeaturedProductsSection() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [pricingData, setPricingData] = useState<Record<string, any[]>>({})

  // Fetch pricing data for all product categories
  const fetchPricingData = async () => {
    try {
      const supabase = createClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      )

      // Fetch category quantity multipliers
      const { data: categoryMultipliers, error: multipliersError } = await supabase
        .from('category_quantity_multipliers')
        .select('*')
        .order('product_type, quantity_range_start')

      if (multipliersError) {
        console.error('Error fetching category multipliers:', multipliersError)
      } else {
        // Group multipliers by product type
        const groupedMultipliers: Record<string, any[]> = {}
        categoryMultipliers?.forEach(item => {
          if (!groupedMultipliers[item.product_type]) {
            groupedMultipliers[item.product_type] = []
          }
          groupedMultipliers[item.product_type].push(item)
        })
        setPricingData(groupedMultipliers)
      }
    } catch (error) {
      console.error('Error fetching pricing data:', error)
    }
  }

  useEffect(() => {
    async function fetchData() {
      try {
        const supabase = createClient(
          process.env.NEXT_PUBLIC_SUPABASE_URL!,
          process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
        )

        // Fetch both products and pricing data
        const [productsResult, pricingResult] = await Promise.all([
          fetchFeaturedProducts(supabase),
          fetchPricingData()
        ])

        setProducts(productsResult)
      } catch (error) {
        console.error('Error fetching data:', error)
        setProducts([])
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  async function fetchFeaturedProducts(supabase: any) {
    try {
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
            return []
          } else {
            return fallbackProducts || []
          }
        } else if (popularProductIds && popularProductIds.length > 0) {
          // Get the actual product details for the popular product IDs
          const productIds = popularProductIds.map((p: any) => p.product_id)
          
          const { data: productsData, error: productsError } = await supabase
            .from('products')
            .select('*')
            .in('id', productIds)

          if (productsError) {
            console.error('Error fetching product details:', productsError)
            return []
          } else {
            // Sort products by the order from popular_products table
            const sortedProducts = productIds
              .map((id: string) => productsData?.find((p: any) => p.id === id))
              .filter(Boolean) as Product[]
            
            return sortedProducts
          }
      } else {
        // No popular products found, try to get any products
        const { data: anyProducts, error: anyError } = await supabase
          .from('products')
          .select('*')
          .limit(4)

        if (anyError) {
          console.error('Error fetching any products:', anyError)
          return []
        } else {
          return anyProducts || []
        }
      }
    } catch (error) {
      console.error('Error in featured products fetch:', error)
      return []
    }
  }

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

  // Color mapping for display - matching the reference project
  const getColorStyle = (colorName: string) => {
    const colorValue = colorName.toLowerCase();
    
    return colorValue === 'naturalne' ? '#F5F5DC' :
      colorValue === 'punane' ? '#FF0000' :
      colorValue === 'must' ? '#000000' :
      colorValue === 'valge' ? '#FFFFFF' :
      colorValue === 'hall' ? '#808080' :
      colorValue === 'roosa' ? '#FFC0CB' :
      colorValue === 'lilla' ? '#800080' :
      colorValue === 'royal_sinine' ? '#4169E1' :
      colorValue === 'taevasinine' ? '#87CEEB' :
      colorValue === 'tume_sinine' ? '#000080' :
      colorValue === 'hele_roheline' ? '#90EE90' :
      colorValue === 'tume_roheline' ? '#006400' :
      colorValue === 'kollane' ? '#FFFF00' :
      colorValue === 'pehme_kollane' ? '#F0E68C' :
      colorValue === 'oranz' ? '#FFA500' :
      colorValue === 'granate' ? '#800000' : '#6b7280';
  };

  // Calculate minimum price based on base_price and product type using fetched pricing data
  const calculateMinimumPrice = (basePrice: number | undefined, productType?: string): number => {
    if (!basePrice || !productType) return basePrice || 0;
    
    // Check if we have pricing data for this product type
    const categoryPricing = pricingData[productType];
    
    if (categoryPricing && categoryPricing.length > 0) {
      // Find the lowest multiplier (best bulk price) for this category
      const lowestMultiplier = Math.min(...categoryPricing.map((item: any) => item.multiplier));
      return basePrice * lowestMultiplier;
    }
    
    // Fallback: use a default calculation if no pricing data found
    return basePrice * 0.8; // 20% discount for minimum quantity
  };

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
                      {(product.colors && product.colors.length > 0) || (product.color_images && Object.keys(product.color_images).length > 0) ? (
                        <div className="flex gap-1 mb-2 flex-wrap mt-auto">
                          {/* Use color_images keys if available, otherwise fall back to colors array */}
                          {(() => {
                            const availableColors = product.color_images ? Object.keys(product.color_images) : (product.colors || []);
                            return availableColors.slice(0, 5).map((color, index) => (
                              <div
                                key={index}
                                className="w-4 h-4 rounded-full border border-gray-300 shadow-sm"
                                style={{ backgroundColor: getColorStyle(color) }}
                                title={color}
                              />
                            ));
                          })()}
                          {(() => {
                            const availableColors = product.color_images ? Object.keys(product.color_images) : (product.colors || []);
                            return availableColors.length > 5 && (
                              <div className="w-4 h-4 rounded-full bg-gray-200 border border-gray-300 flex items-center justify-center text-xs text-gray-600">
                                +{availableColors.length - 5}
                              </div>
                            );
                          })()}
                        </div>
                      ) : null}

                                           {/* Price */}
                      <div className="mb-3">
                        {product.base_price ? (
                          <p className="text-[#ea384c] font-medium">
                            Alates €{calculateMinimumPrice(product.base_price, product.type).toFixed(2)}
                          </p>
                        ) : (
                          <p className="text-gray-400 font-medium">
                            Hind puudub
                          </p>
                        )}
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
