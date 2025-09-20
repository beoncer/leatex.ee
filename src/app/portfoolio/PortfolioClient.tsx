'use client'

import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'
import Breadcrumb from '@/components/ui/Breadcrumb'
import OptimizedImage from '@/components/ui/OptimizedImage'

interface PortfolioItem {
  id: string
  title: string
  category: string
  image_url: string
  description?: string
  tags?: string
  created_at: string
}

interface PageContent {
  header: string
  headerHighlight: string
  description: string
  achievementsTitle: string
  achievementsDescription: string
  achievements: Array<{value: string, label: string}>
  ctaTitle: string
  ctaSubtitle: string
  ctaButton: string
}

export default function PortfolioClient() {
  const [categoryFilter, setCategoryFilter] = useState("all")
  const [filteredItems, setFilteredItems] = useState<PortfolioItem[]>([])
  const [selectedImage, setSelectedImage] = useState<PortfolioItem | null>(null)
  const [portfolioItems, setPortfolioItems] = useState<PortfolioItem[]>([])
  const [pageContent, setPageContent] = useState<PageContent | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Handle escape key to close modal
  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && selectedImage) {
        setSelectedImage(null)
      }
    }

    if (selectedImage) {
      document.addEventListener('keydown', handleEscape)
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }

    return () => {
      document.removeEventListener('keydown', handleEscape)
      document.body.style.overflow = 'unset'
    }
  }, [selectedImage])

  useEffect(() => {
    async function fetchPortfolioData() {
      try {

        // Fetch portfolio items
        const { data: portfolioData, error: portfolioError } = await supabase
          .from('portfolio')
          .select('*')
          .eq('visible', true)
          .order('order', { ascending: true })

        if (portfolioError) throw portfolioError

        if (portfolioData) {
          setPortfolioItems(portfolioData)
        }

        // Fetch dynamic content
        const { data: contentData, error: contentError } = await supabase
          .from('website_content')
          .select('*')
          .eq('page', 'portfolio')

        if (contentError) throw contentError

        if (contentData) {
          // Convert to object format
          const contentObj: Record<string, string> = {}
          contentData.forEach((row: any) => {
            contentObj[row.key] = row.value || row.link
          })

          // Fetch achievements
          const achievements = []
          for (let i = 1; i <= 6; i++) {
            const value = contentObj[`portfolio_achievement_${i}_value`] || ""
            const label = contentObj[`portfolio_achievement_${i}_label`] || ""
            if (value || label) achievements.push({ value, label })
          }

          setPageContent({
            header: contentObj.portfolio_header || 'Meie portfoolio',
            headerHighlight: contentObj.portfolio_header_highlight || 'portfoolio',
            description: contentObj.portfolio_description || 'Vaadake meie tehtud töid ja projekte',
            achievementsTitle: contentObj.portfolio_achievements_title || 'Meie saavutused',
            achievementsDescription: contentObj.portfolio_achievements_description || 'Numbrid, mis räägivad meie edukusest',
            achievements,
            ctaTitle: contentObj.portfolio_cta_title || 'Kas soovid oma projekti näha siin?',
            ctaSubtitle: contentObj.portfolio_cta_text || 'Võta meiega ühendust ja räägime sinu projektist',
            ctaButton: contentObj.portfolio_cta_button || 'Alusta projektiga'
          })
        }

      } catch (error) {
        console.error('Error fetching portfolio data:', error)
        setError('Portfoolio andmeid ei õnnestunud laadida. Palun proovige hiljem uuesti.')
      } finally {
        setLoading(false)
      }
    }

    fetchPortfolioData()
  }, [])

  // Filter portfolio items based on category
  useEffect(() => {
    if (categoryFilter === "all") {
      setFilteredItems(portfolioItems)
    } else {
      const filtered = portfolioItems.filter(item => item.category === categoryFilter)
      setFilteredItems(filtered)
    }
  }, [categoryFilter, portfolioItems])

  const handleCategoryFilter = (category: string) => {
    setCategoryFilter(category)
  }

  if (loading) {
    return (
      <div className="bg-gray-50 py-16 overflow-x-hidden">
        <div className="max-w-7xl mx-auto px-4">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/3 mb-6"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="bg-gray-200 h-64 rounded"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="bg-gray-50 py-16 overflow-x-hidden">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold mb-4">Viga</h2>
          <p className="text-red-600 mb-8">{error}</p>
          <button 
            onClick={() => window.location.reload()}
            className="bg-[#ea384c] text-white px-6 py-2 rounded-lg hover:bg-[#d32f3f] transition-colors"
          >
            Proovi uuesti
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-gray-50 min-h-screen overflow-x-hidden">
      {/* Breadcrumb Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <div className="mb-6">
          <Breadcrumb />
        </div>
      </div>

      {/* Hero Section */}
      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 md:mb-16">
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-900 mb-4 md:mb-6 break-words">
              {pageContent?.headerHighlight && pageContent?.header.includes(pageContent.headerHighlight) ? (
                <>
                  {pageContent.header.split(pageContent.headerHighlight)[0]}
                  <span className="text-primary">{pageContent.headerHighlight}</span>
                  {pageContent.header.split(pageContent.headerHighlight)[1]}
                </>
              ) : (pageContent?.header || "Portfoolio")}
            </h1>
            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed px-4 break-words">
              {pageContent?.description || "Vaadake meie tehtud töid ja projekte"}
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        {/* Filter Section */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          <button
            className={`px-4 py-2 rounded-lg transition-colors ${
              categoryFilter === "all" 
                ? "bg-[#ea384c] text-white" 
                : "bg-white text-gray-700 border border-gray-300 hover:bg-gray-50"
            }`}
            onClick={() => handleCategoryFilter("all")}
          >
            <span className="mr-2">🔍</span>
            Kõik
          </button>
          {[...new Set(portfolioItems.map(item => item.category).filter(Boolean))].map((category) => (
            <button
              key={category}
              className={`px-4 py-2 rounded-lg transition-colors ${
                categoryFilter === category 
                  ? "bg-[#ea384c] text-white" 
                  : "bg-white text-gray-700 border border-gray-300 hover:bg-gray-50"
              }`}
              onClick={() => handleCategoryFilter(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Portfolio Grid */}
        {filteredItems.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item, index) => (
              <div key={item.id} className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow">
                <div className="relative cursor-pointer" onClick={() => setSelectedImage(item)}>
                  <div style={{ width: '100%', height: '240px', position: 'relative', backgroundColor: '#f9fafb' }}>
                    <img
                      src={item.image_url || '/placeholder.svg'}
                      alt={item.title}
                      style={{ 
                        width: '100%', 
                        height: '100%', 
                        objectFit: 'contain',
                        display: 'block'
                      }}
                      onError={(e) => {
                        const target = e.target as HTMLImageElement
                        target.src = '/placeholder.svg'
                      }}
                    />
                    <div style={{ position: 'absolute', top: '8px', left: '8px' }}>
                      <span style={{ 
                        backgroundColor: '#ea384c', 
                        color: 'white', 
                        padding: '4px 8px', 
                        borderRadius: '12px', 
                        fontSize: '12px' 
                      }}>
                        {item.category || 'Üldine'}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <h2 className="text-xl font-semibold mb-2 break-words">{item.title}</h2>
                  {item.description && (
                    <p className="text-gray-600 mb-4 text-sm">{item.description}</p>
                  )}
                  {item.tags && (
                    <div className="flex flex-wrap gap-1 mb-4">
                      {item.tags.split(',').map((tag, index) => (
                        <span key={index} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded">
                          {tag.trim()}
                        </span>
                      ))}
                    </div>
                  )}
                  <button 
                    onClick={() => {
                      console.log('Opening modal for item:', item.title, 'Image URL:', item.image_url)
                      setSelectedImage(item)
                    }}
                    className="w-full bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors text-sm"
                  >
                    <span className="mr-2">👁️</span>
                    Vaata pilti
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <h3 className="text-xl font-semibold mb-2">Portfoolio elemente ei leitud</h3>
            <p className="text-gray-600 mb-6">Proovige muuta filtrit</p>
            <button 
              onClick={() => setCategoryFilter("all")}
              className="bg-[#ea384c] text-white px-6 py-2 rounded-lg hover:bg-[#d32f3f] transition-colors"
            >
              Näita kõiki
            </button>
          </div>
        )}

        {/* Achievements Section */}
        {pageContent?.achievementsTitle && pageContent?.achievements.length > 0 && (
          <section className="bg-white py-12 md:py-16 px-6 md:px-8 rounded-lg mt-16">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4 break-words">{pageContent.achievementsTitle}</h2>
              {pageContent.achievementsDescription && (
                <p className="text-gray-600 max-w-3xl mx-auto text-lg leading-relaxed break-words">
                  {pageContent.achievementsDescription}
                </p>
              )}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {pageContent.achievements.map((achievement, index) => (
                <div key={index} className="text-center">
                  <div className="text-4xl font-bold text-primary mb-2">{achievement.value}</div>
                  <div className="text-gray-600 font-medium">{achievement.label}</div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* CTA Section */}
        {pageContent?.ctaTitle && (
          <section className="bg-[#ea384c] text-white py-12 md:py-16 px-6 md:px-8 rounded-lg mt-16 text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-3 md:mb-4 break-words">{pageContent.ctaTitle}</h2>
            {pageContent.ctaSubtitle && (
              <p className="text-white text-base md:text-lg mb-6 md:mb-8 max-w-2xl mx-auto leading-relaxed break-words">
                {pageContent.ctaSubtitle}
              </p>
            )}
            {pageContent.ctaButton && (
              <button className="bg-white text-[#ea384c] px-8 py-3 rounded-lg hover:bg-gray-100 transition-colors text-sm md:text-base font-medium">
                {pageContent.ctaButton}
              </button>
            )}
          </section>
        )}
      </div>

      {/* Image Modal */}
      {selectedImage && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div 
            className="bg-white rounded-lg max-w-4xl max-h-[90vh] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative">
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 z-10 bg-black bg-opacity-50 text-white rounded-full p-2 hover:bg-opacity-70 transition-opacity"
              >
                <span className="text-white text-xl">×</span>
              </button>
              <div className="w-full max-h-[80vh] overflow-hidden bg-gray-50 flex items-center justify-center">
                <img
                  src={selectedImage.image_url || '/placeholder.svg'}
                  alt={selectedImage.title}
                  className="max-w-full max-h-full object-contain"
                  onLoad={() => console.log('Modal image loaded:', selectedImage.image_url)}
                  onError={(e) => {
                    console.log('Modal image error, falling back to placeholder:', selectedImage.image_url)
                    const target = e.target as HTMLImageElement
                    if (target.src !== '/placeholder.svg') {
                      target.src = '/placeholder.svg'
                    } else {
                      // If placeholder also fails, show a simple div with text
                      target.style.display = 'none'
                      const container = target.parentElement
                      if (container) {
                        container.innerHTML = `
                          <div class="w-full h-64 flex items-center justify-center text-gray-500">
                            <div class="text-center">
                              <svg class="w-16 h-16 mx-auto mb-4 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                                <path fill-rule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clip-rule="evenodd" />
                              </svg>
                              <p class="text-lg font-medium">Pilt puudub</p>
                              <p class="text-sm text-gray-400">Selle portfoolio elemendi pilt ei ole saadaval</p>
                            </div>
                          </div>
                        `
                      }
                    }
                  }}
                />
              </div>
              <div className="p-6 bg-white">
                <div className="flex items-center gap-2 mb-2">
                  <span className="bg-[#ea384c] text-white px-2 py-1 text-xs rounded-full">
                    {selectedImage.category || 'Üldine'}
                  </span>
                </div>
                <h2 className="text-2xl font-semibold mb-2">{selectedImage.title}</h2>
                {selectedImage.description && (
                  <p className="text-gray-600 mb-4">{selectedImage.description}</p>
                )}
                {selectedImage.tags && (
                  <div className="flex flex-wrap gap-2">
                    {selectedImage.tags.split(',').map((tag, index) => (
                      <span key={index} className="px-3 py-1 bg-gray-100 text-gray-600 text-sm rounded-full">
                        {tag.trim()}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
