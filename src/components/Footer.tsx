import Link from 'next/link'
import { hrefPath, isLocalizedMarket, getFiUi } from '@/lib/market'

export default function Footer() {
  const currentYear = new Date().getFullYear()
  const fi = isLocalizedMarket()
  const ui = fi ? getFiUi() : null

  const quickLinks = fi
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

  const services = fi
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

  const blurb = fi
    ? ui!.footer.blurb
    : 'Kvaliteetsed trükiteenused ja pakendilahendused. Pakume professionaalset teenust ja kõrge kvaliteeti.'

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
              <p>Lillemäe tee 1, box 8, 76906 Rannamõisa küla, Harku vald</p>
              <p>
                <a href="tel:+37259197172" className="underline decoration-line underline-offset-2 hover:text-accent">
                  +37259197172
                </a>
              </p>
              <p>
                <a href="mailto:pavel@leatex.ee" className="underline decoration-line underline-offset-2 hover:text-accent">
                  pavel@leatex.ee
                </a>
              </p>
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-muted">
              {fi ? ui!.footer.quickLinksHeading : 'Kiirlingid'}
            </p>
            <ul className="mt-4 space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-ink-soft underline decoration-line underline-offset-2 hover:text-accent">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-muted">
              {fi ? ui!.footer.servicesHeading : 'Teenused'}
            </p>
            <ul className="mt-4 space-y-2.5">
              {services.map((service) => (
                <li key={service.href}>
                  <Link href={service.href} className="text-sm text-ink-soft underline decoration-line underline-offset-2 hover:text-accent">
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-muted">
              {fi ? ui!.footer.legalHeading : 'Õiguslik'}
            </p>
            <ul className="mt-4 space-y-2.5">
              <li>
                <Link href={hrefPath('/privaatsus')} className="text-sm text-ink-soft underline decoration-line underline-offset-2 hover:text-accent">
                  {fi ? ui!.footer.privacy : 'Privaatsuspoliitika'}
                </Link>
              </li>
              <li>
                <Link href={hrefPath('/ostutingimused')} className="text-sm text-ink-soft underline decoration-line underline-offset-2 hover:text-accent">
                  {fi ? ui!.footer.terms : 'Ostutingimused'}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-line pt-6">
          <p className="text-sm text-muted">
            {fi ? ui!.footer.copyright.replace('{year}', String(currentYear)) : `© ${currentYear} Leatex. Kõik õigused kaitstud.`}
          </p>
        </div>
      </div>
    </footer>
  )
}
