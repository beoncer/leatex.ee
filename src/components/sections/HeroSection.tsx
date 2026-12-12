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
            className="object-cover object-[center_42%] opacity-40"
          />
        </div>
        <div className="hero-bg-fade" />
      </div>

      <div className="relative z-[1] mx-auto grid max-w-7xl items-center gap-7 px-4 pb-7 pt-[5.75rem] sm:gap-9 sm:px-5 sm:pb-10 sm:pt-28 md:gap-11 md:px-8 md:pb-12 md:pt-32 lg:grid-cols-[1fr_auto]">
        <div className="min-w-0">
          <p className="section-eyebrow">
            {ui?.home.ecoBadge || (localized ? '' : 'Keskkonnasõbralikud tooted')}
          </p>
          <h1 className="mt-2 text-[1.85rem] font-semibold leading-[1.1] tracking-tight text-ink sm:mt-3 sm:text-[2.75rem] sm:leading-[1.05] md:text-[3.25rem] lg:text-[3.5rem]">
            {title}
          </h1>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-ink-soft sm:mt-4 sm:text-lg">
            {subtitle}
          </p>
          <div className="mt-5 flex flex-col gap-2.5 sm:mt-7 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
            <Link href={hrefPath('/kontakt')} className="btn-primary w-full sm:w-auto">
              {ctaText}
            </Link>
            <Link href={hrefPath('/tooted')} className="btn-secondary w-full sm:w-auto">
              {secondaryCta}
            </Link>
          </div>
        </div>

        <div className="mx-auto hidden w-full max-w-md justify-self-end sm:block lg:mx-0">
          <BenefitsPanel {...benefits} />
        </div>
      </div>

      <div className="relative z-[1] border-t border-line/80 bg-white/70 sm:hidden">
        <div className="container-custom flex flex-col gap-2 py-4 text-sm text-ink-soft">
          <div className="flex items-start gap-2">
            <span className="mt-0.5 text-accent" aria-hidden>
              ✓
            </span>
            <span>{benefits.leftText}</span>
          </div>
          <div className="flex items-start gap-2">
            <span className="mt-0.5 text-accent" aria-hidden>
              ✓
            </span>
            <span>{benefits.middleText}</span>
          </div>
        </div>
      </div>
    </section>
  )
}
