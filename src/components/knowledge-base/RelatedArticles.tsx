import ArticleCard from './ArticleCard'
import type { KnowledgeArticle } from '@/lib/knowledge-base'
import { getFiUi, isLocalizedMarket } from '@/lib/market'

export default function RelatedArticles({ articles }: { articles: KnowledgeArticle[] }) {
  if (!articles.length) return null
  return (
    <section className="mt-12 border-t border-line pt-10 md:mt-14 md:pt-12">
      <p className="section-eyebrow">
        {isLocalizedMarket() ? getFiUi().common.related : 'Seotud'}
      </p>
      <h2 className="mt-2 text-xl font-semibold tracking-tight text-ink sm:text-2xl">
        {isLocalizedMarket() ? getFiUi().common.relatedArticles : 'Seotud artiklid'}
      </h2>
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 md:gap-5">
        {articles.map((article) => (
          <ArticleCard key={article.id} article={article} />
        ))}
      </div>
    </section>
  )
}
