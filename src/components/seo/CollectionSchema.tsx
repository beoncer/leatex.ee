interface CollectionSchemaProps {
  name: string
  description: string
  url: string
  image?: string
  numberOfItems?: number
  mainEntity?: {
    name: string
    url: string
  }[]
}

export default function CollectionSchema({ 
  name, 
  description, 
  url, 
  image,
  numberOfItems,
  mainEntity = []
}: CollectionSchemaProps) {
  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "Collection",
    "name": name,
    "description": description,
    "url": url,
    ...(image && {
      "image": {
        "@type": "ImageObject",
        "url": image
      }
    }),
    ...(numberOfItems && {
      "numberOfItems": numberOfItems
    }),
    ...(mainEntity.length > 0 && {
      "mainEntity": {
        "@type": "ItemList",
        "numberOfItems": mainEntity.length,
        "itemListElement": mainEntity.map((item, index) => ({
          "@type": "ListItem",
          "position": index + 1,
          "item": {
            "@type": "Product",
            "name": item.name,
            "url": item.url
          }
        }))
      }
    }),
    "publisher": {
      "@type": "Organization",
      "name": "Leatex OÜ",
      "url": "https://www.leatex.ee",
      "logo": {
        "@type": "ImageObject",
        "url": "https://ixotpxliaerkzjznyipi.supabase.co/storage/v1/object/public/site-assets/logo/1753687994168-File-EU.jpg"
      }
    },
    "inLanguage": "et",
    "keywords": `${name.toLowerCase()}, kotid, pakendid, trükk, Estonia`
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(collectionSchema),
      }}
    />
  )
}
