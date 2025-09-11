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

  // Banner image URL from Supabase or fallback
  const bannerUrl = content.homepage_banner_url || 'https://ixotpxliaerkzjznyipi.supabase.co/storage/v1/object/public/site-assets/banner/1751137795897-Frame-2@2x.png'

  return (
    <section 
      className="hero-section relative bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: `url('${bannerUrl}')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        minHeight: "100vh"
      }}
    >
        {/* Gray overlay for text readability - Updated for new Supabase images */}
        <div className="absolute inset-0 bg-black/30"></div>

      {/* Content - Optimized for LCP */}
      <div className="hero-content flex flex-col justify-center items-center text-center min-h-screen pt-4 sm:pt-6 md:pt-8">
        {/* Badge */}
        <div className="inline-flex items-center px-3 sm:px-4 py-2 bg-white/80 rounded-full border border-[#ea384c]/20 mb-6 sm:mb-8 shadow-lg mx-4 sm:mx-0">
          <span className="w-2 h-2 bg-[#ea384c] rounded-full mr-2 animate-pulse"></span>
          <span className="text-xs sm:text-sm font-medium text-[#ea384c]">Keskkonnasõbralikud tooted</span>
        </div>

        <h1 className="hero-title text-white text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-tight mb-6 sm:mb-8">
          {heroContent.title}
        </h1>
        
        <p className="hero-description text-white text-2xl sm:text-3xl md:text-4xl lg:text-5xl leading-relaxed mb-8 sm:mb-10 md:mb-12 max-w-4xl mx-auto px-4 sm:px-0">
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
        <div className="flex flex-col sm:flex-row flex-wrap justify-center items-center gap-4 sm:gap-6 md:gap-8 text-base sm:text-lg md:text-xl text-white px-4 sm:px-0 mt-16 sm:mt-20 md:mt-24">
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
        <div className="w-5 h-8 sm:w-6 sm:h-10 border-2 border-white rounded-full flex justify-center">
          <div className="w-1 h-2 sm:h-3 bg-white rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  )
}
