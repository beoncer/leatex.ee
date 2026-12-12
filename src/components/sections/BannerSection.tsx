import Link from 'next/link'
import { getSiteContent } from '@/lib/supabase'
import { cmsValue, getFiUi, hrefPath, isLocalizedMarket } from '@/lib/market'

export default async function BannerSection() {
  const content = await getSiteContent()
  const localized = isLocalizedMarket()
  const ui = localized ? getFiUi() : null

  const bannerTitle = localized
    ? cmsValue('home', 'homepage_banner_title', '') || ui?.home.ctaTitle || ''
    : content.homepage_banner_title || ui?.home.ctaTitle || 'Kvaliteetsed pakendilahendused'

  const bannerDescription = localized
    ? cmsValue('home', 'homepage_banner_description', '') || ui?.home.ctaDescription || ''
    : content.homepage_banner_description ||
      ui?.home.ctaDescription ||
      'Vali keskkonnasõbralikud paberkotid ja kvaliteetsed puuvillakotid, mis sobivad ideaalselt ärikingitusteks, poekottideks ja reklaamiks.'

  const bannerButtonText = localized
    ? cmsValue('home', 'homepage_banner_button', '') || ui?.home.heroSecondary || ''
    : content.homepage_banner_button || ui?.home.heroSecondary || 'Vaata tooteid'

  const bannerButtonLink = content.homepage_banner_button_link || '/tooted'
  const quoteLabel = ui?.common.requestQuote || (localized ? '' : 'Küsi pakkumist')

  return (
    <section className="section-padding border-b border-line bg-canvas">
      <div className="container-custom">
        <div className="rounded-3xl border border-line bg-white px-6 py-10 sm:px-10 md:px-14">
          <p className="section-eyebrow">{ui?.home.ctaEyebrow || 'Leatex'}</p>
          <h2 className="mt-2 max-w-2xl text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            {bannerTitle}
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-soft sm:text-base">
            {bannerDescription}
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link href={hrefPath(bannerButtonLink)} className="btn-primary w-full sm:w-auto">
              {bannerButtonText}
            </Link>
            <Link href={hrefPath('/kontakt')} className="btn-secondary w-full sm:w-auto">
              {quoteLabel}
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
