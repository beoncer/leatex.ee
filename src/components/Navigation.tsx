'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { getContentLocale, getFiUi, hrefPath, isLocalizedMarket } from '@/lib/market'

function navItems() {
  if (isLocalizedMarket()) {
    const ui = getFiUi().nav
    return [
      { name: ui.home, href: hrefPath('/') },
      { name: ui.products, href: hrefPath('/tooted') },
      { name: ui.portfolio, href: hrefPath('/portfoolio') },
      { name: ui.knowledgeBase, href: hrefPath('/teadmistebaas') },
      { name: ui.about, href: hrefPath('/meist') },
      { name: ui.contact, href: hrefPath('/kontakt') },
    ]
  }
  return [
    { name: 'Avaleht', href: '/' },
    { name: 'Tooted', href: '/tooted' },
    { name: 'Portfoolio', href: '/portfoolio' },
    { name: 'Teadmistebaas', href: '/teadmistebaas' },
    { name: 'Meist', href: '/meist' },
    { name: 'Kontakt', href: '/kontakt' },
  ]
}

export default function Navigation() {
  const pathname = usePathname()
  const isHome = pathname === '/'
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const items = navItems()
  const quoteLabel = isLocalizedMarket() ? getFiUi().nav.requestQuote : 'Küsi pakkumist'
  const contactHref = hrefPath('/kontakt')
  const locale = getContentLocale()
  const openLabel =
    locale === 'fi'
      ? 'Avaa valikko'
      : locale === 'sv'
        ? 'Öppna meny'
        : locale === 'da'
          ? 'Åbn menu'
          : locale === 'de' || locale === 'at'
            ? 'Menü öffnen'
            : locale === 'fr'
              ? 'Ouvrir le menu'
              : locale === 'nl'
                ? 'Menu openen'
                : 'Ava menüü'
  const closeLabel =
    locale === 'fi'
      ? 'Sulje valikko'
      : locale === 'sv'
        ? 'Stäng meny'
        : locale === 'da'
          ? 'Luk menu'
          : locale === 'de' || locale === 'at'
            ? 'Menü schließen'
            : locale === 'fr'
              ? 'Fermer le menu'
              : locale === 'nl'
                ? 'Menu sluiten'
                : 'Sulge menüü'

  useEffect(() => {
    if (!isMenuOpen) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [isMenuOpen])

  useEffect(() => {
    setIsMenuOpen(false)
  }, [pathname])

  return (
    <header
      className={`${
        isHome ? 'absolute inset-x-0 top-0' : 'sticky top-0'
      } z-40 border-b border-line/80 bg-white/90 backdrop-blur-md`}
    >
      <div className="container-custom flex min-h-[4.75rem] items-center justify-between gap-2 py-3 md:min-h-20 md:py-4">
        <Link href="/" className="shrink-0" onClick={() => setIsMenuOpen(false)}>
          <span className="text-xl font-semibold tracking-tight text-accent sm:text-2xl">
            Leatex<span className="text-ink">.</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 text-[15px] text-ink-soft lg:flex">
          {items.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={pathname === item.href ? 'font-medium text-ink' : 'hover:text-ink'}
            >
              {item.name}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <Link href={contactHref} className="btn-primary hidden px-4 py-2 text-sm lg:inline-flex">
            {quoteLabel}
          </Link>
          <button
            type="button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line text-ink lg:hidden"
            aria-expanded={isMenuOpen}
            aria-label={isMenuOpen ? closeLabel : openLabel}
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="border-t border-line bg-white lg:hidden">
          <div className="container-custom flex flex-col gap-1 py-4">
            {items.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="rounded-xl px-3 py-3 text-base font-medium text-ink-soft hover:bg-canvas hover:text-ink"
                onClick={() => setIsMenuOpen(false)}
              >
                {item.name}
              </Link>
            ))}
            <Link href={contactHref} className="btn-primary mt-2 w-full" onClick={() => setIsMenuOpen(false)}>
              {quoteLabel}
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
