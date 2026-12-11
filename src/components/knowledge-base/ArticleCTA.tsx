'use client'

import Link from 'next/link'
import type { KnowledgeCta, ProductCategoryHref } from '@/lib/knowledge-base'
import { trackEvent } from '@/lib/analytics'
import { getContentLocale, getFiUi, hrefPath, isLocalizedMarket } from '@/lib/market'

const ET_COPY: Record<string, { title: string; body: string }> = {
  '/riidest-kotid': {
    title: 'Otsid oma ettevõttele logoga puuvillakotte?',
    body: 'Tutvu meie riidest kottide valikuga ja küsi personaalset pakkumist.',
  },
  '/paberkotid': {
    title: 'Vajad logoga paberkotte?',
    body: 'Vaata paberkottide valikut või küsi kiiret hinnapakkumist oma tiraažile.',
  },
  '/nooriga-kotid': {
    title: 'Sobivad sulle nööriga kotid?',
    body: 'Leia trükitavad nööriga kotid kingituste, ürituste ja pakendamise jaoks.',
  },
  '/sussikotid': {
    title: 'Logoga sussikotid üritustele või koolidele?',
    body: 'Vaata sussikottide valikut ja küsi pakkumist oma brändile.',
  },
  '/tooted': {
    title: 'Leia sobiv logoga kott',
    body: 'Sirvi kogu tootevalikut või küsi nõu meie meeskonnalt.',
  },
  '/kontakt': {
    title: 'Küsi personaalset pakkumist',
    body: 'Kirjelda oma vajadust – vastame tavaliselt ühe tööpäeva jooksul.',
  },
}

/** Map localized public paths back to Estonian keys for CTA copy lookup. */
const LOCAL_TO_ET: Record<string, string> = {
  // FI
  '/kangaskassit': '/riidest-kotid',
  '/paperikassit': '/paberkotid',
  '/nyoripussit': '/nooriga-kotid',
  '/jumppapussit': '/sussikotid',
  '/tuotteet': '/tooted',
  '/yhteystiedot': '/kontakt',
  // SE
  '/tygpasar': '/riidest-kotid',
  '/papperspasar': '/paberkotid',
  '/snorpasar': '/nooriga-kotid',
  '/gympapasar': '/sussikotid',
  // DK
  '/stofposer': '/riidest-kotid',
  '/papirsposer': '/paberkotid',
  '/snoreposer': '/nooriga-kotid',
  '/gymnastikposer': '/sussikotid',
  // DE / AT
  '/stofftaschen': '/riidest-kotid',
  '/papiertaschen': '/paberkotid',
  '/kordelzugbeutel': '/nooriga-kotid',
  '/turnbeutel': '/sussikotid',
  '/produkte': '/tooted',
  // FR
  '/sacs-en-tissu': '/riidest-kotid',
  '/sacs-en-papier': '/paberkotid',
  '/sacs-a-cordon': '/nooriga-kotid',
  '/sacs-de-sport': '/sussikotid',
  '/produits': '/tooted',
  '/contact': '/kontakt',
  // Shared SE/DK/DE
  '/produkter': '/tooted',
}

const FROM_PARAM: Record<string, string> = {
  et: 'teadmistebaas',
  fi: 'tietopankki',
  sv: 'kunskapsbank',
  da: 'vidensbank',
  de: 'wissensdatenbank',
  fr: 'base-de-connaissances',
  at: 'wissensdatenbank',
}

export default function ArticleCTA({
  productHref = '/kontakt',
  compact = false,
  articleId,
  placement = 'inline',
  cta,
}: {
  productHref?: ProductCategoryHref | string
  compact?: boolean
  articleId?: string
  placement?: 'inline' | 'sidebar' | 'overview'
  cta?: KnowledgeCta
}) {
  const localized = isLocalizedMarket()
  const locale = getContentLocale()
  const fiCopy = localized ? (getFiUi().articleCta as Record<string, { title: string; body: string }>) : null
  const etKey = LOCAL_TO_ET[productHref] || productHref

  const fallback = (fiCopy && (fiCopy[etKey] || fiCopy['/kontakt'])) || ET_COPY[etKey] || ET_COPY['/kontakt']
  const title = cta?.title || fallback.title
  const body = cta?.text || fallback.body
  const label = cta?.label || (localized ? getFiUi().common.requestQuote : 'Küsi pakkumist')

  const quoteParams = new URLSearchParams({
    from: FROM_PARAM[locale] || 'teadmistebaas',
    ...(articleId ? { article: articleId } : {}),
    ...(productHref ? { product: String(productHref) } : {}),
  })
  const quoteHref = `${hrefPath('/kontakt')}?${quoteParams.toString()}`
  const catalogHref = hrefPath(etKey === '/kontakt' ? '/tooted' : etKey)

  return (
    <aside
      className={`rounded-2xl border border-line bg-canvas ${compact ? 'p-4' : 'p-6 md:p-8'}`}
    >
      <p className="section-eyebrow">{localized ? getFiUi().common.offer : 'Pakkumine'}</p>
      <h2 className={`mt-2 font-semibold tracking-tight text-ink ${compact ? 'text-lg' : 'text-xl sm:text-2xl'}`}>
        {title}
      </h2>
      <p className={`mt-2 text-ink-soft ${compact ? 'text-sm' : 'text-sm sm:text-base'}`}>{body}</p>
      <div className="mt-5 flex flex-wrap gap-3">
        <Link
          href={quoteHref}
          className="btn-primary"
          onClick={() =>
            trackEvent('article_cta_click', {
              article_id: articleId,
              cta_placement: placement,
              destination: 'quote',
              product_href: productHref,
            })
          }
        >
          {label}
        </Link>
        {etKey !== '/kontakt' ? (
          <Link href={catalogHref} className="btn-secondary">
            {localized ? getFiUi().common.viewProducts : 'Vaata tooteid'}
          </Link>
        ) : null}
      </div>
    </aside>
  )
}
