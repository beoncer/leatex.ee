import Link from 'next/link'
import { getSiteContent } from '@/lib/supabase'
import { cmsValue, getFiUi, hrefPath, isLocalizedMarket } from '@/lib/market'

export default async function CTASection() {
  const content = await getSiteContent()
  const localized = isLocalizedMarket()
  const ui = localized ? getFiUi() : null

  const ctaTitle = localized
    ? cmsValue('home', 'cta_title', '') || ui?.home.ctaTitle || ''
    : content.cta_title || ui?.home.ctaTitle || 'Saa pakkumist ühe tööpäeva jooksul!'

  const ctaDescription = localized
    ? cmsValue('home', 'cta_description', '') || ui?.home.ctaDescription || ''
    : content.cta_description ||
      ui?.home.ctaDescription ||
      'Täida lühike päringuvorm ja anname sulle kiirelt personaalse hinna.'

  const ctaButton = localized
    ? cmsValue('home', 'cta_button_text', '') || ui?.home.ctaButton || ''
    : content.cta_button_text || ui?.home.ctaButton || 'Küsi hinnapakkumist'

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="rounded-3xl border border-line bg-canvas px-6 py-10 sm:px-10 sm:py-12 md:px-14">
          <p className="section-eyebrow">{ui?.home.ctaEyebrow || (localized ? '' : 'Kiire vastus')}</p>
          <h2 className="mt-2 max-w-2xl text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            {ctaTitle}
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-soft sm:text-base">
            {ctaDescription}
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href={hrefPath(content.cta_button_link || '/kontakt')}
              className="btn-primary w-full sm:w-auto"
            >
              {ctaButton}
            </Link>
            <Link href={hrefPath('/tooted')} className="btn-secondary w-full sm:w-auto">
              {ui?.common.viewProducts || (localized ? '' : 'Vaata tooteid')}
            </Link>
          </div>

          <div className="mt-6 flex flex-col gap-1 text-sm text-muted sm:flex-row sm:gap-6">
            <a href={`tel:${content.topbar_phone || '+37259197172'}`} className="hover:text-accent">
              {content.topbar_phone || '+37259197172'}
            </a>
            <a href={`mailto:${content.topbar_email || 'pavel@leatex.ee'}`} className="hover:text-accent">
              {content.topbar_email || 'pavel@leatex.ee'}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
