import { Metadata } from 'next'
import WorkingBreadcrumb from '@/components/ui/WorkingBreadcrumb'
import PageShell, { PageHero } from '@/components/ui/PageShell'
import KnowledgeBaseClient from '@/components/knowledge-base/KnowledgeBaseClient'
import { knowledgeBaseHref } from '@/lib/knowledge-base'
import {
  getAllArticles,
  getFeaturedArticles,
  hreflangForKnowledgeBaseOverview,
} from '@/lib/knowledge-base/server'
import { DEFAULT_OG_IMAGE, SITE_URL } from '@/lib/site'
import { getContentLocale, getMarket, getFiKbUi, isLocalizedMarket } from '@/lib/market'
import type { KnowledgeLocale } from '@/lib/knowledge-base'

const locale: KnowledgeLocale = getContentLocale()
const fiUi = isLocalizedMarket() ? getFiKbUi().overview : null

export const metadata: Metadata = isLocalizedMarket()
  ? {
      title: { absolute: 'Tietopankki – vinkkejä kasseihin ja painatukseen | Leatex' },
      description:
        'Käytännön vinkkejä ja oppaita kasseista, painotekniikoista sekä pakkausratkaisuista. Löydä yrityksellesi sopiva ratkaisu.',
      alternates: {
        canonical: `${SITE_URL}${knowledgeBaseHref('fi')}`,
        languages: hreflangForKnowledgeBaseOverview(['fi']),
      },
      openGraph: {
        title: 'Tietopankki | Leatex',
        description: 'Käytännön vinkkejä kasseista, painotekniikoista ja pakkausratkaisuista.',
        url: `${SITE_URL}${knowledgeBaseHref('fi')}`,
        siteName: 'Leatex',
        locale: getMarket() === 'se' ? 'sv_SE' : getMarket() === 'fi' ? 'fi_FI' : 'et_EE',
        type: 'website',
        images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630, alt: 'Leatex tietopankki' }],
      },
      twitter: {
        card: 'summary_large_image',
        title: 'Tietopankki | Leatex',
        description: 'Käytännön vinkkejä kasseista ja painatusratkaisuista.',
        images: [DEFAULT_OG_IMAGE],
      },
      robots: { index: true, follow: true },
    }
  : {
      title: { absolute: 'Teadmistebaas – nõuanded kottidele ja trükile | Leatex' },
      description:
        'Praktilised nõuanded ja juhendid kottide, trükitehnoloogiate ning pakendilahenduste kohta. Leia oma ettevõttele sobiv lahendus.',
      alternates: {
        canonical: `${SITE_URL}${knowledgeBaseHref('et')}`,
        languages: hreflangForKnowledgeBaseOverview(['et']),
      },
      openGraph: {
        title: 'Teadmistebaas | Leatex',
        description:
          'Praktilised nõuanded kottide, trükitehnoloogiate ja pakendilahenduste kohta.',
        url: `${SITE_URL}${knowledgeBaseHref('et')}`,
        siteName: 'Leatex',
        locale: 'et_EE',
        type: 'website',
        images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630, alt: 'Leatex teadmistebaas' }],
      },
      twitter: {
        card: 'summary_large_image',
        title: 'Teadmistebaas | Leatex',
        description: 'Praktilised nõuanded kottide ja trükilahenduste kohta.',
        images: [DEFAULT_OG_IMAGE],
      },
      robots: { index: true, follow: true },
    }

export default function KnowledgeBasePage() {
  const articles = getAllArticles({ locale })
  const featured = getFeaturedArticles(locale, 3)
  const collectionUrl = `${SITE_URL}${knowledgeBaseHref(locale)}`

  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: fiUi?.title || 'Teadmistebaas',
    description:
      fiUi?.description ||
      'Praktilised nõuanded ja juhendid kottide, trükitehnoloogiate ning pakendilahenduste kohta.',
    url: collectionUrl,
    isPartOf: { '@type': 'WebSite', name: 'Leatex', url: SITE_URL },
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: articles.map((article, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        url: `${collectionUrl}/${article.slug}`,
        name: article.title,
      })),
    },
  }

  return (
    <PageShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />
      <WorkingBreadcrumb
        items={[
          { name: fiUi ? 'Etusivu' : 'Avaleht', url: SITE_URL },
          { name: fiUi?.title || 'Teadmistebaas', url: collectionUrl },
        ]}
      />
      <PageHero
        eyebrow={fiUi?.eyebrow || 'Nõuanded ja juhendid'}
        title={fiUi?.title || 'Teadmistebaas'}
        description={
          fiUi?.description ||
          'Praktilised nõuanded ja põhjalikud juhendid kottide, trükitehnoloogiate ning pakendilahenduste kohta. Leia oma ettevõttele sobiv lahendus.'
        }
      />
      <KnowledgeBaseClient articles={articles} featured={featured} locale={locale} />
    </PageShell>
  )
}
