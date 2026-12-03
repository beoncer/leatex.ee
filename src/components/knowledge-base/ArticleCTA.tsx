'use client'

import Link from 'next/link'
import type { KnowledgeCta, ProductCategoryHref } from '@/lib/knowledge-base'
import { trackEvent } from '@/lib/analytics'

const DEFAULT_COPY: Record<string, { title: string; body: string }> = {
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
  productHref?: ProductCategoryHref
  compact?: boolean
  articleId?: string
  placement?: 'inline' | 'sidebar' | 'overview'
  cta?: KnowledgeCta
}) {
  const fallback = DEFAULT_COPY[productHref] || DEFAULT_COPY['/kontakt']
  const title = cta?.title || fallback.title
  const body = cta?.text || fallback.body
  const label = cta?.label || 'Küsi pakkumist'

  const quoteParams = new URLSearchParams({
    from: 'teadmistebaas',
    ...(articleId ? { article: articleId } : {}),
    ...(productHref ? { product: productHref } : {}),
  })
  const quoteHref = `/kontakt?${quoteParams.toString()}`

  return (
    <aside
      className={`rounded-2xl border border-line bg-canvas ${compact ? 'p-4' : 'p-6 md:p-8'}`}
    >
      <p className="section-eyebrow">Pakkumine</p>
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
        {productHref !== '/kontakt' ? (
          <Link
            href={productHref}
            className="btn-secondary"
            onClick={() =>
              trackEvent('article_product_click', {
                article_id: articleId,
                cta_placement: placement,
                product_href: productHref,
              })
            }
          >
            Vaata tooteid
          </Link>
        ) : null}
      </div>
    </aside>
  )
}
