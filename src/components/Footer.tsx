import Link from 'next/link'
import { COMPANY } from '@/lib/company'
import { hrefPath, isLocalizedMarket, getFiUi, marketPick } from '@/lib/market'

export default function Footer() {
  const currentYear = new Date().getFullYear()
  const localized = isLocalizedMarket()
  const ui = localized ? getFiUi() : null

  const quickLinks = localized
    ? [
        { name: ui!.nav.home, href: hrefPath('/') },
        { name: ui!.nav.products, href: hrefPath('/tooted') },
        { name: ui!.nav.portfolio, href: hrefPath('/portfoolio') },
        { name: ui!.nav.knowledgeBase, href: hrefPath('/teadmistebaas') },
        { name: ui!.nav.about, href: hrefPath('/meist') },
        { name: ui!.nav.contact, href: hrefPath('/kontakt') },
      ]
    : [
        { name: 'Avaleht', href: '/' },
        { name: 'Tooted', href: '/tooted' },
        { name: 'Portfoolio', href: '/portfoolio' },
        { name: 'Teadmistebaas', href: '/teadmistebaas' },
        { name: 'Meist', href: '/meist' },
        { name: 'Kontakt', href: '/kontakt' },
      ]

  const services = localized
    ? [
        { name: ui!.footer.cottonBags, href: hrefPath('/riidest-kotid') },
        { name: ui!.footer.paperBags, href: hrefPath('/paberkotid') },
        { name: ui!.footer.drawstringBags, href: hrefPath('/nooriga-kotid') },
        { name: ui!.footer.shoeBags, href: hrefPath('/sussikotid') },
      ]
    : [
        { name: 'Riidest kotid', href: '/riidest-kotid' },
        { name: 'Paberkotid', href: '/paberkotid' },
        { name: 'Nööriga kotid', href: '/nooriga-kotid' },
        { name: 'Sussikotid', href: '/sussikotid' },
      ]

  const blurb = localized
    ? ui!.footer.blurb
    : 'Kvaliteetsed trükiteenused ja pakendilahendused. Pakume professionaalset teenust ja kõrge kvaliteeti.'

  const registryLabel = marketPick(
    'Registrikood',
    'Rekisterinumero',
    'Organisationsnummer',
    'Registreringsnummer',
    'Handelsregisternummer',
    'Numéro d’immatriculation',
    'Firmenbuchnummer',
    'Registratienummer'
  )
  const vatLabel = marketPick(
    'KMKR nr',
    'ALV-numero',
    'Momsnummer',
    'Momsnummer',
    'USt-IdNr.',
    'N° de TVA',
    'UID-Nummer',
    'Btw-nummer'
  )
  const leiLabel = marketPick(
    'LEI kood',
    'LEI-tunnus',
    'LEI-kod',
    'LEI-kode',
    'LEI-Nummer',
    'Code LEI',
    'LEI-Nummer',
    'LEI-nummer'
  )

  return (
    <footer className="border-t border-line bg-canvas">
      <div className="container-custom py-12 md:py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4 md:gap-8">
          <div>
            <Link href="/" className="inline-block">
              <span className="text-xl font-semibold tracking-tight text-accent">
                Leatex<span className="text-ink">.</span>
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-soft">{blurb}</p>
            <div className="mt-5 space-y-1.5 text-sm text-muted">
              <p className="font-medium text-ink-soft">{COMPANY.legalName}</p>
              <p>
                {registryLabel}: {COMPANY.registryCode}
              </p>
              <p>
                {vatLabel}: {COMPANY.vatNumber}
              </p>
              <p>
                {leiLabel}: {COMPANY.leiNumber}
              </p>
              <p>{COMPANY.address}</p>
              <p>
                <a
                  href={COMPANY.phoneHref}
                  className="underline decoration-line underline-offset-2 hover:text-accent"
                >
                  {COMPANY.phone}
                </a>
              </p>
              <p>
                <a
                  href={COMPANY.emailHref}
                  className="underline decoration-line underline-offset-2 hover:text-accent"
                >
                  {COMPANY.email}
                </a>
              </p>
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-muted">
              {localized ? ui!.footer.quickLinksHeading : 'Kiirlingid'}
            </p>
            <ul className="mt-4 space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-ink-soft underline decoration-line underline-offset-2 hover:text-accent"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-muted">
              {localized ? ui!.footer.servicesHeading : 'Teenused'}
            </p>
            <ul className="mt-4 space-y-2.5">
              {services.map((service) => (
                <li key={service.href}>
                  <Link
                    href={service.href}
                    className="text-sm text-ink-soft underline decoration-line underline-offset-2 hover:text-accent"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-muted">
              {localized ? ui!.footer.legalHeading : 'Õiguslik'}
            </p>
            <ul className="mt-4 space-y-2.5">
              <li>
                <Link
                  href={hrefPath('/privaatsus')}
                  className="text-sm text-ink-soft underline decoration-line underline-offset-2 hover:text-accent"
                >
                  {localized ? ui!.footer.privacy : 'Privaatsuspoliitika'}
                </Link>
              </li>
              <li>
                <Link
                  href={hrefPath('/ostutingimused')}
                  className="text-sm text-ink-soft underline decoration-line underline-offset-2 hover:text-accent"
                >
                  {localized ? ui!.footer.terms : 'Ostutingimused'}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-line pt-6">
          <p className="text-sm text-muted">
            {localized
              ? ui!.footer.copyright.replace('{year}', String(currentYear))
              : `© ${currentYear} Leatex. Kõik õigused kaitstud.`}
          </p>
        </div>
      </div>
    </footer>
  )
}
