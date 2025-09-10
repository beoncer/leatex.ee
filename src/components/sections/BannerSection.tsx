import { getSiteContent } from '@/lib/supabase'

interface BannerContent {
  bannerUrl: string
  bannerTitle?: string
  bannerDescription?: string
  bannerButtonText?: string
  bannerButtonLink?: string
}

export default async function BannerSection() {
  // Use optimized cached content fetching
  const content = await getSiteContent()

  const bannerContent: BannerContent = {
    bannerUrl: content.homepage_banner_url || 'https://ixotpxliaerkzjznyipi.supabase.co/storage/v1/object/public/site-assets/banner/1751137795897-Frame-2@2x.png',
    bannerTitle: content.homepage_banner_title || 'Kvaliteetsed pakendilahendused',
    bannerDescription: content.homepage_banner_description || 'Vali keskkonnasõbralikud paberkotid ja kvaliteetsed puuvillakotid, mis sobivad ideaalselt ärikingitusteks, poekottideks ja reklaamiks.',
    bannerButtonText: content.homepage_banner_button || 'Vaata tooteid',
    bannerButtonLink: content.homepage_banner_button_link || '/tooted'
  }

  return (
    <section className="py-4 md:py-6">
      <div className="max-w-screen-2xl mx-auto w-full px-4 md:px-8 xl:px-20">
        <div 
          className="relative bg-cover bg-center bg-no-repeat rounded-lg overflow-hidden shadow-lg"
          style={{
            backgroundImage: `url('${bannerContent.bannerUrl}')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            height: "auto",
            minHeight: "480px"
          }}
        >
          {/* Overlay for better text readability */}
          <div className="absolute inset-0 bg-black/20"></div>
          
          <div className="relative z-10 h-full w-full">
            <div className="flex flex-col md:flex-row items-center justify-between h-full w-full">
              <div className="w-full md:w-2/3 lg:w-1/2 mb-6 md:mb-0 flex flex-col justify-between h-full py-6 md:py-12 px-4 md:px-8">
                <div className="flex flex-col h-full justify-between">
                  <div>
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-4 md:mb-6 leading-tight">
                      {bannerContent.bannerTitle}
                    </h2>
                    <p className="text-base md:text-lg lg:text-xl text-white/90 mb-6 md:mb-8 leading-relaxed">
                      {bannerContent.bannerDescription}
                    </p>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row gap-4">
                    <a 
                      href={bannerContent.bannerButtonLink}
                      className="inline-flex items-center justify-center px-6 py-3 bg-[#ea384c] text-white font-semibold rounded-lg hover:bg-[#d32f3f] transition-colors duration-200 shadow-lg"
                    >
                      {bannerContent.bannerButtonText}
                    </a>
                    
                    <a 
                      href="/kontakt"
                      className="inline-flex items-center justify-center px-6 py-3 bg-white/20 backdrop-blur-sm text-white font-semibold rounded-lg border border-white/30 hover:bg-white/30 transition-colors duration-200"
                    >
                      Küsi pakkumist
                    </a>
                  </div>
                </div>
              </div>
              
              {/* Right side - can be used for additional content or decorative elements */}
              <div className="w-full md:w-1/3 lg:w-1/2 flex justify-center md:justify-end">
                <div className="hidden md:block">
                  {/* Decorative elements */}
                  <div className="w-32 h-32 lg:w-40 lg:h-40 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center">
                    <div className="w-16 h-16 lg:w-20 lg:h-20 bg-[#ea384c]/20 rounded-full flex items-center justify-center">
                      <svg className="w-8 h-8 lg:w-10 lg:h-10 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
