import Link from 'next/link'
import ArticleCard from './ArticleCard'
import { knowledgeBaseHref, type ProductCategoryHref } from '@/lib/knowledge-base'
import { getArticlesForProductCategory, getFeaturedArticles } from '@/lib/knowledge-base/server'
import { getContentLocale, getFiKbUi, getFiUi, getMarket, isLocalizedMarket } from '@/lib/market'
import type { KnowledgeLocale } from '@/lib/knowledge-base'

export default function KnowledgeGuidesSection({
  productHref,
  eyebrow,
  title,
  description,
}: {
  productHref?: ProductCategoryHref
  eyebrow?: string
  title?: string
  description?: string
}) {
  const locale: KnowledgeLocale = getContentLocale()
  const fi = isLocalizedMarket()
  const kbUi = fi ? getFiKbUi().overview : null
  const homeUi = fi ? getFiUi().home : null

  const resolvedEyebrow = eyebrow || kbUi?.homepageSection?.eyebrow || homeUi?.knowledgeEyebrow || 'Nõuanded ja juhendid'
  const resolvedTitle = title || kbUi?.homepageSection?.title || homeUi?.knowledgeTitle || 'Kasulikku lugemist'
  const resolvedDescription =
    description ||
    kbUi?.homepageSection?.description ||
    homeUi?.knowledgeDescription ||
    'Praktilised nõuanded, mis aitavad valida sinu ettevõttele sobivad kotid ja trükilahendused.'

  const articles = productHref
    ? getArticlesForProductCategory(productHref, locale, 3)
    : getFeaturedArticles(locale, 3)

  if (!articles.length) return null

  return (
    <section className="section-padding border-b border-line bg-white">
      <div className="container-custom">
        <div className="max-w-2xl">
          <p className="section-eyebrow">{resolvedEyebrow}</p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">{resolvedTitle}</h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-soft sm:text-base">{resolvedDescription}</p>
        </div>
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 md:gap-5">
          {articles.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
        <div className="mt-8">
          <Link href={knowledgeBaseHref(locale)} className="text-sm font-semibold text-accent hover:text-accent-hover">
            {kbUi?.homepageSection?.cta || homeUi?.knowledgeCta || 'Vaata teadmistebaasi →'}
          </Link>
        </div>
      </div>
    </section>
  )
}
