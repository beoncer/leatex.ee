import { getSiteContent } from '@/lib/supabase'

interface HeroContent {
  title: string
  subtitle: string
  cta_text: string
  cta_link: string
  secondary_cta_text: string
  secondary_cta_link: string
}

export default async function HeroSection() {
  // Use optimized cached content fetching
  const content = await getSiteContent()

  const heroContent: HeroContent = {
    title: content.homepage_title || 'Paberkotid ja puuvillakotid sinu brändile!',
    subtitle: content.homepage_hero_description || 'Vali keskkonnasõbralikud paberkotid ja kvaliteetsed puuvillakotid, mis sobivad ideaalselt ärikingitusteks, poekottideks ja reklaamiks.',
    cta_text: content.homepage_hero_button1 || 'Küsi pakkumist',
    cta_link: '/kontakt',
    secondary_cta_text: content.homepage_hero_button2 || 'Tutvu lähemalt',
    secondary_cta_link: '/tooted'
  }

  return (
    <section className="hero-section">
      {/* Background Pattern - Optimized */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-16 h-16 sm:w-32 sm:h-32 bg-[#ea384c] rounded-full blur-3xl"></div>
        <div className="absolute top-40 right-20 w-12 h-12 sm:w-24 sm:h-24 bg-[#d32f3f] rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-1/3 w-20 h-20 sm:w-40 sm:h-40 bg-[#ea384c] rounded-full blur-3xl"></div>
      </div>

      {/* Decorative Elements - Optimized */}
      <div className="absolute top-10 left-10 w-1 sm:w-2 h-10 sm:h-20 bg-gradient-to-b from-[#ea384c] to-[#d32f3f] rounded-full opacity-60"></div>
      <div className="absolute top-20 right-16 w-8 sm:w-16 h-1 sm:h-2 bg-gradient-to-r from-[#ea384c] to-[#d32f3f] rounded-full opacity-60"></div>
      <div className="absolute bottom-32 right-10 w-1 sm:w-2 h-8 sm:h-16 bg-gradient-to-t from-[#d32f3f] to-[#ea384c] rounded-full opacity-60"></div>

      {/* Content - Optimized for LCP */}
      <div className="hero-content">
        {/* Badge */}
        <div className="inline-flex items-center px-3 sm:px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full border border-[#ea384c]/20 mb-6 sm:mb-8 shadow-lg mx-4 sm:mx-0">
          <span className="w-2 h-2 bg-[#ea384c] rounded-full mr-2 animate-pulse"></span>
          <span className="text-xs sm:text-sm font-medium text-[#ea384c]">Keskkonnasõbralikud tooted</span>
        </div>

        <h1 className="hero-title">
          {heroContent.title}
        </h1>
        
        <p className="hero-description">
          {heroContent.subtitle}
        </p>
        
        <div className="hero-buttons">
          <a 
            href={heroContent.cta_link} 
            className="btn-primary"
          >
            {heroContent.cta_text}
          </a>
          
          <a 
            href={heroContent.secondary_cta_link} 
            className="btn-secondary"
          >
            {heroContent.secondary_cta_text}
          </a>
        </div>

        {/* Trust Indicators - Optimized */}
        <div className="flex flex-col sm:flex-row flex-wrap justify-center items-center gap-4 sm:gap-6 md:gap-8 text-xs sm:text-sm text-gray-600 px-4 sm:px-0 mt-8 sm:mt-10 md:mt-12">
          <div className="flex items-center">
            <svg className="w-4 h-4 sm:w-5 sm:h-5 text-[#ea384c] mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span>Kiire tarne 3-4 päeva jooksul</span>
          </div>
          <div className="flex items-center">
            <svg className="w-4 h-4 sm:w-5 sm:h-5 text-[#ea384c] mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span>Tasuta ettevalmistus trükiks</span>
          </div>
          <div className="flex items-center">
            <svg className="w-4 h-4 sm:w-5 sm:h-5 text-[#ea384c] mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span>Parima hinna garantii</span>
          </div>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-4 sm:bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-5 h-8 sm:w-6 sm:h-10 border-2 border-[#ea384c] rounded-full flex justify-center">
          <div className="w-1 h-2 sm:h-3 bg-[#ea384c] rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  )
}
