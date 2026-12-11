import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import WorkingBreadcrumb from '@/components/ui/WorkingBreadcrumb'
import PageShell from '@/components/ui/PageShell'
import SmartImage from '@/components/ui/SmartImage'
import MarkdownContent from '@/components/knowledge-base/MarkdownContent'
import ArticleToc from '@/components/knowledge-base/ArticleToc'
import ArticleCTA from '@/components/knowledge-base/ArticleCTA'
import RelatedArticles from '@/components/knowledge-base/RelatedArticles'
import ArticleViewTracker from '@/components/knowledge-base/ArticleViewTracker'
import {
  categoryLabel,
  knowledgeArticleHref,
  knowledgeBaseHref,
} from '@/lib/knowledge-base'
import {
  getAllArticles,
  getArticleBySlug,
  getRelatedArticles,
  hreflangForTranslationKey,
} from '@/lib/knowledge-base/server'
import { SITE_URL } from '@/lib/site'
import { getContentLocale, getFiUi, hrefPath, isLocalizedMarket, marketPick } from '@/lib/market'
import type { KnowledgeLocale } from '@/lib/knowledge-base'

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  const locale: KnowledgeLocale = getContentLocale()
  return getAllArticles({ locale }).map((article) => ({ slug: article.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const locale: KnowledgeLocale = getContentLocale()
  const article = getArticleBySlug(slug, locale)
  if (!article) {
    return {
      title: marketPick(
        'Artiklit ei leitud',
        'Artikkelia ei löytynyt',
        'Artikeln hittades inte',
        'Artiklen blev ikke fundet',
        'Artikel nicht gefunden',
        'Article introuvable',
        'Artikel nicht gefunden',
        'Artikel niet gevonden'
      ),
      robots: { index: false, follow: true },
    }
  }

  const canonical = `${SITE_URL}${knowledgeArticleHref(article.slug, locale)}`
  const ogImage = article.coverImage.startsWith('http')
    ? article.coverImage
    : `${SITE_URL}${article.coverImage}`
  const languages = hreflangForTranslationKey(article.translationKey)

  return {
    title: {
      absolute: /\|?\s*Leatex\s*$/i.test(article.seoTitle)
        ? article.seoTitle
        : `${article.seoTitle} | Leatex`,
    },
    description: article.seoDescription,
    alternates: {
      canonical,
      languages: Object.keys(languages).length
        ? languages
        : { [locale]: canonical, 'x-default': canonical },
    },
    openGraph: {
      title: article.seoTitle,
      description: article.seoDescription,
      url: canonical,
      siteName: 'Leatex',
      locale:
        locale === 'fi'
          ? 'fi_FI'
          : locale === 'sv'
            ? 'sv_SE'
            : locale === 'da'
              ? 'da_DK'
              : locale === 'de'
                ? 'de_DE'
                : locale === 'fr'
                  ? 'fr_FR'
                  : locale === 'at'
                    ? 'de_AT'
                    : locale === 'nl'
                      ? 'nl_NL'
                      : 'et_EE',
      type: 'article',
      publishedTime: article.publishedAt || undefined,
      modifiedTime: article.updatedAt || article.publishedAt || undefined,
      images: [{ url: ogImage, width: 1200, height: 630, alt: article.coverImageAlt }],
    },
    twitter: {
      card: 'summary_large_image',
      title: article.seoTitle,
      description: article.seoDescription,
      images: [ogImage],
    },
    robots: { index: true, follow: true },
  }
}

export default async function KnowledgeArticlePage({ params }: Props) {
  const { slug } = await params
  const locale: KnowledgeLocale = getContentLocale()
  const article = getArticleBySlug(slug, locale)
  if (!article) notFound()

  const related = getRelatedArticles(article, 3)
  const productHrefRaw = article.relatedProductCategories[0] || '/kontakt'
  const productHref = hrefPath(productHrefRaw)
  const pageUrl = `${SITE_URL}${knowledgeArticleHref(article.slug, locale)}`
  const datePublished = article.publishedAt || undefined
  const dateModified = article.updatedAt || article.publishedAt || undefined
  const fi = isLocalizedMarket()

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.excerpt,
    image: article.coverImage.startsWith('http')
      ? article.coverImage
      : `${SITE_URL}${article.coverImage}`,
    ...(datePublished ? { datePublished } : {}),
    ...(dateModified ? { dateModified } : {}),
    inLanguage: locale,
    author: { '@type': 'Organization', name: article.author },
    publisher: {
      '@type': 'Organization',
      name: 'Leatex OÜ',
      url: SITE_URL,
      logo: {
        '@type': 'ImageObject',
        url: 'https://ixotpxliaerkzjznyipi.supabase.co/storage/v1/object/public/site-assets/logo/1753687994168-File-EU.jpg',
      },
    },
    mainEntityOfPage: { '@type': 'WebPage', '@id': pageUrl },
  }

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: marketPick(
          'Avaleht',
          'Etusivu',
          'Hem',
          'Forside',
          'Startseite',
          'Accueil',
          'Startseite',
          'Home'
        ),
        item: SITE_URL,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: marketPick(
          'Teadmistebaas',
          'Tietopankki',
          'Kunskapsbank',
          'Vidensbank',
          'Wissensdatenbank',
          'Base de connaissances',
          'Wissensdatenbank',
          'Kennisbank'
        ),
        item: `${SITE_URL}${knowledgeBaseHref(locale)}`,
      },
      { '@type': 'ListItem', position: 3, name: article.title, item: pageUrl },
    ],
  }

  const faqSchema =
    article.faq && article.faq.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: article.faq.map((item) => ({
            '@type': 'Question',
            name: item.question,
            acceptedAnswer: { '@type': 'Answer', text: item.answer },
          })),
        }
      : null

  const dateLocale =
    locale === 'fi'
      ? 'fi-FI'
      : locale === 'sv'
        ? 'sv-SE'
        : locale === 'da'
          ? 'da-DK'
          : locale === 'de'
            ? 'de-DE'
            : locale === 'fr'
              ? 'fr-FR'
              : locale === 'at'
                ? 'de-AT'
                : locale === 'nl'
                  ? 'nl-NL'
                  : 'et-EE'
  const published = article.publishedAt
    ? new Date(article.publishedAt).toLocaleDateString(dateLocale, {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : null
  const updated = article.updatedAt
    ? new Date(article.updatedAt).toLocaleDateString(dateLocale, {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : null

  return (
    <PageShell>
      <ArticleViewTracker articleId={article.id} category={article.category} locale={article.locale} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {faqSchema ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      ) : null}

      <WorkingBreadcrumb
        items={[
          {
            name: marketPick(
              'Avaleht',
              'Etusivu',
              'Hem',
              'Forside',
              'Startseite',
              'Accueil',
              'Startseite',
              'Home'
            ),
            url: SITE_URL,
          },
          {
            name: marketPick(
              'Teadmistebaas',
              'Tietopankki',
              'Kunskapsbank',
              'Vidensbank',
              'Wissensdatenbank',
              'Base de connaissances',
              'Wissensdatenbank',
              'Kennisbank'
            ),
            url: `${SITE_URL}${knowledgeBaseHref(locale)}`,
          },
          { name: article.title, url: pageUrl },
        ]}
      />

      <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-10 xl:gap-14">
        <article>
          <p className="text-xs font-semibold uppercase tracking-wide text-accent">
            {categoryLabel(article.category, locale)}
          </p>
          <h1 className="mt-2 max-w-3xl text-3xl font-semibold tracking-tight text-ink sm:text-4xl md:text-[2.5rem] md:leading-[1.1]">
            {article.title}
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-ink-soft sm:text-lg">
            {article.excerpt}
          </p>

          <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-sm text-muted">
            <span>{article.author}</span>
            {published ? (
              <>
                <span aria-hidden>·</span>
                <time dateTime={article.publishedAt}>{published}</time>
              </>
            ) : null}
            {updated ? (
              <>
                <span aria-hidden>·</span>
                <span>
                  {marketPick(
                    'Uuendatud',
                    'Päivitetty',
                    'Uppdaterad',
                    'Opdateret',
                    'Aktualisiert',
                    'Mis à jour',
                    'Aktualisiert',
                    'Bijgewerkt'
                  )}{' '}
                  {updated}
                </span>
              </>
            ) : null}
            <span aria-hidden>·</span>
            <span>
              {article.readingTimeMinutes}{' '}
              {marketPick(
                'min lugemist',
                'min lukuaika',
                'min läsning',
                'min. læsning',
                'Min. Lesezeit',
                'min de lecture',
                'Min. Lesezeit',
                'min. leestijd'
              )}
            </span>
          </div>

          <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-2xl border border-line bg-canvas md:mt-10">
            <SmartImage
              src={article.coverImage}
              alt={article.coverImageAlt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 800px"
              quality={75}
              objectFit="cover"
            />
          </div>

          <div className="mt-8 lg:hidden">
            <ArticleToc headings={article.headings} />
          </div>

          <div className="mx-auto mt-10 max-w-[46rem]">
            <MarkdownContent content={article.content} />
          </div>

          {article.faq && article.faq.length > 0 ? (
            <section className="mx-auto mt-12 max-w-[46rem]">
              <h2 className="text-xl font-semibold tracking-tight text-ink sm:text-2xl">
                {marketPick(
                  'Korduma kippuvad küsimused',
                  'Usein kysytyt kysymykset',
                  'Vanliga frågor',
                  'Ofte stillede spørgsmål',
                  'Häufig gestellte Fragen',
                  'Questions fréquentes',
                  'Häufig gestellte Fragen',
                  'Veelgestelde vragen'
                )}
              </h2>
              <div className="mt-5 space-y-3">
                {article.faq.map((item) => (
                  <details
                    key={item.question}
                    className="rounded-2xl border border-line bg-white px-4 py-3"
                  >
                    <summary className="cursor-pointer list-none font-semibold text-ink">
                      {item.question}
                    </summary>
                    <p className="mt-2 text-sm leading-relaxed text-ink-soft">{item.answer}</p>
                  </details>
                ))}
              </div>
            </section>
          ) : null}

          {article.sources && article.sources.length > 0 ? (
            <section className="mx-auto mt-10 max-w-[46rem]">
              <h2 className="text-lg font-semibold text-ink">
                {marketPick(
                  'Allikad ja viited',
                  'Lähteet',
                  'Källor',
                  'Kilder og referencer',
                  'Quellen und Hinweise',
                  'Sources et références',
                  'Quellen und Hinweise',
                  'Bronnen en referenties'
                )}
              </h2>
              <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-ink-soft">
                {article.sources.map((source) => (
                  <li key={source}>{source}</li>
                ))}
              </ul>
            </section>
          ) : null}

          <div className="mx-auto mt-10 max-w-[46rem]">
            <ArticleCTA
              productHref={productHref}
              articleId={article.id}
              placement="inline"
              cta={article.cta}
            />
          </div>

          <RelatedArticles articles={related} />

          <div className="mt-10">
            <Link
              href={knowledgeBaseHref(locale)}
              className="text-sm font-semibold text-accent hover:text-accent-hover"
            >
              {marketPick(
                '← Tagasi teadmistebaasi',
                '← Takaisin tietopankkiin',
                '← Tillbaka till kunskapsbanken',
                '← Tilbage til vidensbanken',
                '← Zurück zur Wissensdatenbank',
                '← Retour à la base de connaissances',
                '← Zurück zur Wissensdatenbank',
                '← Terug naar de kennisbank'
              )}
            </Link>
          </div>
        </article>

        <aside className="mt-10 hidden lg:mt-0 lg:block">
          <div className="sticky top-28 space-y-6">
            <div className="rounded-2xl border border-line bg-white p-5">
              <ArticleToc headings={article.headings} />
            </div>
            <div className="rounded-2xl border border-line bg-white p-5">
              <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                {fi ? getFiUi().common.breadcrumbProducts : 'Tooted'}
              </p>
              <ul className="mt-3 space-y-2">
                {article.relatedProductCategories.map((href) => (
                  <li key={href}>
                    <Link
                      href={hrefPath(href)}
                      className="text-sm font-medium text-ink-soft hover:text-accent"
                    >
                      {href === '/riidest-kotid'
                        ? (fi ? getFiUi().catalog.cottonFallback : 'Riidest kotid')
                        : href === '/paberkotid'
                          ? (fi ? getFiUi().catalog.paperFallback : 'Paberkotid')
                          : href === '/nooriga-kotid'
                            ? (fi ? getFiUi().catalog.drawstringFallback : 'Nööriga kotid')
                            : href === '/sussikotid'
                              ? (fi ? getFiUi().catalog.shoeFallback : 'Sussikotid')
                              : (fi ? getFiUi().common.allProducts : 'Kõik tooted')}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <ArticleCTA
              productHref={productHref}
              articleId={article.id}
              compact
              placement="sidebar"
              cta={article.cta}
            />
          </div>
        </aside>
      </div>
    </PageShell>
  )
}
