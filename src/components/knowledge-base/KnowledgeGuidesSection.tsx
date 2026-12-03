import Link from 'next/link'
import ArticleCard from './ArticleCard'
import { knowledgeBaseHref, type ProductCategoryHref } from '@/lib/knowledge-base'
import { getArticlesForProductCategory, getFeaturedArticles } from '@/lib/knowledge-base/server'

export default function KnowledgeGuidesSection({
  productHref,
  eyebrow = 'Nõuanded ja juhendid',
  title = 'Kasulikku lugemist',
  description = 'Praktilised nõuanded, mis aitavad valida sinu ettevõttele sobivad kotid ja trükilahendused.',
}: {
  productHref?: ProductCategoryHref
  eyebrow?: string
  title?: string
  description?: string
}) {
  const articles = productHref
    ? getArticlesForProductCategory(productHref, 'et', 3)
    : getFeaturedArticles('et', 3)

  if (!articles.length) return null

  return (
    <section className="section-padding border-b border-line bg-white">
      <div className="container-custom">
        <div className="max-w-2xl">
          <p className="section-eyebrow">{eyebrow}</p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">{title}</h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-soft sm:text-base">{description}</p>
        </div>
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 md:gap-5">
          {articles.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
        <div className="mt-8">
          <Link href={knowledgeBaseHref('et')} className="text-sm font-semibold text-accent hover:text-accent-hover">
            Vaata teadmistebaasi →
          </Link>
        </div>
      </div>
    </section>
  )
}
