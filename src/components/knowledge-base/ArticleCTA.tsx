'use client'

import Link from 'next/link'
import type { KnowledgeCta, ProductCategoryHref } from '@/lib/knowledge-base'
import { trackEvent } from '@/lib/analytics'
import { getFiUi, hrefPath, isLocalizedMarket } from '@/lib/market'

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
  const fi = isLocalizedMarket()
  const fiCopy = fi ? (getFiUi().articleCta as Record<string, { title: string; body: string }>) : null
  // productHref may already be a FI path; map common FI paths back for copy lookup
  const etKey =
    productHref === '/kangaskassit'
      ? '/riidest-kotid'
      : productHref === '/paperikassit'
        ? '/paberkotid'
        : productHref === '/nyoripussit'
          ? '/nooriga-kotid'
          : productHref === '/jumppapussit'
            ? '/sussikotid'
            : productHref === '/tuotteet'
              ? '/tooted'
              : productHref === '/yhteystiedot'
                ? '/kontakt'
                : productHref

  const fallback = (fiCopy && (fiCopy[etKey] || fiCopy['/kontakt'])) || ET_COPY[etKey] || ET_COPY['/kontakt']
  const title = cta?.title || fallback.title
  const body = cta?.text || fallback.body
  const label = cta?.label || (fi ? getFiUi().common.requestQuote : 'Küsi pakkumist')

  const quoteParams = new URLSearchParams({
    from: fi ? 'tietopankki' : 'teadmistebaas',
    ...(articleId ? { article: articleId } : {}),
    ...(productHref ? { product: String(productHref) } : {}),
  })
  const quoteHref = `${hrefPath('/kontakt')}?${quoteParams.toString()}`
  const catalogHref = hrefPath(etKey === '/kontakt' ? '/tooted' : etKey)

  return (
    <aside
      className={`rounded-2xl border border-line bg-canvas ${compact ? 'p-4' : 'p-6 md:p-8'}`}
    >
      <p className="section-eyebrow">{fi ? getFiUi().common.offer : 'Pakkumine'}</p>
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
            {fi ? getFiUi().common.viewProducts : 'Vaata tooteid'}
          </Link>
        ) : null}
      </div>
    </aside>
  )
}
