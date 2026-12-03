interface Review {
  id: string
  author: string
  rating: number
  reviewBody: string
  datePublished: string
  productName?: string
}

interface ReviewSchemaProps {
  reviews: Review[]
  productName?: string
  averageRating?: number
  reviewCount?: number
}

export default function ReviewSchema({ reviews, productName, averageRating, reviewCount }: ReviewSchemaProps) {
  if (!reviews || reviews.length === 0) return null

  const reviewSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": productName || "Leatex Product",
    "aggregateRating": averageRating && reviewCount ? {
      "@type": "AggregateRating",
      "ratingValue": averageRating,
      "reviewCount": reviewCount,
      "bestRating": 5,
      "worstRating": 1
    } : undefined,
    "review": reviews.map(review => ({
      "@type": "Review",
      "reviewRating": {
        "@type": "Rating",
        "ratingValue": review.rating,
        "bestRating": 5,
        "worstRating": 1
      },
      "author": {
        "@type": "Person",
        "name": review.author
      },
      "reviewBody": review.reviewBody,
      "datePublished": review.datePublished
    }))
  }

  // Remove undefined aggregateRating if not provided
  if (!reviewSchema.aggregateRating) {
    delete reviewSchema.aggregateRating
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(reviewSchema),
      }}
    />
  )
}
