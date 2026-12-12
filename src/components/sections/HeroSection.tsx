import Image from 'next/image'
import Link from 'next/link'
import { getSiteContent } from '@/lib/supabase'
import BenefitsPanel from '@/components/BenefitsPanel'
import { cmsValue, getFiUi, hrefPath, isLocalizedMarket, marketPick } from '@/lib/market'

const PLACEHOLDER =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40"><rect width="100%" height="100%" fill="#f7f2f3"/></svg>`
  )

export default async function HeroSection() {
  const content = await getSiteContent()
  const localized = isLocalizedMarket()
  const ui = localized ? getFiUi() : null

  // Localized markets: prefer CMS pack / UI pack — never Estonian DB leftovers.
  const title = (
    localized
      ? cmsValue('home', 'homepage_title', '') || ui?.home.heroTitle || ''
      : content.homepage_title || ui?.home.heroTitle || 'Paberkotid ja puuvillakotid sinu brändile!'
  ).replace(/!+$/, '!')

  const subtitle = localized
    ? cmsValue('home', 'homepage_hero_description', '') || ui?.home.heroSubtitle || ''
    : content.homepage_hero_description ||
      ui?.home.heroSubtitle ||
      'Keskkonnasõbralikud kotid kohandatud trükiga — ärikingitusteks, poekottideks ja reklaamiks.'

  const ctaText = localized
    ? cmsValue('home', 'homepage_hero_button1', '') || ui?.home.heroPrimary || ''
    : content.homepage_hero_button1 || ui?.home.heroPrimary || 'Küsi pakkumist'

  const secondaryCta = localized
    ? cmsValue('home', 'homepage_hero_button2', '') || ui?.home.heroSecondary || ''
    : content.homepage_hero_button2 || ui?.home.heroSecondary || 'Vaata tooteid'

  const bannerUrl =
    content.homepage_banner_url ||
    'https://ixotpxliaerkzjznyipi.supabase.co/storage/v1/object/public/site-assets/banner/1751137795897-Frame-2@2x.png'

  const benefits = {
    leftText:
      (localized ? cmsValue('home', 'topbar_left_text', '') : content.topbar_left_text) ||
      marketPick(
        'Tasuta ettevalmistus trükiks',
        'Ilmainen painovalmistelu',
        'Fri tryckförberedelse',
        'Gratis trykforberedelse',
        'Kostenlose Druckvorbereitung',
        'Préparation d’impression gratuite',
        'Kostenlose Druckvorbereitung',
        'Gratis drukvoorbereiding'
      ),
    middleText:
      (localized ? cmsValue('home', 'topbar_middle_text', '') : content.topbar_middle_text) ||
      marketPick(
        'Tasuta tarne al. 150 € + km tellimusest',
        'Ilmainen toimitus yli 150 € (alv 0 %) tilauksille',
        'Fri frakt från 150 € exkl. moms',
        'Gratis levering fra 150 € ekskl. moms',
        'Kostenlose Lieferung ab 150 € zzgl. MwSt.',
        'Livraison gratuite dès 150 € HT',
        'Kostenlose Lieferung ab 150 € zzgl. MwSt.',
        'Gratis levering vanaf 150 € excl. BTW'
      ),
    openingHours:
      (localized ? cmsValue('home', 'topbar_opening_hours', '') : content.topbar_opening_hours) ||
      marketPick(
        'E–R: 9:00 – 17:00',
        'Ma–Pe: 9:00 – 17:00',
        'Mån–Fre: 9:00 – 17:00',
        'Man–fre: 9:00 – 17:00',
        'Mo–Fr: 9:00 – 17:00',
        'Lun–Ven : 9:00 – 17:00',
        'Mo–Fr: 9:00 – 17:00',
        'Ma–vr: 9:00 – 17:00'
      ),
    email: content.topbar_email || 'pavel@leatex.ee',
    phone: content.topbar_phone || '+37259197172',
  }

  return (
    <section className="hero-shell">
      <div className="hero-bg" aria-hidden>
        <div className="absolute inset-0">
          <Image
            src={bannerUrl}
            alt={marketPick(
              'Leatex bränditud kotid ja pakendid',
              'Leatex-brändätyt kassit ja pakkaukset',
              'Leatex-påsar och förpackningar med logga',
              'Leatex-poser og emballage med logo',
              'Leatex-Taschen und Verpackungen mit Logo',
              'Sacs et emballages Leatex personnalisés',
              'Leatex-Taschen und Verpackungen mit Logo',
              'Leatex tassen en verpakkingen met logo'
            )}
            fill
            priority
            sizes="100vw"
            quality={55}
            placeholder="blur"
            blurDataURL={PLACEHOLDER}
            className="object-cover object-center"
          />
        </div>
        <div className="hero-scrim" />
      </div>

      <div className="container-custom relative z-10 flex min-h-[inherit] items-end pb-10 pt-28 sm:pb-14 sm:pt-32 md:pb-16 md:pt-36">
        <div className="max-w-2xl">
          <p className="section-eyebrow text-white/80">{ui?.home.ecoBadge || (localized ? '' : 'Keskkonnasõbralikud tooted')}</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-white sm:text-5xl md:text-[3.25rem] md:leading-[1.1]">
            {title}
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">{subtitle}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link href={hrefPath('/kontakt')} className="btn-primary w-full sm:w-auto">
              {ctaText}
            </Link>
            <Link
              href={hrefPath('/tooted')}
              className="inline-flex w-full items-center justify-center rounded-xl border border-white/35 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20 sm:w-auto"
            >
              {secondaryCta}
            </Link>
          </div>
        </div>
      </div>

      <div className="relative z-10 border-t border-white/15 bg-ink/55 backdrop-blur-md">
        <div className="container-custom py-3">
          <BenefitsPanel benefits={benefits} />
        </div>
      </div>
    </section>
  )
}
