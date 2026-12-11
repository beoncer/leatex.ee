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
import {
  getContentLocale,
  getFiKbUi,
  getOgLocale,
  isLocalizedMarket,
  marketPick,
} from '@/lib/market'
import type { KnowledgeLocale } from '@/lib/knowledge-base'

const locale: KnowledgeLocale = getContentLocale()
const kbUi = isLocalizedMarket() ? getFiKbUi().overview : null
const kbPath = knowledgeBaseHref(locale)

const etTitle = 'Teadmistebaas – nõuanded kottidele ja trükile | Leatex'
const etDescription =
  'Praktilised nõuanded ja juhendid kottide, trükitehnoloogiate ning pakendilahenduste kohta. Leia oma ettevõttele sobiv lahendus.'

const localizedTitle = kbUi
  ? `${kbUi.title} – ${marketPick(
      'nõuanded kottidele ja trükile',
      'vinkkejä kasseihin ja painatukseen',
      'råd om påsar och tryck',
      'råd om poser og tryk',
      'Tipps zu Taschen und Druck',
      'conseils sur les sacs et l’impression',
      'Tipps zu Taschen und Druck',
      'tips over tassen en druk'
    )} | Leatex`
  : etTitle

const localizedDescription = kbUi?.description || etDescription

export const metadata: Metadata = {
  title: { absolute: isLocalizedMarket() ? localizedTitle : etTitle },
  description: isLocalizedMarket() ? localizedDescription : etDescription,
  alternates: {
    canonical: `${SITE_URL}${kbPath}`,
    languages: hreflangForKnowledgeBaseOverview([locale]),
  },
  openGraph: {
    title: `${kbUi?.title || 'Teadmistebaas'} | Leatex`,
    description: localizedDescription,
    url: `${SITE_URL}${kbPath}`,
    siteName: 'Leatex',
    locale: getOgLocale(),
    type: 'website',
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: `Leatex ${kbUi?.title || 'teadmistebaas'}`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${kbUi?.title || 'Teadmistebaas'} | Leatex`,
    description: localizedDescription,
    images: [DEFAULT_OG_IMAGE],
  },
  robots: { index: true, follow: true },
}

export default function KnowledgeBasePage() {
  const articles = getAllArticles({ locale })
  const featured = getFeaturedArticles(locale, 3)
  const collectionUrl = `${SITE_URL}${knowledgeBaseHref(locale)}`
  const homeCrumb = marketPick(
    'Avaleht',
    'Etusivu',
    'Hem',
    'Forside',
    'Startseite',
    'Accueil',
    'Startseite',
    'Home'
  )

  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: kbUi?.title || 'Teadmistebaas',
    description:
      kbUi?.description ||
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
          { name: homeCrumb, url: SITE_URL },
          { name: kbUi?.title || 'Teadmistebaas', url: collectionUrl },
        ]}
      />
      <PageHero
        eyebrow={kbUi?.eyebrow || 'Nõuanded ja juhendid'}
        title={kbUi?.title || 'Teadmistebaas'}
        description={
          kbUi?.description ||
          'Praktilised nõuanded ja põhjalikud juhendid kottide, trükitehnoloogiate ning pakendilahenduste kohta. Leia oma ettevõttele sobiv lahendus.'
        }
      />
      <KnowledgeBaseClient articles={articles} featured={featured} locale={locale} />
    </PageShell>
  )
}
