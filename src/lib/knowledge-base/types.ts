export type KnowledgeLocale = 'et' | 'en' | 'fi' | 'lv' | 'lt' | 'sv' | 'da' | 'de' | 'fr' | 'at' | 'nl'

/** Internal UI / filter category IDs */
export type KnowledgeCategoryId =
  | 'riidest-kotid'
  | 'paberkotid'
  | 'nooriga-kotid'
  | 'sussikotid'
  | 'trykk'
  | 'keskkond'
  | 'ariklient'

/** Package frontmatter category IDs from knowledge-base/ */
export type PackageCategoryId =
  | 'cotton'
  | 'paper'
  | 'drawstring'
  | 'backpack'
  | 'printing'
  | 'environment'
  | 'sustainability'
  | 'business'

export type ProductCategoryHref =
  | '/riidest-kotid'
  | '/paberkotid'
  | '/nooriga-kotid'
  | '/sussikotid'
  | '/tooted'
  | '/kontakt'

export type ArticleStatus = 'draft' | 'published'
export type ArticlePriority = 'launch' | 'later'

export type KnowledgeFaq = {
  question: string
  answer: string
}

export type KnowledgeCta = {
  title: string
  text: string
  label: string
}

export type KnowledgeArticleMeta = {
  id: string
  translationKey: string
  locale: KnowledgeLocale
  slug: string
  title: string
  excerpt: string
  seoTitle: string
  seoDescription: string
  category: KnowledgeCategoryId
  /** Original package category id when present */
  packageCategory?: PackageCategoryId
  tags: string[]
  primaryKeyword?: string
  secondaryKeywords?: string[]
  coverImage: string
  coverImageAlt: string
  publishedAt?: string
  updatedAt?: string
  author: string
  reviewedBy?: string
  featured?: boolean
  priority?: ArticlePriority
  status: ArticleStatus
  relatedProductCategories: ProductCategoryHref[]
  /** Related article IDs (same as translationKey in the package) */
  relatedArticles: string[]
  faq?: KnowledgeFaq[]
  cta?: KnowledgeCta
  sources?: string[]
}

export type KnowledgeArticle = KnowledgeArticleMeta & {
  content: string
  readingTimeMinutes: number
  headings: { id: string; text: string; level: 2 | 3 }[]
}
