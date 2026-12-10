import Link from 'next/link'
import SmartImage from '@/components/ui/SmartImage'
import { categoryLabel, knowledgeArticleHref, type KnowledgeArticle } from '@/lib/knowledge-base'
import { getFiUi, isLocalizedMarket } from '@/lib/market'

export default function ArticleCard({ article }: { article: KnowledgeArticle }) {
  const href = knowledgeArticleHref(article.slug, article.locale)
  const localized = isLocalizedMarket() || article.locale !== 'et'
  const reading = localized
    ? getFiUi().common.readingTime.replace('{minutes}', String(article.readingTimeMinutes))
    : `${article.readingTimeMinutes} min lugemist`

  return (
    <Link
      href={href}
      className="card-lift group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-canvas">
        <SmartImage
          src={article.coverImage}
          alt={article.coverImageAlt}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          quality={70}
          objectFit="cover"
          className="transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-1 flex-col border-t border-line px-4 py-4 sm:px-5 sm:py-5">
        <p className="text-xs font-semibold uppercase tracking-wide text-accent">
          {categoryLabel(article.category, article.locale)}
        </p>
        <h3 className="mt-2 text-base font-semibold leading-snug text-ink sm:text-lg">
          {article.title}
        </h3>
        <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-ink-soft">
          {article.excerpt}
        </p>
        <p className="mt-4 text-xs font-medium text-muted">{reading}</p>
      </div>
    </Link>
  )
}
